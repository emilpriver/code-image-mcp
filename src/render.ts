import { Effect } from "effect";
import { Resvg } from "@cf-wasm/resvg/workerd";

import {
	decodeImageRequest,
	MAX_COLUMNS,
	MAX_LINES,
	MAX_PIXELS,
	type ImageRequest,
	InvalidImageRequest,
	RasterFailed,
} from "./catalog.ts";
import { loadFontBuffer, measureFont } from "./font.ts";
import { highlight, type Token, type TokenKind } from "./highlight.ts";
import { renderSceneSvg, sceneTextOptions } from "./scenes.ts";

const INNER_PAD = 20;
const HEADER_HEIGHT = 44;

export const escapeXml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

export const windowLights = (cx: number, cy: number, radius = 5.5, gap = 18, opacity = 1) =>
	`<circle cx="${cx}" cy="${cy}" r="${radius}" fill="#FF5F57" fill-opacity="${opacity}"/><circle cx="${cx + gap}" cy="${cy}" r="${radius}" fill="#FEBC2E" fill-opacity="${opacity}"/><circle cx="${cx + gap * 2}" cy="${cy}" r="${radius}" fill="#28C840" fill-opacity="${opacity}"/>`;

type DrawnLine = {
	readonly tokens: readonly Token[];
	readonly highlighted: boolean;
};

const colorFor = (kind: TokenKind, palette: ImageRequest["theme"]["syntax"]["dark"]) => {
	switch (kind) {
		case "keyword":
			return palette.keyword;
		case "string":
			return palette.string;
		case "comment":
			return palette.comment;
		case "number":
			return palette.number;
		case "function":
			return palette.function;
		case "punctuation":
			return palette.punctuation;
		case "constant":
			return palette.constant;
		case "plain":
			return palette.foreground;
	}
};

const wrapTokens = (tokens: readonly Token[]): Token[][] => {
	const lines: Token[][] = [];
	let current: Token[] = [];
	let column = 0;
	const pushLine = () => {
		lines.push(current);
		current = [];
		column = 0;
	};
	for (const token of tokens) {
		let rest = token.text;
		while (rest.length > 0) {
			const room = MAX_COLUMNS - column;
			if (room === 0) {
				pushLine();
				continue;
			}
			const take = rest.slice(0, room);
			current.push({ text: take, kind: token.kind });
			rest = rest.slice(take.length);
			column += take.length;
		}
	}
	lines.push(current);
	return lines;
};

const layout = (request: ImageRequest) => {
	const source = highlight(request.code, request.language);
	if (source.length > MAX_LINES) {
		return new InvalidImageRequest({
			reason: `Code has more than ${MAX_LINES} lines.`,
		});
	}
	const lines = source.flatMap((tokens, index) =>
		wrapTokens(tokens).map((wrapped) => ({
			tokens: wrapped,
			highlighted: request.highlightedLines.has(index + 1),
		})),
	);
	if (lines.length > MAX_LINES) {
		return new InvalidImageRequest({
			reason: `Wrapped code has more than ${MAX_LINES} lines.`,
		});
	}
	return lines;
};

