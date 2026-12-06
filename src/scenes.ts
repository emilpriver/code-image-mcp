import type { LanguageId, SceneId } from "./catalog.ts";

export type SceneContext = {
	readonly scene: SceneId;
	readonly width: number;
	readonly height: number;
	readonly cardX: number;
	readonly cardY: number;
	readonly cardW: number;
	readonly cardH: number;
	readonly headerH: number;
	readonly label: string;
	readonly language: LanguageId;
	readonly lineCount: number;
	readonly byteCount: number;
	readonly codeSvg: string;
	readonly background: boolean;
	readonly focusLabel: string;
};

const escapeXml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

const lights = (cx: number, cy: number, opacity = 0.9) =>
	`<circle cx="${cx}" cy="${cy}" r="5" fill="#FF5F57" fill-opacity="${opacity}"/><circle cx="${cx + 17}" cy="${cy}" r="5" fill="#FEBC2E" fill-opacity="${opacity}"/><circle cx="${cx + 34}" cy="${cy}" r="5" fill="#28C840" fill-opacity="${opacity}"/>`;

const langBadge = (language: LanguageId) => {
	switch (language) {
		case "typescript":
			return "TS";
		case "javascript":
			return "JS";
		case "python":
			return "PY";
		case "rust":
			return "RS";
		case "go":
			return "GO";
		case "json":
			return "JSON";
		case "shell":
			return "SH";
		case "sql":
			return "SQL";
		case "html":
			return "HTML";
		case "css":
			return "CSS";
		case "plaintext":
			return "TXT";
	}
};

export const sceneTextOptions = (
	scene: SceneId,
): {
	readonly monoColor?: string;
	readonly textFilter?: string;
	readonly focusAccent: string;
	readonly extraBottom: number;
	readonly headerHeight: number;
} => {
	switch (scene) {
		case "crt":
			return {
				textFilter: "url(#pg)",
				focusAccent: "#5DFF8A",
				extraBottom: 0,
				headerHeight: 40,
			};
		case "receipt":
			return {
				monoColor: "#1A1A1A",
				focusAccent: "#1A1A1A",
				extraBottom: 42,
				headerHeight: 42,
			};
		case "system6":
			return {
				monoColor: "#000000",
				focusAccent: "#000000",
				extraBottom: 0,
				headerHeight: 34,
			};
		case "blueprint":
			return { focusAccent: "#7DD3FC", extraBottom: 0, headerHeight: 40 };
		case "pcb":
			return { focusAccent: "#D4A44C", extraBottom: 0, headerHeight: 40 };
		case "riso":
			return { focusAccent: "#E84A27", extraBottom: 0, headerHeight: 40 };
		case "hud":
			return { focusAccent: "#FACC15", extraBottom: 0, headerHeight: 40 };
		case "carbon":
			return { focusAccent: "#EF4444", extraBottom: 0, headerHeight: 40 };
		case "outrun":
			return { focusAccent: "#EC4899", extraBottom: 0, headerHeight: 40 };
		default:
			return { focusAccent: "#E5A952", extraBottom: 0, headerHeight: 40 };
	}
};

