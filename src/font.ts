import type { FontId } from "./catalog.ts";
import fontsData from "./fonts-data.json" with { type: "json" };

export type FontSpec = {
	readonly id: FontId;
	readonly name: string;
	readonly family: string;
	readonly fontSize: number;
	readonly charWidth: number;
};

export const FONT_SPECS: Record<FontId, FontSpec> = {
	jetbrains: {
		id: "jetbrains",
		name: "JetBrains Mono",
		family: "JetBrains Mono",
		fontSize: 16,
		charWidth: 9.6,
	},
	geist: {
		id: "geist",
		name: "Geist Mono",
		family: "Geist Mono",
		fontSize: 16,
		charWidth: 9.6,
	},
	plex: {
		id: "plex",
		name: "IBM Plex Mono",
		family: "IBM Plex Mono",
		fontSize: 16,
		charWidth: 9.6,
	},
	fira: {
		id: "fira",
		name: "Fira Code",
		family: "Fira Code",
		fontSize: 16,
		charWidth: 9.6,
	},
	source: {
		id: "source",
		name: "Source Code Pro",
		family: "Source Code Pro",
		fontSize: 16,
		charWidth: 9.6,
	},
	space: {
		id: "space",
		name: "Space Mono",
		family: "Space Mono",
		fontSize: 15.5,
		charWidth: 9.5,
	},
	martian: {
		id: "martian",
		name: "Martian Mono",
		family: "Martian Mono",
		fontSize: 14.5,
		charWidth: 10.2,
	},
	victor: {
		id: "victor",
		name: "Victor Mono",
		family: "Victor Mono",
		fontSize: 16,
		charWidth: 9.6,
	},
	sharetech: {
		id: "sharetech",
		name: "Share Tech Mono",
		family: "Share Tech Mono",
		fontSize: 17,
		charWidth: 9.2,
	},
	vt323: {
		id: "vt323",
		name: "VT323",
		family: "VT323",
		fontSize: 21,
		charWidth: 8.5,
	},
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
