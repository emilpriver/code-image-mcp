import { Effect, Schema } from "effect";

export const THEME_IDS = [
	"breeze",
	"candy",
	"crimson",
	"falcon",
	"meadow",
	"midnight",
	"raindrop",
	"sunset",
] as const;

export const LANGUAGE_IDS = [
	"typescript",
	"javascript",
	"python",
	"rust",
	"go",
	"json",
	"shell",
	"sql",
	"html",
	"css",
	"plaintext",
] as const;

export const PADDING_OPTIONS = [16, 32, 64, 128] as const;
export const SCALE_OPTIONS = [2, 4, 6] as const;

export const MAX_CHARACTERS = 8_000;
export const MAX_COLUMNS = 96;
export const MAX_LINES = 80;
export const MAX_PIXELS = 4_000_000;

export type ThemeId = (typeof THEME_IDS)[number];
export type LanguageId = (typeof LANGUAGE_IDS)[number];
export type Padding = (typeof PADDING_OPTIONS)[number];
export type Scale = (typeof SCALE_OPTIONS)[number];

export type Palette = {
	readonly foreground: string;
	readonly constant: string;
	readonly string: string;
	readonly comment: string;
	readonly keyword: string;
	readonly parameter: string;
	readonly function: string;
	readonly punctuation: string;
	readonly number: string;
	readonly property: string;
};

export type Theme = {
	readonly id: ThemeId;
	readonly name: string;
	readonly background: { readonly from: string; readonly to: string };
	readonly syntax: { readonly light: Palette; readonly dark: Palette };
};

const palette = (
	foreground: string,
	constant: string,
	string: string,
	comment: string,
	keyword: string,
	parameter: string,
	fn: string,
	punctuation: string,
	number: string,
	property: string,
): Palette => ({
	foreground,
	constant,
	string,
	comment,
	keyword,
	parameter,
	function: fn,
	punctuation,
	number,
	property,
});

export const THEMES: readonly Theme[] = [
	{
		id: "breeze",
		name: "Breeze",
		background: { from: "#CF2F98", to: "#6A3DEC" },
		syntax: {
			light: palette(
				"#434447",
				"#0B7880",
				"#886594",
				"#8C828B",
				"#496EB8",
				"#C44170",
				"#C44170",
				"#C44170",
				"#24805E",
				"#0B7880",
			),
			dark: palette(
				"#FFFFFF",
				"#49E8F2",
				"#E9AEFE",
				"#8A757D",
				"#6599FF",
				"#F8518D",
				"#F8518D",
				"#F8518D",
				"#55E7B2",
				"#49E8F2",
			),
		},
	},
	{
		id: "candy",
		name: "Candy",
		background: { from: "#A58EFB", to: "#E9BFF8" },
		syntax: {
			light: palette(
				"#434447",
				"#2286A6",
				"#B2762E",
				"#8D949B",
				"#DC155E",
				"#009033",
				"#009033",
				"#d15a8b",
				"#676DFF",
				"#2286A6",
			),
			dark: palette(
				"#FFFFFF",
				"#1AC8FF",
				"#DFD473",
				"#807796",
				"#FF659C",
				"#1AC8FF",
				"#73DFA5",
				"#FF659C",
				"#7A7FFD",
				"#1AC8FF",
			),
		},
	},
	{
		id: "crimson",
		name: "Crimson",
		background: { from: "#FF6363", to: "#733434" },
		syntax: {
			light: palette(
				"#685B5B",
				"#C94F0A",
				"#836250",
				"#978A8A",
				"#BE3B3B",
				"#9E7070",
				"#9E7070",
				"#BE3B3B",
				"#C94F0A",
				"#D15510",
			),
			dark: palette(
				"#FEFDFD",
				"#D15510",
				"#EBB99D",
				"#895E60",
				"#EB6F6F",
				"#C88E8E",
				"#C88E8E",
				"#EB6F6F",
				"#FDA97A",
				"#D15510",
			),
		},
	},
	{
		id: "falcon",
		name: "Falcon",
		background: { from: "#BDE3EC", to: "#363654" },
		syntax: {
			light: palette(
				"#464C65",
				"#839AA7",
				"#506483",
				"#9DA4AD",
				"#5C827D",
				"#6A7C9F",
				"#6A7C9F",
				"#5C827D",
				"#AE6A65",
				"#839AA7",
			),
			dark: palette(
				"#FFFFFF",
				"#799DB1",
				"#6A8697",
				"#6D7E88",
				"#9AB6B2",
				"#6D88BB",
				"#6D88BB",
				"#9AB6B2",
				"#BD9C9C",
				"#799DB1",
			),
		},
	},
	{
		id: "meadow",
		name: "Meadow",
		background: { from: "#59D499", to: "#A0872D" },
		syntax: {
			light: palette(
				"#54594D",
				"#B6781B",
				"#837E50",
				"#72806E",
				"#049649",
				"#798B52",
				"#798B52",
				"#049649",
				"#2C8801",
				"#B6781B",
			),
			dark: palette(
				"#FFFFFF",
				"#E4B165",
				"#E9EB9D",
				"#708B6C",
				"#6DD79F",
				"#B3D767",
				"#B3D767",
				"#6DD79F",
				"#46B114",
				"#E4B165",
			),
		},
	},
	{
		id: "midnight",
		name: "Midnight",
		background: { from: "#4CC8C8", to: "#202033" },
		syntax: {
			light: palette(
				"#434447",
				"#766599",
				"#5F758F",
				"#78808C",
				"#587678",
				"#2F788F",
				"#2F788F",
				"#587678",
				"#2D8264",
				"#766599",
			),
			dark: palette(
				"#FFFFFF",
				"#9681C2",
				"#6D86A4",
				"#4A4C56",
				"#7DA9AB",
				"#51D0F8",
				"#51D0F8",
				"#7DA9AB",
				"#75D2B1",
				"#9681C2",
			),
		},
	},
	{
		id: "raindrop",
		name: "Raindrop",
		background: { from: "#8EC7FB", to: "#1C55AA" },
		syntax: {
			light: palette(
				"#687077",
				"#007BA1",
				"#507683",
				"#6E7780",
				"#008DAC",
				"#4F9488",
				"#4F9488",
				"#008DAC",
				"#7459E1",
				"#007BA1",
			),
			dark: palette(
				"#E4F2FF",
				"#008BB7",
				"#9DD8EB",
				"#6C808B",
				"#2ED9FF",
				"#1AD6B5",
				"#1AD6B5",
				"#2ED9FF",
				"#9984EE",
				"#008BB7",
			),
		},
	},
	{
		id: "sunset",
		name: "Sunset",
		background: { from: "#FFCF73", to: "#FF7A2F" },
		syntax: {
			light: palette(
				"#737568",
				"#AD5A78",
				"#8C703C",
				"#7A7055",
				"#A1642C",
				"#807410",
				"#807410",
				"#A1642C",
				"#856F00",
				"#AD5A78",
			),
			dark: palette(
				"#FFFFFF",
				"#E978A1",
				"#F9D38C",
				"#878572",
				"#FFAF65",
				"#E2D66B",
				"#E2D66B",
				"#FFAF65",
				"#E7CF55",
				"#E978A1",
			),
		},
	},
];

