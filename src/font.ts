import type { FontId } from "./catalog.ts";
import fontsData from "./fonts-data.json" with { type: "json" };

export type FontSpec = {
	readonly id: FontId;
	readonly name: string;
	readonly family: string;
	readonly sizeScale: number;
	readonly advanceRatio: number;
};

export const FONT_SPECS: Record<FontId, FontSpec> = {
	jetbrains: {
		id: "jetbrains",
		name: "JetBrains Mono",
		family: "JetBrains Mono",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	geist: {
		id: "geist",
		name: "Geist Mono",
		family: "Geist Mono",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	plex: {
		id: "plex",
		name: "IBM Plex Mono",
		family: "IBM Plex Mono",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	fira: {
		id: "fira",
		name: "Fira Code",
		family: "Fira Code",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	source: {
		id: "source",
		name: "Source Code Pro",
		family: "Source Code Pro",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	space: {
		id: "space",
		name: "Space Mono",
		family: "Space Mono",
		sizeScale: 0.96875,
		advanceRatio: 0.612,
	},
	martian: {
		id: "martian",
		name: "Martian Mono",
		family: "Martian Mono",
		sizeScale: 0.90625,
		advanceRatio: 0.7,
	},
	victor: {
		id: "victor",
		name: "Victor Mono",
		family: "Victor Mono",
		sizeScale: 1,
		advanceRatio: 0.6,
	},
	sharetech: {
		id: "sharetech",
		name: "Share Tech Mono",
		family: "Share Tech Mono",
		sizeScale: 1.0625,
		advanceRatio: 0.54,
	},
	vt323: {
		id: "vt323",
		name: "VT323",
		family: "VT323",
		sizeScale: 1.3125,
		advanceRatio: 0.4,
	},
};

export const measureFont = (id: FontId, baseSize: number) => {
	const spec = FONT_SPECS[id];
	const fontSize = Number((baseSize * spec.sizeScale).toFixed(2));
	const charWidth = Number((fontSize * spec.advanceRatio).toFixed(2));
	const lineHeight = Math.round(baseSize * 1.5);
	return { spec, fontSize, charWidth, lineHeight };
};

const encoded: Record<FontId, string> = fontsData;
const decodedCache = new Map<FontId, Uint8Array>();

export const loadFontBuffer = (id: FontId): Uint8Array => {
	const cached = decodedCache.get(id);
	if (cached) return cached;
	const binary = atob(encoded[id]);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	decodedCache.set(id, bytes);
	return bytes;
};