export const renderSceneSvg = (ctx: SceneContext): string => {
	const {
		scene,
		width: W,
		height: H,
		cardX: X,
		cardY: Y,
		cardW: CW,
		cardH: CH,
		headerH: HH,
		codeSvg,
		background: showBg,
	} = ctx;
	const label = escapeXml(ctx.label);
	const badge = langBadge(ctx.language);
	const langUpper = ctx.language.toUpperCase();

	switch (scene) {
		case "aurora": {
			const aurora = `
				<rect width="${W}" height="${H}" fill="#080A14"/>
				<ellipse cx="${(W * 0.19).toFixed(0)}" cy="${(H * 0.18).toFixed(0)}" rx="${(W * 0.38).toFixed(0)}" ry="${(H * 0.56).toFixed(0)}" fill="url(#orb1)"/>
				<ellipse cx="${(W * 0.84).toFixed(0)}" cy="${(H * 0.85).toFixed(0)}" rx="${(W * 0.42).toFixed(0)}" ry="${(H * 0.62).toFixed(0)}" fill="url(#orb2)"/>
				<ellipse cx="${(W * 0.76).toFixed(0)}" cy="${(H * 0.15).toFixed(0)}" rx="${(W * 0.32).toFixed(0)}" ry="${(H * 0.5).toFixed(0)}" fill="url(#orb3)"/>
				<ellipse cx="${(W * 0.24).toFixed(0)}" cy="${(H * 0.88).toFixed(0)}" rx="${(W * 0.35).toFixed(0)}" ry="${(H * 0.47).toFixed(0)}" fill="url(#orb4)"/>
			`;
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="orb1"><stop offset="0%" stop-color="#10B981" stop-opacity="0.72"/><stop offset="55%" stop-color="#059669" stop-opacity="0.22"/><stop offset="100%" stop-color="#080A14" stop-opacity="0"/></radialGradient>
					<radialGradient id="orb2"><stop offset="0%" stop-color="#7C3AED" stop-opacity="0.80"/><stop offset="55%" stop-color="#4F46E5" stop-opacity="0.25"/><stop offset="100%" stop-color="#080A14" stop-opacity="0"/></radialGradient>
					<radialGradient id="orb3"><stop offset="0%" stop-color="#06B6D4" stop-opacity="0.62"/><stop offset="60%" stop-color="#0891B2" stop-opacity="0.16"/><stop offset="100%" stop-color="#080A14" stop-opacity="0"/></radialGradient>
					<radialGradient id="orb4"><stop offset="0%" stop-color="#EC4899" stop-opacity="0.45"/><stop offset="60%" stop-color="#BE185D" stop-opacity="0.12"/><stop offset="100%" stop-color="#080A14" stop-opacity="0"/></radialGradient>
					<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF" stop-opacity="0.34"/><stop offset="100%" stop-color="#FFF" stop-opacity="0.05"/></linearGradient>
					<linearGradient id="glassTint" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0F172A" stop-opacity="0.74"/><stop offset="100%" stop-color="#090D18" stop-opacity="0.84"/></linearGradient>
					<filter id="frost" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="24"/></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.62"/></filter>
					<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14"/></clipPath>
				</defs>
				${showBg ? `${aurora}<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.065"/>` : ""}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14" fill="#0B0F1A" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					${showBg ? `<g filter="url(#frost)">${aurora}</g>` : ""}
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="url(#glassTint)"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#FFF" fill-opacity="0.035"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#FFF" stroke-opacity="0.08"/>
					${lights(X + 20, Y + HH / 2)}
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#CBD5E1" fill-opacity="0.85" font-size="12">${label}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="13.5" fill="none" stroke="url(#rim)"/>
			</svg>`;
		}

		case "pcb": {
			const px = (f: number) => (W * f).toFixed(1);
			const py = (f: number) => (H * f).toFixed(1);
			const traces = [
				`M 0 ${py(0.15)} H ${px(0.13)} L ${px(0.16)} ${py(0.22)} V ${py(0.32)}`,
				`M 0 ${py(0.2)} H ${px(0.11)} L ${px(0.145)} ${py(0.27)} V ${py(0.4)}`,
				`M 0 ${py(0.52)} H ${px(0.07)} L ${px(0.09)} ${py(0.56)} H ${px(0.12)}`,
				`M 0 ${py(0.6)} H ${px(0.06)} L ${px(0.085)} ${py(0.65)} V ${py(0.83)} L ${px(0.13)} ${py(0.92)} H ${px(0.28)}`,
				`M 0 ${py(0.82)} H ${px(0.07)} L ${px(0.1)} ${py(0.89)} H ${px(0.22)}`,
				`M ${px(0.25)} 0 V ${py(0.1)} L ${px(0.28)} ${py(0.17)} V ${py(0.22)}`,
				`M ${px(0.28)} 0 V ${py(0.08)} L ${px(0.31)} ${py(0.14)} H ${px(0.45)} L ${px(0.48)} ${py(0.2)}`,
				`M ${px(0.66)} 0 V ${py(0.1)} L ${px(0.63)} ${py(0.16)} V ${py(0.22)}`,
				`M ${px(0.7)} 0 V ${py(0.11)} L ${px(0.74)} ${py(0.19)} H ${px(0.86)} L ${px(0.9)} ${py(0.12)} V 0`,
				`M ${W} ${py(0.33)} H ${px(0.93)} L ${px(0.9)} ${py(0.4)} V ${py(0.65)}`,
				`M ${W} ${py(0.39)} H ${px(0.94)} L ${px(0.915)} ${py(0.45)} V ${py(0.72)} L ${px(0.87)} ${py(0.82)} H ${px(0.75)}`,
				`M ${W} ${py(0.78)} H ${px(0.92)} L ${px(0.88)} ${py(0.86)} H ${px(0.65)} L ${px(0.62)} ${py(0.93)} V ${H}`,
				`M ${px(0.42)} ${H} V ${py(0.9)} L ${px(0.45)} ${py(0.84)} V ${py(0.78)}`,
				`M ${px(0.45)} ${H} V ${py(0.92)} L ${px(0.48)} ${py(0.86)} H ${px(0.58)}`,
			];
			const gold = [
				`M 0 ${py(0.31)} H ${px(0.06)} L ${px(0.09)} ${py(0.37)} V ${py(0.46)}`,
				`M ${W} ${py(0.23)} H ${px(0.92)} L ${px(0.88)} ${py(0.32)} H ${px(0.85)}`,
				`M ${px(0.34)} ${H} V ${py(0.91)} L ${px(0.37)} ${py(0.84)} H ${px(0.41)}`,
				`M ${px(0.8)} ${H} V ${py(0.9)} L ${px(0.83)} ${py(0.83)} H ${px(0.87)}`,
			];
			const vias: readonly [number, number][] = [
				[W * 0.16, H * 0.32],
				[W * 0.09, H * 0.46],
				[W * 0.28, H * 0.92],
				[W * 0.22, H * 0.89],
				[W * 0.48, H * 0.2],
				[W * 0.85, H * 0.32],
				[W * 0.9, H * 0.65],
				[W * 0.75, H * 0.82],
				[W * 0.58, H * 0.86],
				[W * 0.41, H * 0.84],
				[W * 0.87, H * 0.83],
				[W * 0.06, H * 0.72],
				[W * 0.95, H * 0.58],
			];
			const holeInset = Math.min(24, Math.max(14, X * 0.45));
			const holes: readonly [number, number][] = [
				[holeInset, holeInset],
				[W - holeInset, holeInset],
				[holeInset, H - holeInset],
				[W - holeInset, H - holeInset],
			];
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#pcbBg)"/>
					<g fill="none" stroke="#18573B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">${traces.map((d) => `<path d="${d}"/>`).join("")}</g>
					<g fill="none" stroke="#D4A44C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.58">${gold.map((d) => `<path d="${d}"/>`).join("")}</g>
					${vias.map(([vx, vy]) => `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="4.2" fill="#C99A45" opacity="0.85"/><circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="1.9" fill="#04150E"/>`).join("")}
					${holes.map(([hx, hy]) => `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="9.5" fill="none" stroke="#D4A44C" stroke-width="2.2" opacity="0.8"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="5.5" fill="#030D08"/>`).join("")}
					<g fill="#D9F0E1" opacity="0.5" font-size="10">
						<text x="${(holeInset + 22).toFixed(0)}" y="${(holeInset + 4).toFixed(0)}">PCB-04 // GPIO REV 2.4</text>
						<text x="${(W - holeInset - 22).toFixed(0)}" y="${(holeInset + 4).toFixed(0)}" text-anchor="end">U1 · RENDER-IC</text>
						<text x="${(holeInset + 22).toFixed(0)}" y="${(H - holeInset + 4).toFixed(0)}">GND</text>
						<text x="${(W - holeInset - 22).toFixed(0)}" y="${(H - holeInset + 4).toFixed(0)}" text-anchor="end">VCC 3.3V</text>
					</g>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="pcbBg" cx="45%" cy="40%" r="75%"><stop offset="0%" stop-color="#0B3322"/><stop offset="100%" stop-color="#051810"/></radialGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="16" stdDeviation="15" flood-color="#000" flood-opacity="0.72"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="8"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="8" fill="#0B110E" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#0B110E"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#0E1713"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#1E3A2B"/>
					<circle cx="${X + 18}" cy="${Y + HH / 2}" r="3.5" fill="#D4A44C"/>
					<text x="${X + 32}" y="${Y + HH / 2 + 4}" fill="#A7C4B5" font-size="12">U1: ${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#D4A44C" opacity="0.8" font-size="10.5">GPIO · ${badge}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="7.5" fill="none" stroke="#D4A44C" stroke-opacity="0.45"/>
			</svg>`;
		}

		case "blueprint": {
			const dimY = Math.max(26, Y - 18);
			const dimX = Math.max(28, X - 22);
			const midX = X + CW / 2;
			const dimGap = 46;
			const dwgLabel = escapeXml(ctx.label.toUpperCase().slice(0, 14));
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#bpBg)"/>
					<rect width="${W}" height="${H}" fill="url(#bpMajor)"/>
					<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="#BAE6FD" stroke-opacity="0.45"/>
					<rect x="16" y="16" width="${W - 32}" height="${H - 32}" fill="none" stroke="#BAE6FD" stroke-opacity="0.2" stroke-width="0.7"/>
					<g stroke="#7DD3FC" stroke-opacity="0.55" stroke-width="0.9">
						<line x1="${X}" y1="${dimY - 5}" x2="${X}" y2="${Y - 4}"/>
						<line x1="${X + CW}" y1="${dimY - 5}" x2="${X + CW}" y2="${Y - 4}"/>
						<line x1="${X}" y1="${dimY}" x2="${Math.max(X, midX - dimGap)}" y2="${dimY}"/>
						<line x1="${Math.min(X + CW, midX + dimGap)}" y1="${dimY}" x2="${X + CW}" y2="${dimY}"/>
						<line x1="${dimX - 5}" y1="${Y}" x2="${X - 4}" y2="${Y}"/>
						<line x1="${dimX - 5}" y1="${Y + CH}" x2="${X - 4}" y2="${Y + CH}"/>
						<line x1="${dimX}" y1="${Y}" x2="${dimX}" y2="${Y + CH}"/>
					</g>
					<text x="${midX}" y="${dimY + 3.5}" text-anchor="middle" fill="#BAE6FD" fill-opacity="0.82" font-size="10">${Math.round(CW)}.0 px</text>
					<g stroke="#E0F2FE" stroke-opacity="0.72">
						<path d="M ${X - 9} ${Y} H ${X - 3} M ${X} ${Y - 9} V ${Y - 3}"/>
						<path d="M ${X + CW + 3} ${Y} H ${X + CW + 9} M ${X + CW} ${Y - 9} V ${Y - 3}"/>
						<path d="M ${X - 9} ${Y + CH} H ${X - 3} M ${X} ${Y + CH + 3} V ${Y + CH + 9}"/>
						<path d="M ${X + CW + 3} ${Y + CH} H ${X + CW + 9} M ${X + CW} ${Y + CH + 3} V ${Y + CH + 9}"/>
					</g>
					<rect x="${W - 238}" y="${H - 42}" width="222" height="26" fill="#061A38" fill-opacity="0.86" stroke="#BAE6FD" stroke-opacity="0.45"/>
					<line x1="${W - 104}" y1="${H - 42}" x2="${W - 104}" y2="${H - 16}" stroke="#BAE6FD" stroke-opacity="0.35"/>
					<text x="${W - 228}" y="${H - 25}" fill="#BAE6FD" font-size="9.5">DWG: ${dwgLabel}</text>
					<text x="${W - 94}" y="${H - 25}" fill="#7DD3FC" font-size="9.5">SCALE 2:1</text>
					<text x="26" y="${H - 23}" fill="#BAE6FD" fill-opacity="0.55" font-size="9.5">SPEC // SPI-BLUEPRINT</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="bpBg" cx="50%" cy="45%" r="72%"><stop offset="0%" stop-color="#113F7A"/><stop offset="100%" stop-color="#071F42"/></radialGradient>
					<pattern id="bpMinor" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M 16 0 L 0 0 0 16" fill="none" stroke="#93C5FD" stroke-opacity="0.10" stroke-width="0.7"/></pattern>
					<pattern id="bpMajor" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="url(#bpMinor)"/><path d="M 80 0 L 0 0 0 80" fill="none" stroke="#93C5FD" stroke-opacity="0.22"/></pattern>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="4"/></clipPath>
				</defs>
				${bgSvg}
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#051630" fill-opacity="0.88"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#0A254D" fill-opacity="0.9"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#7DD3FC" stroke-opacity="0.35" stroke-dasharray="4 3"/>
					<text x="${X + 18}" y="${Y + HH / 2 + 4}" fill="#E0F2FE" font-size="12">FIG 01 — ${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#7DD3FC" font-size="10.5">${langUpper}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="3.5" fill="none" stroke="#7DD3FC" stroke-opacity="0.7" stroke-width="1.2"/>
			</svg>`;
		}

		case "crt": {
			const midY = H / 2;
			let sine = `M 0 ${midY.toFixed(1)}`;
			const amp = Math.min(84, H * 0.24);
			for (let sx = 0; sx <= W; sx += 6) {
				const sy = midY + Math.sin(sx * 0.032) * amp * Math.cos(sx * 0.006);
				sine += ` L ${sx} ${sy.toFixed(1)}`;
			}
			const pwmBase = H - Math.max(24, Y * 0.45);
			let pwm = `M 0 ${pwmBase.toFixed(1)}`;
			for (let sx = 0; sx < W; sx += 48) {
				pwm += ` H ${sx + 18} V ${(pwmBase - 20).toFixed(1)} H ${sx + 36} V ${pwmBase.toFixed(1)}`;
			}
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#crtBg)"/><rect width="${W}" height="${H}" fill="url(#sg)"/>
					<line x1="0" y1="${midY}" x2="${W}" y2="${midY}" stroke="#4ADE80" stroke-opacity="0.22"/>
					<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="#4ADE80" stroke-opacity="0.22"/>
					<path d="${sine}" fill="none" stroke="#22C55E" stroke-width="2" stroke-opacity="0.6" filter="url(#wg)"/>
					<path d="${pwm}" fill="none" stroke="#86EFAC" stroke-width="1.2" stroke-opacity="0.26"/>
					<text x="20" y="26" fill="#5DFF8A" fill-opacity="0.65" font-size="10.5">CH1 2.00V/div  TRIG ▲  50.0MHz</text>
					<text x="${W - 20}" y="26" text-anchor="end" fill="#5DFF8A" fill-opacity="0.55" font-size="10.5">TTY-CRT // P31</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="crtBg" cx="50%" cy="50%" r="65%"><stop offset="0%" stop-color="#072814"/><stop offset="70%" stop-color="#031209"/><stop offset="100%" stop-color="#010603"/></radialGradient>
					<pattern id="sg" width="37" height="37" patternUnits="userSpaceOnUse"><path d="M 37 0 L 0 0 0 37" fill="none" stroke="#4ADE80" stroke-opacity="0.11" stroke-width="0.8"/></pattern>
					<pattern id="sl" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.5" fill="#000" fill-opacity="0.32"/></pattern>
					<filter id="wg" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
					<filter id="pg" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="1.3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity="0.85"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10" fill="#040D07" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#040C07" fill-opacity="0.93"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#07180D"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#5DFF8A" stroke-opacity="0.25"/>
					<text x="${X + 18}" y="${Y + HH / 2 + 4}" fill="#5DFF8A" font-size="12.5">&gt;_ ${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#4ADE80" fill-opacity="0.65" font-size="10.5">ONLINE</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="9.5" fill="none" stroke="#5DFF8A" stroke-opacity="0.42" stroke-width="1.2"/>
				<rect width="${W}" height="${H}" fill="url(#sl)"/>
			</svg>`;
		}

		case "riso": {
			const dots: string[] = [];
			if (showBg) {
				const spanX = Math.min(250, W * 0.38);
				const spanY = Math.min(210, H * 0.62);
				for (let gy = 16; gy <= spanY; gy += 14) {
					for (let gx = 16; gx <= spanX; gx += 14) {
						const r = Math.max(0, 5.2 - Math.hypot(gx - 22, gy - 22) / 44);
						if (r > 0.7) {
							dots.push(
								`<circle cx="${gx}" cy="${gy}" r="${r.toFixed(2)}" fill="#E84A27" fill-opacity="0.82"/>`,
							);
						}
					}
				}
				for (let gy = H - spanY; gy <= H - 14; gy += 14) {
					for (let gx = W - spanX; gx <= W - 14; gx += 14) {
						const r = Math.max(0, 5.2 - Math.hypot(gx - (W - 22), gy - (H - 22)) / 44);
						if (r > 0.7) {
							dots.push(
								`<circle cx="${gx}" cy="${gy}" r="${r.toFixed(2)}" fill="#1D4ED8" fill-opacity="0.78"/>`,
							);
						}
					}
				}
			}
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#F4EDE0"/><rect width="${W}" height="${H}" fill="url(#pd)"/>${dots.join("")}
					<rect width="${W}" height="${H}" filter="url(#pg)" opacity="0.055"/>
					<text x="${W - 22}" y="26" text-anchor="end" fill="#1C1917" fill-opacity="0.6" font-size="10">RISO 02 · VERMILION / COBALT</text>
					<text x="22" y="${H - 16}" fill="#1C1917" fill-opacity="0.6" font-size="10">EDITION 2026 // 140 GSM</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="pd" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#1C1917" fill-opacity="0.12"/></pattern>
					<filter id="pg"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="4"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X + 9}" y="${Y + 9}" width="${CW}" height="${CH}" rx="4" fill="#141414"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#FFFDF9"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#F6EFE2"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#141414" stroke-width="2"/>
					<rect x="${X + 16}" y="${Y + HH / 2 - 5.5}" width="11" height="11" fill="#E84A27" stroke="#141414" stroke-width="1.5"/>
					<rect x="${X + 33}" y="${Y + HH / 2 - 5.5}" width="11" height="11" fill="#1D4ED8" stroke="#141414" stroke-width="1.5"/>
					<rect x="${X + 50}" y="${Y + HH / 2 - 5.5}" width="11" height="11" fill="#F59E0B" stroke="#141414" stroke-width="1.5"/>
					<text x="${X + 74}" y="${Y + HH / 2 + 4}" fill="#141414" font-size="12.5">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#E84A27" font-size="10.5">${badge}</text>
					${codeSvg}
				</g>
				<rect x="${X + 1.25}" y="${Y + 1.25}" width="${CW - 2.5}" height="${CH - 2.5}" rx="3" fill="none" stroke="#141414" stroke-width="2.5"/>
			</svg>`;
		}

		case "topo": {
			const contourPath = (cx: number, cy: number, baseR: number, phase: number) => {
				const pts: string[] = [];
				for (let i = 0; i < 64; i++) {
					const a = (i / 64) * Math.PI * 2;
					const r =
						baseR *
						(1 +
							0.16 * Math.sin(2 * a + phase) +
							0.1 * Math.cos(3 * a - phase * 1.3) +
							0.06 * Math.sin(5 * a + 0.7));
					pts.push(
						`${(cx + Math.cos(a) * r * 1.28).toFixed(1)} ${(cy + Math.sin(a) * r * 0.85).toFixed(1)}`,
					);
				}
				return `M ${pts.join(" L ")} Z`;
			};
			const rings: string[] = [];
			if (showBg) {
				const scale = Math.max(W, H) / 740;
				const peaks = [
					{ cx: W * 0.16, cy: H * 0.21, phase: 0.4, count: 11, step: 25 * scale },
					{ cx: W * 0.85, cy: H * 0.81, phase: 1.9, count: 12, step: 24 * scale },
					{ cx: W * 0.8, cy: H * 0.14, phase: 3.1, count: 7, step: 22 * scale },
				];
				for (const pk of peaks) {
					for (let i = 1; i <= pk.count; i++) {
						const major = i % 3 === 0;
						rings.push(
							`<path d="${contourPath(pk.cx, pk.cy, i * pk.step, pk.phase + i * 0.08)}" fill="none" stroke="#E5A952" stroke-opacity="${major ? 0.34 : 0.16}" stroke-width="${major ? 1.4 : 0.8}"/>`,
						);
					}
				}
			}
			const rightHeader = escapeXml(ctx.focusLabel || langUpper);
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="tb" cx="50%" cy="45%" r="75%"><stop offset="0%" stop-color="#1C1917"/><stop offset="100%" stop-color="#0B0A09"/></radialGradient>
					<linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F5C97B" stop-opacity="0.4"/><stop offset="100%" stop-color="#F5C97B" stop-opacity="0.08"/></linearGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.78"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12"/></clipPath>
				</defs>
				${
					showBg
						? `<rect width="${W}" height="${H}" fill="url(#tb)"/>${rings.join("")}
					<g fill="#E5A952" fill-opacity="0.55" font-size="9.5"><text x="${(W * 0.14).toFixed(0)}" y="${Math.max(24, H * 0.13).toFixed(0)}">620m</text><text x="${(W * 0.86).toFixed(0)}" y="${(H - 18).toFixed(0)}">480m</text><text x="22" y="${H - 16}">TOPO // N59°19' E18°04'</text></g>`
						: ""
				}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12" fill="#151311" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#151311" fill-opacity="0.95"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#1C1815"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#E5A952" stroke-opacity="0.16"/>
					<circle cx="${X + 20}" cy="${Y + HH / 2}" r="4.5" fill="#E5A952" fill-opacity="0.85"/>
					<text x="${X + 35}" y="${Y + HH / 2 + 4}" fill="#E7DFD3" font-size="12">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#E5A952" fill-opacity="0.72" font-size="10.5">${rightHeader}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="11.5" fill="none" stroke="url(#tr)"/>
			</svg>`;
		}

		case "film": {
			const bandH = Math.min(46, Math.max(24, Y - 12));
			const spH = Math.min(14, Math.max(8, bandH - 18));
			const spYTop = Math.max(4, Math.round((bandH - spH) / 2) - 4);
			const spYBot = H - bandH + Math.round((bandH - spH) / 2) + 4;
			const sprockets: string[] = [];
			if (showBg) {
				for (let sx = 18; sx < W - 18; sx += 38) {
					sprockets.push(
						`<rect x="${sx}" y="${spYTop}" width="20" height="${spH}" rx="3" fill="#050505" stroke="#292421"/>`,
					);
					sprockets.push(
						`<rect x="${sx}" y="${spYBot}" width="20" height="${spH}" rx="3" fill="#050505" stroke="#292421"/>`,
					);
				}
			}
			const sideW = Math.max(0, X - 26);
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#filmBase)"/>
					<rect width="${W}" height="${H}" fill="url(#halation)"/>
					<rect x="0" y="0" width="${W}" height="${bandH}" fill="#0D0B0A"/>
					<rect x="0" y="${H - bandH}" width="${W}" height="${bandH}" fill="#0D0B0A"/>
					<line x1="0" y1="${bandH}" x2="${W}" y2="${bandH}" stroke="#F59E0B" stroke-opacity="0.22"/>
					<line x1="0" y1="${H - bandH}" x2="${W}" y2="${H - bandH}" stroke="#F59E0B" stroke-opacity="0.22"/>
					${sprockets.join("")}
					${sideW > 12 ? `<rect x="10" y="${Y}" width="${sideW}" height="${CH}" rx="3" fill="#0B0908" stroke="#2D2520"/><rect x="${W - 10 - sideW}" y="${Y}" width="${sideW}" height="${CH}" rx="3" fill="#0B0908" stroke="#2D2520"/>` : ""}
					<g fill="#F59E0B" fill-opacity="0.78" font-size="9.5">
						<text x="${X}" y="${bandH - 3}">KODAK 400TX   SAFETY FILM</text>
						<text x="${X + CW}" y="${bandH - 3}" text-anchor="end">▶ 36A</text>
						<text x="${X}" y="${H - bandH + 11}">36</text>
						<text x="${W / 2}" y="${H - bandH + 11}" text-anchor="middle">ISO 400 // C-41</text>
						<text x="${X + CW}" y="${H - bandH + 11}" text-anchor="end">36A</text>
					</g>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<linearGradient id="filmBase" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E1815"/><stop offset="50%" stop-color="#141110"/><stop offset="100%" stop-color="#221712"/></linearGradient>
					<radialGradient id="halation" cx="15%" cy="50%" r="55%"><stop offset="0%" stop-color="#F97316" stop-opacity="0.28"/><stop offset="60%" stop-color="#EA580C" stop-opacity="0.06"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>
					<filter id="fg"><feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="4"/></clipPath>
				</defs>
				${bgSvg}
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#12100E"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#191512"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#F59E0B" stroke-opacity="0.18"/>
					<text x="${X + 18}" y="${Y + HH / 2 + 4}" fill="#FDE68A" font-size="12">FRAME 36A — ${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#F59E0B" fill-opacity="0.7" font-size="10.5">f/2.0 · 1/250</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="3.5" fill="none" stroke="#F59E0B" stroke-opacity="0.32"/>
				${showBg ? `<rect width="${W}" height="${H}" filter="url(#fg)" opacity="0.065"/>` : ""}
			</svg>`;
		}

		case "bauhaus": {
			const g1 = Math.round(W * 0.28);
			const g2 = Math.round(W * 0.7);
			const midH = Math.round(H * 0.52);
			const arcR = Math.round(Math.min(W - g2, H - midH));
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#EFECE4"/>
					<circle cx="${Math.round(W * 0.13)}" cy="${Math.round(H * 0.27)}" r="${Math.round(Math.min(W, H) * 0.37)}" fill="#D9381E"/>
					<rect x="${g2}" y="0" width="${W - g2}" height="${midH}" fill="#1C4E9C"/>
					<path d="M ${g2} ${H} A ${arcR} ${arcR} 0 0 1 ${g2 + arcR} ${H - arcR} L ${g2 + arcR} ${H} Z" fill="#E8B228"/>
					<rect x="0" y="${Math.round(H * 0.75)}" width="${g1}" height="${H - Math.round(H * 0.75)}" fill="#181818"/>
					<g stroke="#181818" stroke-opacity="0.18"><line x1="${g1}" y1="0" x2="${g1}" y2="${H}"/><line x1="${g2}" y1="0" x2="${g2}" y2="${H}"/><line x1="0" y1="${midH}" x2="${W}" y2="${midH}"/></g>
					<text x="18" y="${H - 16}" fill="#EFECE4" font-size="10.5">ZÜRICH 1958 // GRID 04</text>
					<text x="${W - 18}" y="22" text-anchor="end" fill="#EFECE4" font-size="10">BAUHAUS · TYPO</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#111" flood-opacity="0.18"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="0"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#FFFFFF" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#FFFFFF"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#181818"/>
					<rect x="${X}" y="${Y}" width="10" height="${HH}" fill="#D9381E"/>
					<text x="${X + 22}" y="${Y + HH / 2 + 4}" fill="#FFFFFF" font-size="12">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#E8B228" font-size="10.5">01 / ${badge}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" fill="none" stroke="#181818" stroke-width="1.5"/>
			</svg>`;
		}

		case "outrun": {
			const horizonY = Math.round(H * 0.56);
			const sunCy = Math.round(H * 0.32);
			const sunR = Math.round(Math.min(W, H) * 0.32);
			const vLines: string[] = [];
			const hLines: string[] = [];
			if (showBg) {
				for (let i = -8; i <= 8; i++) {
					const topX = W / 2 + i * (W * 0.044);
					const botX = W / 2 + i * (W * 0.19);
					vLines.push(
						`<line x1="${topX.toFixed(1)}" y1="${horizonY}" x2="${botX.toFixed(1)}" y2="${H}" stroke="#EC4899" stroke-opacity="0.45"/>`,
					);
				}
				for (let k = 1; k <= 8; k++) {
					const t = (k / 8) ** 1.75;
					const hy = horizonY + t * (H - horizonY);
					hLines.push(
						`<line x1="0" y1="${hy.toFixed(1)}" x2="${W}" y2="${hy.toFixed(1)}" stroke="#38BDF8" stroke-opacity="${(0.2 + t * 0.45).toFixed(2)}"/>`,
					);
				}
			}
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#sky)"/>
					<circle cx="${W / 2}" cy="${sunCy}" r="${sunR}" fill="url(#sun)" mask="url(#sunSlices)" filter="url(#glow)" opacity="0.95"/>
					<rect x="0" y="${horizonY}" width="${W}" height="${H - horizonY}" fill="#0B041A" fill-opacity="0.88"/>
					${vLines.join("")}${hLines.join("")}
					<line x1="0" y1="${horizonY}" x2="${W}" y2="${horizonY}" stroke="#F472B6" stroke-width="2" filter="url(#glow)"/>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090418"/><stop offset="56%" stop-color="#2A0A4A"/><stop offset="100%" stop-color="#0A0416"/></linearGradient>
					<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FDE047"/><stop offset="48%" stop-color="#F97316"/><stop offset="100%" stop-color="#EC4899"/></linearGradient>
					<linearGradient id="neonRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.85"/><stop offset="100%" stop-color="#EC4899" stop-opacity="0.85"/></linearGradient>
					<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.82"/></filter>
					<mask id="sunSlices">
						<rect width="${W}" height="${H}" fill="#FFF"/>
						<rect x="0" y="${sunCy - 10}" width="${W}" height="3.5" fill="#000"/>
						<rect x="0" y="${sunCy + 3}" width="${W}" height="5" fill="#000"/>
						<rect x="0" y="${sunCy + 18}" width="${W}" height="7" fill="#000"/>
						<rect x="0" y="${sunCy + 36}" width="${W}" height="9" fill="#000"/>
						<rect x="0" y="${horizonY}" width="${W}" height="${H}" fill="#000"/>
					</mask>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10" fill="#10081F" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#110820" fill-opacity="0.9"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#1C0D34" fill-opacity="0.92"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="url(#neonRim)" stroke-opacity="0.4"/>
					${lights(X + 20, Y + HH / 2)}
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#F9A8D4" font-size="12">${label}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="9.5" fill="none" stroke="url(#neonRim)" stroke-width="1.3"/>
			</svg>`;
		}

		case "iso":
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="iso" width="56" height="97" patternUnits="userSpaceOnUse">
						<polygon points="28,0 56,16.17 28,32.33 0,16.17" fill="#1E3A5F"/>
						<polygon points="0,16.17 28,32.33 28,64.67 0,48.5" fill="#11223A"/>
						<polygon points="56,16.17 56,48.5 28,64.67 28,32.33" fill="#0B1628"/>
						<polygon points="0,48.5 28,64.67 0,80.83 -28,64.67" fill="#1E3A5F"/>
						<polygon points="56,48.5 84,64.67 56,80.83 28,64.67" fill="#1E3A5F"/>
						<polygon points="28,64.67 56,80.83 56,113.17 28,97" fill="#11223A"/>
						<polygon points="28,64.67 28,97 0,113.17 0,80.83" fill="#0B1628"/>
						<path d="M28 0 L56 16.17 L28 32.33 L0 16.17 Z M28 32.33 V64.67 M0 48.5 L28 64.67 L56 48.5 M28 64.67 V97" fill="none" stroke="#38BDF8" stroke-opacity="0.18" stroke-width="0.8"/>
					</pattern>
					<radialGradient id="isoVig" cx="50%" cy="50%" r="68%"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.14"/><stop offset="100%" stop-color="#050A12" stop-opacity="0.72"/></radialGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.8"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12"/></clipPath>
				</defs>
				${showBg ? `<rect width="${W}" height="${H}" fill="#0A1424"/><rect width="${W}" height="${H}" fill="url(#iso)"/><rect width="${W}" height="${H}" fill="url(#isoVig)"/>` : ""}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12" fill="#0D1724" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#0D1724" fill-opacity="0.94"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#132236"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#38BDF8" stroke-opacity="0.22"/>
					${lights(X + 20, Y + HH / 2)}
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#BAE6FD" font-size="12">${label}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="11.5" fill="none" stroke="#38BDF8" stroke-opacity="0.32"/>
			</svg>`;

		case "receipt": {
			const rx = X;
			const ry = Y - 6;
			const rw = CW;
			const rh = CH + 12;
			let topEdge = `M ${rx} ${ry + 8}`;
			for (let tx = rx; tx < rx + rw; tx += 12) {
				topEdge += ` L ${Math.min(tx + 6, rx + rw)} ${ry} L ${Math.min(tx + 12, rx + rw)} ${ry + 8}`;
			}
			let botEdge = `L ${rx + rw} ${ry + rh - 8}`;
			for (let tx = rx + rw; tx > rx; tx -= 12) {
				botEdge += ` L ${Math.max(tx - 6, rx)} ${ry + rh} L ${Math.max(tx - 12, rx)} ${ry + rh - 8}`;
			}
			const paperPath = `${topEdge} ${botEdge} Z`;
			const bars = [3, 1, 2, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 1, 4, 2, 1, 3];
			let bx = rx + 22;
			let barcode = "";
			const maxBx = rx + rw - 170;
			for (let i = 0; i < bars.length && bx < maxBx; i++) {
				const bw = bars[i] * 2;
				if (i % 2 === 0) {
					barcode += `<rect x="${bx}" y="${ry + rh - 34}" width="${bw}" height="16" fill="#181818"/>`;
				}
				bx += bw + 2;
			}
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="desk" cx="50%" cy="45%" r="70%"><stop offset="0%" stop-color="#2D2B2A"/><stop offset="100%" stop-color="#141312"/></radialGradient>
					<filter id="sh" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity="0.55"/></filter>
					<filter id="pg"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter>
					<clipPath id="rc"><path d="${paperPath}"/></clipPath>
				</defs>
				${showBg ? `<rect width="${W}" height="${H}" fill="url(#desk)"/>` : ""}
				<path d="${paperPath}" fill="#FBF9F4" filter="url(#sh)"/>
				<g clip-path="url(#rc)">
					<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#FBF9F4"/>
					<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" filter="url(#pg)" opacity="0.04"/>
					<text x="${rx + 20}" y="${Y + 24}" fill="#1A1A1A" font-size="11.5" font-weight="700">${label.toUpperCase()} // RECEIPT #0042</text>
					<text x="${rx + rw - 20}" y="${Y + 24}" text-anchor="end" fill="#555" font-size="10.5">${badge} · ${ctx.lineCount} LINES</text>
					<line x1="${rx + 18}" y1="${Y + HH - 4}" x2="${rx + rw - 18}" y2="${Y + HH - 4}" stroke="#1A1A1A" stroke-dasharray="4 4" stroke-opacity="0.55"/>
					${codeSvg}
					<line x1="${rx + 18}" y1="${ry + rh - 44}" x2="${rx + rw - 18}" y2="${ry + rh - 44}" stroke="#1A1A1A" stroke-dasharray="4 4" stroke-opacity="0.55"/>
					${barcode}
					<text x="${rx + rw - 20}" y="${ry + rh - 21}" text-anchor="end" fill="#333" font-size="10">TOTAL: ${ctx.byteCount} B — OK</text>
				</g>
			</svg>`;
		}

		case "titanium": {
			const s = Math.min(26, Math.max(14, X * 0.45));
			const screws: readonly [number, number][] = [
				[s, s],
				[W - s, s],
				[s, H - s],
				[W - s, H - s],
			];
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#metal)"/>
					<rect width="${W}" height="${H}" filter="url(#brush)" opacity="0.14"/>
					<rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="12" fill="none" stroke="#FFFFFF" stroke-opacity="0.45"/>
					<rect x="13" y="13" width="${W - 26}" height="${H - 26}" rx="11" fill="none" stroke="#4B5563" stroke-opacity="0.35"/>
					${screws.map(([sx, sy]) => `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="7.5" fill="#8C939A" stroke="#525860"/><line x1="${(sx - 3.5).toFixed(1)}" y1="${(sy - 3.5).toFixed(1)}" x2="${(sx + 3.5).toFixed(1)}" y2="${(sy + 3.5).toFixed(1)}" stroke="#3F454C" stroke-width="1.5"/>`).join("")}
					<circle cx="${(s + 36).toFixed(0)}" cy="${(s + 1).toFixed(0)}" r="3.5" fill="#F97316"/>
					<text x="${(s + 48).toFixed(0)}" y="${(s + 5).toFixed(0)}" fill="#27272A" font-size="10.5" font-weight="700">OP-CODE // FIELD UNIT 01</text>
					<text x="${(W - s - 24).toFixed(0)}" y="${(s + 5).toFixed(0)}" text-anchor="end" fill="#3F3F46" font-size="10">CNC AL-6061</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D7DCE0"/><stop offset="28%" stop-color="#AEB5BC"/><stop offset="52%" stop-color="#E2E6E9"/><stop offset="78%" stop-color="#9BA2A9"/><stop offset="100%" stop-color="#C7CDD2"/></linearGradient>
					<filter id="brush"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity="0.45"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X - 4}" y="${Y - 4}" width="${CW + 8}" height="${CH + 8}" rx="13" fill="#272A2E"/>
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10" fill="#101215" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#101215"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#16191D"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#272C33"/>
					<rect x="${X + 18}" y="${Y + HH / 2 - 5}" width="10" height="10" rx="2" fill="#F97316"/>
					<text x="${X + 36}" y="${Y + HH / 2 + 4}" fill="#E5E7EB" font-size="12">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#9CA3AF" font-size="10.5">OLED</text>
					${codeSvg}
				</g>
			</svg>`;
		}

		case "notebook": {
			const marginX = Math.min(54, Math.max(18, Math.round(X * 0.65)));
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#FAF6EE"/>
					<rect width="${W}" height="${H}" fill="url(#ruled)"/>
					<line x1="${marginX}" y1="0" x2="${marginX}" y2="${H}" stroke="#EF4444" stroke-opacity="0.4" stroke-width="1.2"/>
					<line x1="${marginX + 4}" y1="0" x2="${marginX + 4}" y2="${H}" stroke="#EF4444" stroke-opacity="0.2" stroke-width="0.8"/>
					<text x="${marginX + 18}" y="30" fill="#78716C" font-size="10.5">NOTEBOOK // CHAPTER 04</text>
					<text x="${W - 22}" y="30" text-anchor="end" fill="#78716C" font-size="10.5">p. 042</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="ruled" width="24" height="24" patternUnits="userSpaceOnUse"><line x1="0" y1="24" x2="24" y2="24" stroke="#93C5FD" stroke-opacity="0.35" stroke-width="0.9"/></pattern>
					<filter id="sh" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#574B3A" flood-opacity="0.16"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="6"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="6" fill="#FFFFFF" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#FFFFFF"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#FAF8F5"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#E7E0D4"/>
					<text x="${X + 20}" y="${Y + HH / 2 + 4}" fill="#44403C" font-size="12">Listing 4.2 — ${label}</text>
					<text x="${X + CW - 20}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#A8A29E" font-size="10.5">${ctx.language}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="5.5" fill="none" stroke="#E2D9C8"/>
			</svg>`;
		}

		case "cosmos": {
			const normStars: readonly [number, number, number][] = [
				[0.08, 0.14, 2.2],
				[0.16, 0.27, 1.5],
				[0.06, 0.45, 1.8],
				[0.09, 0.76, 2.5],
				[0.19, 0.9, 1.6],
				[0.31, 0.93, 2.1],
				[0.87, 0.13, 2.4],
				[0.94, 0.29, 1.6],
				[0.92, 0.58, 2.2],
				[0.95, 0.8, 1.8],
				[0.8, 0.92, 2.0],
				[0.66, 0.89, 1.4],
				[0.46, 0.08, 1.8],
				[0.58, 0.12, 2.2],
				[0.34, 0.11, 1.4],
				[0.73, 0.09, 1.6],
			];
			const pt = (i: number) =>
				`${(normStars[i][0] * W).toFixed(1)},${(normStars[i][1] * H).toFixed(1)}`;
			const maxR = Math.max(W, H);
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#sb)"/>
					<g fill="none" stroke="#93C5FD" stroke-opacity="0.16" stroke-width="0.9">
						<circle cx="${W / 2}" cy="${H / 2}" r="${(maxR * 0.22).toFixed(0)}" stroke-dasharray="3 5"/>
						<circle cx="${W / 2}" cy="${H / 2}" r="${(maxR * 0.34).toFixed(0)}"/>
						<circle cx="${W / 2}" cy="${H / 2}" r="${(maxR * 0.45).toFixed(0)}" stroke-dasharray="6 4"/>
						<line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke-opacity="0.1"/>
						<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke-opacity="0.1"/>
					</g>
					<g fill="none" stroke="#FDE68A" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="3 3">
						<polyline points="${[0, 1, 2, 3, 4, 5].map(pt).join(" ")}"/>
						<polyline points="${[6, 7, 8, 9, 10, 11].map(pt).join(" ")}"/>
						<polyline points="${[14, 12, 13, 15].map(pt).join(" ")}"/>
					</g>
					${normStars.map(([fx, fy, r]) => `<circle cx="${(fx * W).toFixed(1)}" cy="${(fy * H).toFixed(1)}" r="${(r * 2.4).toFixed(1)}" fill="#FDE68A" fill-opacity="0.16"/><circle cx="${(fx * W).toFixed(1)}" cy="${(fy * H).toFixed(1)}" r="${r}" fill="#FEF9C3"/>`).join("")}
					<text x="20" y="24" fill="#93C5FD" fill-opacity="0.65" font-size="9.5">RA 18h 36m · DEC +38° 47'</text>
					<text x="${W - 20}" y="${H - 16}" text-anchor="end" fill="#FDE68A" fill-opacity="0.6" font-size="9.5">EPOCH J2000.0</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<radialGradient id="sb" cx="50%" cy="45%" r="72%"><stop offset="0%" stop-color="#0E1D3B"/><stop offset="100%" stop-color="#040814"/></radialGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.78"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12" fill="#070E1E" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#070E1E" fill-opacity="0.92"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#0C1730"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#93C5FD" stroke-opacity="0.2"/>
					<circle cx="${X + 20}" cy="${Y + HH / 2}" r="3.5" fill="#FDE68A"/>
					<text x="${X + 34}" y="${Y + HH / 2 + 4}" fill="#E0ECFF" font-size="12">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#93C5FD" fill-opacity="0.7" font-size="10.5">LYRA · α</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="11.5" fill="none" stroke="#93C5FD" stroke-opacity="0.32"/>
			</svg>`;
		}

		case "hud": {
			const chamf = (x: number, y: number, w: number, h: number, c = 16) =>
				`M ${x + c} ${y} H ${x + w} V ${y + h - c} L ${x + w - c} ${y + h} H ${x} V ${y + c} Z`;
			const cardP = chamf(X, Y, CW, CH, 16);
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#09090B"/>
					<rect x="0" y="0" width="10" height="${H}" fill="url(#haz)"/>
					<rect x="${W - 10}" y="0" width="10" height="${H}" fill="url(#haz)"/>
					<g fill="none" stroke="#FACC15" stroke-width="2">
						<path d="M 26 50 V 22 H 62"/><path d="M ${W - 26} 50 V 22 H ${W - 62}"/>
						<path d="M 26 ${H - 50} V ${H - 22} H 62"/><path d="M ${W - 26} ${H - 50} V ${H - 22} H ${W - 62}"/>
					</g>
					<text x="72" y="32" fill="#FACC15" font-size="10.5">SYS.HUD // SECTOR 09</text>
					<text x="${W - 72}" y="${H - 20}" text-anchor="end" fill="#22D3EE" font-size="10.5">NET.LINK ACTIVE</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="haz" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="16" fill="#FACC15" fill-opacity="0.78"/></pattern>
					<clipPath id="cc"><path d="${cardP}"/></clipPath>
				</defs>
				${bgSvg}
				<path d="${chamf(X - 4, Y + 3, CW, CH, 16)}" fill="#22D3EE" fill-opacity="0.35"/>
				<path d="${chamf(X + 4, Y - 3, CW, CH, 16)}" fill="#F43F5E" fill-opacity="0.35"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#111116"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#1A1A22"/>
					<rect x="${X}" y="${Y + HH - 2}" width="${CW}" height="2" fill="#FACC15"/>
					<text x="${X + 22}" y="${Y + HH / 2 + 4}" fill="#FACC15" font-size="12" font-weight="700">// ${label.toUpperCase()}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#22D3EE" font-size="10.5">[${badge}]</text>
					${codeSvg}
				</g>
				<path d="${cardP}" fill="none" stroke="#FACC15" stroke-width="1.5"/>
			</svg>`;
		}

		case "silk": {
			const px = (f: number) => (W * f).toFixed(1);
			const py = (f: number) => (H * f).toFixed(1);
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#sb)"/>
					<path d="M -20 ${py(0.76)} C ${px(0.19)} ${py(0.35)}, ${px(0.39)} ${py(1.0)}, ${px(0.64)} ${py(0.5)} C ${px(0.8)} ${py(0.18)}, ${px(0.92)} ${py(0.53)}, ${W + 20} ${py(0.24)} L ${W + 20} ${H + 20} L -20 ${H + 20} Z" fill="url(#w1)" opacity="0.55"/>
					<path d="M -20 ${py(0.35)} C ${px(0.22)} ${py(0.06)}, ${px(0.43)} ${py(0.62)}, ${px(0.7)} ${py(0.26)} C ${px(0.86)} ${py(0.06)}, ${px(0.95)} ${py(0.35)}, ${W + 20} ${py(0.12)} L ${W + 20} ${py(0.65)} C ${px(0.84)} ${py(0.76)}, ${px(0.57)} ${py(0.35)}, ${px(0.3)} ${py(0.76)} C ${px(0.14)} ${py(0.94)}, ${px(0.03)} ${py(0.7)}, -20 ${py(0.59)} Z" fill="url(#w2)" opacity="0.5"/>
					<path d="M -20 ${py(0.88)} C ${px(0.27)} ${py(0.53)}, ${px(0.49)} ${py(0.94)}, ${px(0.78)} ${py(0.56)} C ${px(0.89)} ${py(0.41)}, ${px(0.97)} ${py(0.53)}, ${W + 20} ${py(0.44)}" fill="none" stroke="#FDE68A" stroke-opacity="0.4" stroke-width="2"/>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<linearGradient id="sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2E091E"/><stop offset="50%" stop-color="#581C3A"/><stop offset="100%" stop-color="#190B2E"/></linearGradient>
					<linearGradient id="w1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FB7185" stop-opacity="0.65"/><stop offset="50%" stop-color="#F97316" stop-opacity="0.55"/><stop offset="100%" stop-color="#C084FC" stop-opacity="0.65"/></linearGradient>
					<linearGradient id="w2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#F43F5E" stop-opacity="0.5"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0.45"/></linearGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.65"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14" fill="#180D16" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#170C15" fill-opacity="0.88"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#FFFFFF" fill-opacity="0.04"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#FFF" stroke-opacity="0.09"/>
					${lights(X + 20, Y + HH / 2)}
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#FECDD3" font-size="12">${label}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="13.5" fill="none" stroke="#FDA4AF" stroke-opacity="0.32"/>
			</svg>`;
		}

		case "carbon":
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="cf" width="12" height="12" patternUnits="userSpaceOnUse">
						<rect width="12" height="12" fill="#0F1012"/>
						<rect x="0" y="0" width="6" height="6" fill="#1D1F24"/>
						<rect x="6" y="6" width="6" height="6" fill="#1D1F24"/>
						<path d="M 0 0 L 6 0 L 6 3 L 0 3 Z M 6 6 L 12 6 L 12 9 L 6 9 Z" fill="#2A2D34"/>
					</pattern>
					<linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF" stop-opacity="0.12"/><stop offset="45%" stop-color="#FFF" stop-opacity="0.02"/><stop offset="100%" stop-color="#000" stop-opacity="0.55"/></linearGradient>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.85"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10"/></clipPath>
				</defs>
				${
					showBg
						? `<rect width="${W}" height="${H}" fill="url(#cf)"/><rect width="${W}" height="${H}" fill="url(#sweep)"/>
					<polygon points="48,0 74,0 24,${H} -2,${H}" fill="#EF4444" opacity="0.88"/>
					<polygon points="82,0 90,0 40,${H} 32,${H}" fill="#F97316" opacity="0.72"/>`
						: ""
				}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="10" fill="#111214" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#111214"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#18191D"/>
					<rect x="${X}" y="${Y}" width="4" height="${CH}" fill="#EF4444"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#2A2C32"/>
					<text x="${X + 20}" y="${Y + HH / 2 + 4}" fill="#F3F4F6" font-size="12">${label}</text>
					<text x="${X + CW - 18}" y="${Y + HH / 2 + 4}" text-anchor="end" fill="#EF4444" font-size="10.5">GT3 · ${badge}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="9.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.14"/>
			</svg>`;

		case "system6": {
			let stripes = "";
			for (let sy = Y + 7; sy <= Y + HH - 9; sy += 3) {
				stripes += `<line x1="${X + 34}" y1="${sy}" x2="${X + CW - 10}" y2="${sy}" stroke="#000"/>`;
			}
			const titleBoxW = Math.min(CW - 90, Math.max(96, ctx.label.length * 8.2 + 28));
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="url(#dither)"/>
					<rect x="0" y="0" width="${W}" height="24" fill="#FFFFFF"/><line x1="0" y1="24" x2="${W}" y2="24" stroke="#000" stroke-width="1.5"/>
					<rect x="16" y="7" width="10" height="10" fill="#000"/><rect x="19" y="10" width="4" height="4" fill="#FFF"/>
					<text x="38" y="16" fill="#000" font-size="12" font-weight="700">File   Edit   View   Special</text>
					<text x="${W - 16}" y="16" text-anchor="end" fill="#000" font-size="11">System 6.0</text>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<pattern id="dither" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#E5E5E5"/><rect x="0" y="0" width="1" height="1" fill="#8C8C8C"/><rect x="1" y="1" width="1" height="1" fill="#8C8C8C"/></pattern>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X + 3}" y="${Y + 3}" width="${CW}" height="${CH}" fill="#000"/>
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#FFFFFF" stroke="#000" stroke-width="2"/>
				<g clip-path="url(#cc)">
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#000" stroke-width="1.5"/>
					${stripes}
					<rect x="${X + 10}" y="${Y + 9}" width="15" height="15" fill="#FFF" stroke="#000" stroke-width="1.5"/>
					<rect x="${(X + CW / 2 - titleBoxW / 2).toFixed(1)}" y="${Y + 4}" width="${titleBoxW.toFixed(1)}" height="${HH - 8}" fill="#FFF"/>
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#000" font-size="12.5" font-weight="700">${label}</text>
					${codeSvg}
				</g>
			</svg>`;
		}

		case "terrazzo": {
			const normChips: readonly [readonly [number, number][], string][] = [
				[
					[
						[0.03, 0.08],
						[0.08, 0.04],
						[0.09, 0.12],
						[0.05, 0.16],
					],
					"#C86D51",
				],
				[
					[
						[0.15, 0.04],
						[0.21, 0.05],
						[0.2, 0.14],
						[0.16, 0.12],
					],
					"#3B6E5C",
				],
				[
					[
						[0.34, 0.04],
						[0.38, 0.06],
						[0.37, 0.14],
						[0.33, 0.12],
					],
					"#D9A441",
				],
				[
					[
						[0.58, 0.05],
						[0.64, 0.03],
						[0.65, 0.11],
						[0.6, 0.14],
					],
					"#C86D51",
				],
				[
					[
						[0.82, 0.05],
						[0.88, 0.04],
						[0.89, 0.12],
						[0.84, 0.14],
					],
					"#3B6E5C",
				],
				[
					[
						[0.93, 0.13],
						[0.98, 0.09],
						[0.99, 0.2],
						[0.94, 0.22],
					],
					"#D9A441",
				],
				[
					[
						[0.02, 0.35],
						[0.07, 0.32],
						[0.08, 0.42],
						[0.04, 0.46],
					],
					"#2E3A36",
				],
				[
					[
						[0.04, 0.67],
						[0.09, 0.63],
						[0.1, 0.73],
						[0.06, 0.78],
					],
					"#D9A441",
				],
				[
					[
						[0.02, 0.87],
						[0.08, 0.83],
						[0.09, 0.92],
						[0.04, 0.96],
					],
					"#C86D51",
				],
				[
					[
						[0.18, 0.86],
						[0.24, 0.84],
						[0.25, 0.93],
						[0.2, 0.96],
					],
					"#3B6E5C",
				],
				[
					[
						[0.41, 0.86],
						[0.46, 0.88],
						[0.45, 0.96],
						[0.4, 0.95],
					],
					"#C86D51",
				],
				[
					[
						[0.63, 0.86],
						[0.69, 0.84],
						[0.7, 0.92],
						[0.65, 0.96],
					],
					"#2E3A36",
				],
				[
					[
						[0.83, 0.86],
						[0.89, 0.82],
						[0.9, 0.92],
						[0.85, 0.96],
					],
					"#D9A441",
				],
				[
					[
						[0.92, 0.45],
						[0.98, 0.41],
						[0.99, 0.52],
						[0.94, 0.55],
					],
					"#C86D51",
				],
				[
					[
						[0.91, 0.69],
						[0.97, 0.65],
						[0.98, 0.75],
						[0.93, 0.79],
					],
					"#3B6E5C",
				],
				[
					[
						[0.25, 0.08],
						[0.29, 0.06],
						[0.3, 0.12],
						[0.26, 0.14],
					],
					"#2E3A36",
				],
				[
					[
						[0.72, 0.06],
						[0.77, 0.08],
						[0.76, 0.14],
						[0.72, 0.13],
					],
					"#D9A441",
				],
				[
					[
						[0.51, 0.88],
						[0.56, 0.85],
						[0.57, 0.93],
						[0.52, 0.95],
					],
					"#3B6E5C",
				],
			];
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#E6E1D5"/>
					${normChips.map(([pts, c]) => `<polygon points="${pts.map(([fx, fy]) => `${(fx * W).toFixed(1)},${(fy * H).toFixed(1)}`).join(" ")}" fill="${c}" opacity="0.88"/>`).join("")}
					<rect width="${W}" height="${H}" filter="url(#sg)" opacity="0.06"/>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<filter id="sg"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#1E2822" flood-opacity="0.34"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="14" fill="#16211C" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#16211C"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#1D2B24"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#2F463B"/>
					<circle cx="${X + 20}" cy="${Y + HH / 2}" r="5" fill="#C86D51"/>
					<circle cx="${X + 36}" cy="${Y + HH / 2}" r="5" fill="#D9A441"/>
					<circle cx="${X + 52}" cy="${Y + HH / 2}" r="5" fill="#5FA387"/>
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#D5E3DA" font-size="12">${label}</text>
					${codeSvg}
				</g>
			</svg>`;
		}

		case "prism": {
			const apexX = W * 0.43;
			const apexY = Math.max(10, H * 0.04);
			const baseY = H * 0.83;
			const halfBase = W * 0.175;
			const hitX = apexX - halfBase * 0.25;
			const hitY = H * 0.44;
			const outX = apexX + halfBase * 0.16;
			const spectrum: readonly [string, number][] = [
				["#EF4444", 0],
				["#F97316", 1],
				["#FACC15", 2],
				["#22C55E", 3],
				["#06B6D4", 4],
				["#8B5CF6", 5],
			];
			const bandH = (H * 0.66) / spectrum.length;
			const bgSvg = showBg
				? `<rect width="${W}" height="${H}" fill="#050507"/>
					<line x1="0" y1="${(H * 0.67).toFixed(1)}" x2="${hitX.toFixed(1)}" y2="${hitY.toFixed(1)}" stroke="#FFFFFF" stroke-width="4" filter="url(#lg)" opacity="0.9"/>
					<g filter="url(#lg)" opacity="0.72">
						${spectrum.map(([c, i]) => `<polygon points="${outX.toFixed(1)},${hitY.toFixed(1)} ${W},${(H * 0.2 + i * bandH).toFixed(1)} ${W},${(H * 0.2 + (i + 0.92) * bandH).toFixed(1)}" fill="${c}"/>`).join("")}
					</g>
					<polygon points="${apexX.toFixed(1)},${apexY.toFixed(1)} ${(apexX - halfBase).toFixed(1)},${baseY.toFixed(1)} ${(apexX + halfBase).toFixed(1)},${baseY.toFixed(1)}" fill="#FFFFFF" fill-opacity="0.07" stroke="#FFFFFF" stroke-opacity="0.62" stroke-width="1.6"/>
					<line x1="${apexX.toFixed(1)}" y1="${apexY.toFixed(1)}" x2="${(apexX - halfBase * 0.18).toFixed(1)}" y2="${(apexY + (baseY - apexY) * 0.18).toFixed(1)}" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="2" filter="url(#lg)"/>`
				: "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
				<defs>
					<filter id="lg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
					<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="20" stdDeviation="20" flood-color="#000" flood-opacity="0.85"/></filter>
					<clipPath id="cc"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12"/></clipPath>
				</defs>
				${bgSvg}
				<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="12" fill="#0B0B10" filter="url(#sh)"/>
				<g clip-path="url(#cc)">
					<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" fill="#0B0B10" fill-opacity="0.88"/>
					<rect x="${X}" y="${Y}" width="${CW}" height="${HH}" fill="#14141D" fill-opacity="0.9"/>
					<line x1="${X}" y1="${Y + HH}" x2="${X + CW}" y2="${Y + HH}" stroke="#FFF" stroke-opacity="0.1"/>
					${lights(X + 20, Y + HH / 2)}
					<text x="${X + CW / 2}" y="${Y + HH / 2 + 4}" text-anchor="middle" fill="#E4E4E7" font-size="12">${label}</text>
					${codeSvg}
				</g>
				<rect x="${X + 0.5}" y="${Y + 0.5}" width="${CW - 1}" height="${CH - 1}" rx="11.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.22"/>
			</svg>`;
		}
	}
};