const draw = (request: ImageRequest, lines: readonly DrawnLine[]) => {
	const palette = request.darkMode ? request.theme.syntax.dark : request.theme.syntax.light;
	const {
		spec: fontSpec,
		fontSize,
		charWidth,
		lineHeight,
	} = measureFont(request.font, request.fontSize);
	const topPad = Math.max(INNER_PAD, Math.round(request.fontSize * 1.25));
	const longest = lines.reduce(
		(max, line) =>
			Math.max(
				max,
				line.tokens.reduce((sum, token) => sum + token.text.length, 0),
			),
		0,
	);
	const gutter = request.lineNumbers
		? String(Math.max(lines.length, 1)).length * charWidth + 16
		: 0;
	const scene = request.scene;
	const sceneOpts = scene ? sceneTextOptions(scene.id) : undefined;
	const contentWidth = Math.max(longest * charWidth, scene ? 300 : 180);
	const headerHeight = sceneOpts
		? sceneOpts.headerHeight
		: request.design === "terminal" || request.design === "alacritty"
			? 36
			: request.design === "kitty"
				? 32
				: request.design === "wezterm"
					? 46
					: request.design === "ghostty"
						? 42
						: request.design === "rust"
							? 40
							: HEADER_HEIGHT;
	const extraBottom = sceneOpts?.extraBottom ?? 0;
	const windowWidth = INNER_PAD * 2 + gutter + contentWidth;
	const windowHeight =
		headerHeight + topPad + Math.max(lines.length, 1) * lineHeight + 8 + extraBottom;
	const width = Math.ceil(windowWidth + request.padding * 2);
	const height = Math.ceil(windowHeight + request.padding * 2);
	const pixels = width * request.scale * height * request.scale;
	if (pixels > MAX_PIXELS) {
		return new InvalidImageRequest({
			reason: `A ${request.scale}x image would be ${pixels} pixels. Lower the scale or shorten the code. The limit is ${MAX_PIXELS}.`,
		});
	}
	const windowFill = request.darkMode ? "#161616" : "#F7F7F8";
	const titleColor = request.darkMode ? "#A1A1AA" : "#3F3F46";
	const highlightBg = request.darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
	const originX = request.padding;
	const originY = request.padding;
	const label =
		request.title.length > 0
			? request.title
			: scene
				? "render.ts"
				: request.design === "terminal" ||
					  request.design === "kitty" ||
					  request.design === "wezterm"
					? "zsh"
					: request.design === "ghostty"
						? "ghostty"
						: request.design === "alacritty"
							? "Alacritty"
							: request.design === "rust"
								? "main.rs"
								: "Untitled";
	const hasFocus = request.highlightedLines.size > 0;
	const focusAccent = sceneOpts?.focusAccent ?? palette.keyword;
	const monoColor = sceneOpts?.monoColor;
	const textFilter = sceneOpts?.textFilter;
	const highlightTop = Math.round(request.fontSize * 0.95);
	const textNodes = lines.map((line, index) => {
		const y = originY + headerHeight + topPad + index * lineHeight;
		const x = originX + INNER_PAD + gutter;
		const dimmed = hasFocus && !line.highlighted;
		const background = line.highlighted
			? scene
				? `<rect x="${originX}" y="${y - highlightTop}" width="${windowWidth}" height="${lineHeight}" fill="${focusAccent}" fill-opacity="0.11"/><rect x="${originX}" y="${y - highlightTop}" width="3" height="${lineHeight}" fill="${focusAccent}"/>`
				: `<rect x="${originX + 8}" y="${y - highlightTop}" width="${windowWidth - 16}" height="${lineHeight}" fill="${highlightBg}"/>`
			: "";
		const numbers = request.lineNumbers
			? `<text x="${originX + INNER_PAD}" y="${y}" fill="${monoColor ?? palette.comment}" opacity="${dimmed ? 0.3 : 0.65}" font-size="${fontSize}">${index + 1}</text>`
			: "";
		const spans = line.tokens
			.map((token) => {
				const fill = monoColor
					? token.kind === "comment"
						? "#666666"
						: monoColor
					: colorFor(token.kind, palette);
				const weight = monoColor && token.kind === "keyword" ? ' font-weight="700"' : "";
				return `<tspan fill="${fill}"${weight}>${escapeXml(token.text)}</tspan>`;
			})
			.join("");
		const filterAttr = textFilter ? ` filter="${textFilter}"` : "";
		const opacityAttr = dimmed ? ' opacity="0.36"' : "";
		return `${background}${numbers}<text x="${x}" y="${y}" fill="${monoColor ?? palette.foreground}"${opacityAttr} font-size="${fontSize}" xml:space="preserve"${filterAttr}>${spans}</text>`;
	});
	const codeBoxX = originX + INNER_PAD + gutter;
	const codeBoxY = originY + headerHeight + topPad - highlightTop;
	const codeBoxW = Math.max(windowWidth - INNER_PAD * 2 - gutter, 120);
	const codeBoxH = Math.max(lines.length, 1) * lineHeight + 8;
	const svgAttrs = `font-family="'${fontSpec.family}', monospace" data-code-box="${codeBoxX.toFixed(1)},${codeBoxY.toFixed(1)},${codeBoxW.toFixed(1)},${codeBoxH.toFixed(1)}" data-font-size="${fontSize}" data-line-height="${lineHeight}" data-dark="${request.darkMode ? "1" : "0"}"`;
	if (scene) {
		const sorted = [...request.highlightedLines].sort((a, b) => a - b);
		const focusLabel =
			sorted.length === 0
				? ""
				: sorted.length === 1
					? `LINE ${sorted[0]} FOCUS`
					: `LINES ${sorted[0]}–${sorted[sorted.length - 1]} FOCUS`;
		const rawSvg = renderSceneSvg({
			scene: scene.id,
			width,
			height,
			cardX: originX,
			cardY: originY,
			cardW: windowWidth,
			cardH: windowHeight,
			headerH: headerHeight,
			label,
			language: request.language,
			lineCount: lines.length,
			byteCount: new TextEncoder().encode(request.code).length,
			codeSvg: textNodes.join(""),
			background: request.background,
			focusLabel,
		});
		const svg = rawSvg.replace("<svg ", `<svg ${svgAttrs} `);
		return { svg, width, height };
	}
	const radius =
		request.design === "terminal" || request.design === "wezterm"
			? 8
			: request.design === "kitty" || request.design === "rust"
				? 4
				: request.design === "alacritty"
					? 10
					: 12;
	const gradient = request.background
		? `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${request.theme.background.from}"/><stop offset="1" stop-color="${request.theme.background.to}"/></linearGradient>`
		: "";
	const backdrop = request.background ? `<rect width="100%" height="100%" fill="url(#bg)"/>` : "";
	const chrome = (() => {
		if (request.design === "terminal") {
			const bar = request.darkMode ? "#101010" : "#E4E4E7";
			const body = request.darkMode ? "#0c0c0c" : "#F4F4F5";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${headerHeight}" fill="${bar}"/><text x="${originX + 16}" y="${originY + 23}" fill="${palette.keyword}" font-size="14">$</text><text x="${originX + 32}" y="${originY + 23}" fill="${titleColor}" font-size="13">${escapeXml(label)}</text>`;
		}
		if (request.design === "ghostty") {
			const body = request.darkMode ? "#1C1C1C" : "#F4F4F5";
			const title = request.darkMode ? "#D0D0D0" : "#3A3A3C";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/>${windowLights(originX + 20, originY + 21)}<text x="${originX + windowWidth / 2}" y="${originY + 25}" text-anchor="middle" fill="${title}" font-size="13">${escapeXml(label)}</text>`;
		}
		if (request.design === "kitty") {
			const body = request.darkMode ? "#1E1E1E" : "#FAFAFA";
			const bar = request.darkMode ? "#141414" : "#ECECEF";
			const active = request.darkMode ? "#F2F2F2" : "#1C1C1E";
			const faded = request.darkMode ? "#6E6E6E" : "#A1A1A6";
			const rule = request.darkMode ? "#2C2C2C" : "#D4D4D8";
			const fadedX = originX + 28 + label.length * 7.6;
			const fadedTab =
				fadedX + 36 < originX + windowWidth
					? `<text x="${fadedX}" y="${originY + 21}" fill="${faded}" font-size="13">log</text>`
					: "";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${headerHeight}" fill="${bar}"/><rect x="${originX}" y="${originY + headerHeight - 1}" width="${windowWidth}" height="1" fill="${rule}"/><text x="${originX + 16}" y="${originY + 21}" fill="${active}" font-size="13">${escapeXml(label)}</text>${fadedTab}`;
		}
		if (request.design === "wezterm") {
			const bar = request.darkMode ? "#333333" : "#E6E6E6";
			const body = request.darkMode ? "#000000" : "#FFFFFF";
			const tabFg = request.darkMode ? "#C0C0C0" : "#1A1A1A";
			const plusFg = request.darkMode ? "#808080" : "#666666";
			const tabW = Math.min(Math.max(label.length * 7.4 + 32, 96), windowWidth - 72);
			const tabX = originX + 12;
			const tabY = originY + 8;
			const tabH = headerHeight - 8;
			const tab = `M ${tabX + 8} ${tabY} H ${tabX + tabW - 8} Q ${tabX + tabW} ${tabY} ${tabX + tabW} ${tabY + 8} V ${tabY + tabH} H ${tabX} V ${tabY + 8} Q ${tabX} ${tabY} ${tabX + 8} ${tabY} Z`;
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${headerHeight}" fill="${bar}"/><path d="${tab}" fill="${body}"/><text x="${tabX + tabW / 2}" y="${tabY + 24}" text-anchor="middle" fill="${tabFg}" font-size="13">${escapeXml(label)}</text><text x="${originX + windowWidth - 22}" y="${originY + 24}" text-anchor="middle" fill="${plusFg}" font-size="18">+</text>`;
		}
		if (request.design === "alacritty") {
			const bar = request.darkMode ? "#323232" : "#ECECEC";
			const body = request.darkMode ? "#181818" : "#FFFFFF";
			const line = request.darkMode ? "#111111" : "#D0D0D0";
			const title = request.darkMode ? "#D8D8D8" : "#1C1C1C";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${headerHeight}" fill="${bar}"/><rect x="${originX}" y="${originY + headerHeight - 1}" width="${windowWidth}" height="1" fill="${line}"/>${windowLights(originX + 18, originY + 18)}<text x="${originX + windowWidth / 2}" y="${originY + 23}" text-anchor="middle" fill="${title}" font-size="13">${escapeXml(label)}</text>`;
		}
		if (request.design === "rust") {
			const body = request.darkMode ? "#1c1917" : "#FAF7F5";
			const accent = "#F74C00";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="4" height="${windowHeight}" fill="${accent}"/><text x="${originX + 18}" y="${originY + 26}" fill="${titleColor}" font-size="13">${escapeXml(label)}</text><text x="${originX + windowWidth - 32}" y="${originY + 26}" fill="${accent}" font-size="12">rs</text>`;
		}
		return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${windowFill}"/>${windowLights(originX + 22, originY + 22, 6, 20)}<text x="${originX + 84}" y="${originY + 27}" fill="${titleColor}" font-size="13">${escapeXml(label)}</text>`;
	})();
	const svg = `<svg ${svgAttrs} xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${gradient}<clipPath id="card"><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" rx="${radius}"/></clipPath></defs>${backdrop}<g clip-path="url(#card)">${chrome}${textNodes.join("")}</g></svg>`;
	return { svg, width, height };
};

export const renderSvg = Effect.fn("renderSvg")(function* (request: ImageRequest) {
	const lines = layout(request);
	if (lines instanceof InvalidImageRequest) return yield* Effect.fail(lines);
	const drawn = draw(request, lines);
	if (drawn instanceof InvalidImageRequest) return yield* Effect.fail(drawn);
	return {
		svg: drawn.svg,
		width: drawn.width,
		height: drawn.height,
		scaledWidth: drawn.width * request.scale,
		scaledHeight: drawn.height * request.scale,
		theme: request.theme.id,
		scene: request.scene?.id,
		font: request.font,
		fontSize: request.fontSize,
		design: request.design,
		scale: request.scale,
	};
});

export const generateSvg = Effect.fn("generateSvg")(function* (input: unknown) {
	const request = yield* decodeImageRequest(input);
	const rendered = yield* renderSvg(request);
	return { request, rendered };
});

const toBase64 = (bytes: Uint8Array) => {
	let binary = "";
	const chunk = 0x2000;
	for (let index = 0; index < bytes.length; index += chunk) {
		binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
	}
	return btoa(binary);
};

export const renderImage = Effect.fn("renderImage")(function* (request: ImageRequest) {
	const drawn = yield* renderSvg(request);
	const { spec: fontSpec } = measureFont(request.font, request.fontSize);
	const fontBuffer = loadFontBuffer(request.font);
	const png = yield* Effect.tryPromise({
		try: async () => {
			const resvg = await Resvg.async(drawn.svg, {
				fitTo: { mode: "width", value: drawn.width * request.scale },
				font: {
					fontBuffers: [fontBuffer],
					defaultFontFamily: fontSpec.family,
					sansSerifFamily: fontSpec.family,
					monospaceFamily: fontSpec.family,
				},
				textRendering: 1,
			});
			try {
				const rendered = resvg.render();
				const bytes = rendered.asPng();
				const size = { width: rendered.width, height: rendered.height };
				rendered.free();
				return { bytes, ...size };
			} finally {
				resvg.free();
			}
		},
		catch: (cause) =>
			new RasterFailed({
				reason: cause instanceof Error ? cause.message : "Could not rasterize the code image.",
			}),
	});
	return {
		png: png.bytes,
		base64: toBase64(png.bytes),
		width: png.width,
		height: png.height,
		theme: request.theme.id,
		scene: request.scene?.id,
		font: request.font,
		fontSize: request.fontSize,
		design: request.design,
		scale: request.scale,
	};
});

export const generatePng = Effect.fn("generatePng")(function* (input: unknown) {
	const request = yield* decodeImageRequest(input);
	const image = yield* renderImage(request);
	return { request, image };
});
