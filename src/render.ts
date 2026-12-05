import { Effect } from "effect";
import { Resvg } from "@cf-wasm/resvg/workerd";

import {
	MAX_COLUMNS,
	MAX_LINES,
	MAX_PIXELS,
	type ImageRequest,
	InvalidImageRequest,
	RasterFailed,
} from "./catalog.ts";
import { jetBrainsMono } from "./font.ts";
import { highlight, type Token, type TokenKind } from "./highlight.ts";

const FONT_SIZE = 16;
const CHAR_WIDTH = 9.6;
const LINE_HEIGHT = 24;
const INNER_PAD = 20;
const HEADER_HEIGHT = 44;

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

const escapeXml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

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
	const longest = lines.reduce(
		(max, line) =>
			Math.max(
				max,
				line.tokens.reduce((sum, token) => sum + token.text.length, 0),
			),
		0,
	);
	const gutter = request.lineNumbers
		? String(Math.max(lines.length, 1)).length * CHAR_WIDTH + 16
		: 0;
	const contentWidth = Math.max(longest * CHAR_WIDTH, 180);
	const headerHeight =
		request.design === "terminal" ? 36 : request.design === "rust" ? 40 : HEADER_HEIGHT;
	const windowWidth = INNER_PAD * 2 + gutter + contentWidth;
	const windowHeight = headerHeight + INNER_PAD + Math.max(lines.length, 1) * LINE_HEIGHT + 8;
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
	const highlight = request.darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
	const originX = request.padding;
	const originY = request.padding;
	const label =
		request.title.length > 0
			? request.title
			: request.design === "terminal"
				? "zsh"
				: request.design === "rust"
					? "main.rs"
					: "Untitled";
	const textNodes = lines.map((line, index) => {
		const y = originY + headerHeight + INNER_PAD + index * LINE_HEIGHT;
		const x = originX + INNER_PAD + gutter;
		const background = line.highlighted
			? `<rect x="${originX + 8}" y="${y - FONT_SIZE}" width="${windowWidth - 16}" height="${LINE_HEIGHT}" fill="${highlight}"/>`
			: "";
		const numbers = request.lineNumbers
			? `<text x="${originX + INNER_PAD}" y="${y}" fill="${palette.comment}" font-size="${FONT_SIZE}">${index + 1}</text>`
			: "";
		const spans = line.tokens
			.map(
				(token) =>
					`<tspan fill="${colorFor(token.kind, palette)}">${escapeXml(token.text)}</tspan>`,
			)
			.join("");
		return `${background}${numbers}<text x="${x}" y="${y}" fill="${palette.foreground}" font-size="${FONT_SIZE}" xml:space="preserve">${spans}</text>`;
	});
	const radius = request.design === "terminal" ? 8 : request.design === "rust" ? 4 : 12;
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
		if (request.design === "rust") {
			const body = request.darkMode ? "#1c1917" : "#FAF7F5";
			const accent = "#F74C00";
			return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${body}"/><rect x="${originX}" y="${originY}" width="4" height="${windowHeight}" fill="${accent}"/><text x="${originX + 18}" y="${originY + 26}" fill="${titleColor}" font-size="13">${escapeXml(label)}</text><text x="${originX + windowWidth - 32}" y="${originY + 26}" fill="${accent}" font-size="12">rs</text>`;
		}
		return `<rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" fill="${windowFill}"/><circle cx="${originX + 22}" cy="${originY + 22}" r="6" fill="#FF5F57"/><circle cx="${originX + 42}" cy="${originY + 22}" r="6" fill="#FEBC2E"/><circle cx="${originX + 62}" cy="${originY + 22}" r="6" fill="#28C840"/><text x="${originX + 84}" y="${originY + 27}" fill="${titleColor}" font-size="13">${escapeXml(label)}</text>`;
	})();
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${gradient}<clipPath id="card"><rect x="${originX}" y="${originY}" width="${windowWidth}" height="${windowHeight}" rx="${radius}"/></clipPath></defs>${backdrop}<g clip-path="url(#card)">${chrome}${textNodes.join("")}</g></svg>`;
	return { svg, width, height };
};

const toBase64 = (bytes: Uint8Array) => {
	let binary = "";
	const chunk = 0x2000;
	for (let index = 0; index < bytes.length; index += chunk) {
		binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
	}
	return btoa(binary);
};

export const renderImage = Effect.fn("renderImage")(function* (request: ImageRequest) {
	const lines = layout(request);
	if (lines instanceof InvalidImageRequest) return yield* Effect.fail(lines);
	const drawn = draw(request, lines);
	if (drawn instanceof InvalidImageRequest) return yield* Effect.fail(drawn);
	const png = yield* Effect.tryPromise({
		try: async () => {
			const resvg = await Resvg.async(drawn.svg, {
				fitTo: { mode: "width", value: drawn.width * request.scale },
				font: {
					fontBuffers: [jetBrainsMono],
					defaultFontFamily: "JetBrains Mono",
					sansSerifFamily: "JetBrains Mono",
					monospaceFamily: "JetBrains Mono",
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
		design: request.design,
		scale: request.scale,
	};
});