export const settings = {
	padding: PADDING_OPTIONS,
	scale: SCALE_OPTIONS,
	languages: LANGUAGE_IDS,
	defaults: {
		theme: "candy" as const,
		language: "typescript" as const,
		darkMode: true,
		background: true,
		padding: 64 as const,
		lineNumbers: false,
		title: "",
		scale: 2 as const,
	},
	limits: {
		maxCharacters: MAX_CHARACTERS,
		maxColumns: MAX_COLUMNS,
		maxLines: MAX_LINES,
		maxPixels: MAX_PIXELS,
	},
};

const ThemeSchema = Schema.Literals(THEME_IDS);
const LanguageSchema = Schema.Literals(LANGUAGE_IDS);
const PaddingSchema = Schema.Literals(PADDING_OPTIONS);
const ScaleSchema = Schema.Literals(SCALE_OPTIONS);

export const GenerateImageInput = Schema.Struct({
	code: Schema.String,
	theme: Schema.optional(ThemeSchema),
	language: Schema.optional(LanguageSchema),
	darkMode: Schema.optional(Schema.Boolean),
	background: Schema.optional(Schema.Boolean),
	padding: Schema.optional(PaddingSchema),
	lineNumbers: Schema.optional(Schema.Boolean),
	title: Schema.optional(Schema.String),
	scale: Schema.optional(ScaleSchema),
	highlightedLines: Schema.optional(Schema.Array(Schema.Int)),
});

export type GenerateImageInput = typeof GenerateImageInput.Type;

export class InvalidImageRequest extends Schema.TaggedError<InvalidImageRequest>()(
	"InvalidImageRequest",
	{
		reason: Schema.String,
	},
) {}

export class RasterFailed extends Schema.TaggedError<RasterFailed>()("RasterFailed", {
	reason: Schema.String,
}) {}

export type ImageRequest = {
	readonly code: string;
	readonly theme: Theme;
	readonly language: LanguageId;
	readonly darkMode: boolean;
	readonly background: boolean;
	readonly padding: Padding;
	readonly lineNumbers: boolean;
	readonly title: string;
	readonly scale: Scale;
	readonly highlightedLines: ReadonlySet<number>;
};

export const decodeImageRequest = Effect.fn("decodeImageRequest")(function* (input: unknown) {
	const decoded = yield* Schema.decodeUnknownEffect(GenerateImageInput)(input).pipe(
		Effect.mapError((error) => new InvalidImageRequest({ reason: error.message })),
	);
	const code = decoded.code.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
	if (code.length > MAX_CHARACTERS) {
		return yield* Effect.fail(
			new InvalidImageRequest({
				reason: `Code is longer than ${MAX_CHARACTERS} characters.`,
			}),
		);
	}
	const themeId = decoded.theme ?? settings.defaults.theme;
	const theme = THEMES.find((item) => item.id === themeId);
	if (!theme) {
		return yield* Effect.fail(new InvalidImageRequest({ reason: `Unknown theme ${themeId}.` }));
	}
	const title = (decoded.title ?? settings.defaults.title).trim().slice(0, 80);
	const highlightedLines = new Set((decoded.highlightedLines ?? []).filter((line) => line > 0));
	const request: ImageRequest = {
		code,
		theme,
		language: decoded.language ?? settings.defaults.language,
		darkMode: decoded.darkMode ?? settings.defaults.darkMode,
		background: decoded.background ?? settings.defaults.background,
		padding: decoded.padding ?? settings.defaults.padding,
		lineNumbers: decoded.lineNumbers ?? settings.defaults.lineNumbers,
		title,
		scale: decoded.scale ?? settings.defaults.scale,
		highlightedLines,
	};
	return request;
});

export const asMcpSchema = (schema: typeof GenerateImageInput) => {
	const validated = Schema.toStandardSchemaV1(schema);
	const json = Schema.toStandardJSONSchemaV1(schema);
	return {
		"~standard": {
			...validated["~standard"],
			jsonSchema: json["~standard"].jsonSchema,
		},
	};
};
