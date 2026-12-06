import { Effect, Schema } from "effect";

export const THEME_IDS = [
	"tty",
	"dma",
	"pll",
	"rst",
	"uart",
	"gpio",
	"i2c",
	"spi",
	"tx",
	"irq",
	"adc",
	"gnd",
	"dram",
	"nmi",
	"bus",
	"rf",
	"ceramic",
	"cs",
	"bias",
	"alert",
	"pwm",
	"clk",
	"fault",
	"sram",
	"phy",
	"mask",
	"nack",
	"miso",
	"rx",
	"vcc",
] as const;

export const DESIGN_IDS = [
	"ghostty",
	"kitty",
	"wezterm",
	"alacritty",
	"editor",
	"terminal",
	"rust",
] as const;

export const SCENE_IDS = [
	"aurora",
	"pcb",
	"blueprint",
	"crt",
	"riso",
	"topo",
	"film",
	"bauhaus",
	"outrun",
	"iso",
	"receipt",
	"titanium",
	"notebook",
	"cosmos",
	"hud",
	"silk",
	"carbon",
	"system6",
	"terrazzo",
	"prism",
] as const;

export const LANGUAGE_IDS = [
	"astro",
	"shell",
	"csharp",
	"cpp",
	"cedar",
	"clojure",
	"console",
	"crystal",
	"css",
	"cypher",
	"dart",
	"diff",
	"dockerfile",
	"elixir",
	"elm",
	"erb",
	"erlang",
	"gleam",
	"go",
	"graphql",
	"haskell",
	"hcl",
	"html",
	"java",
	"javascript",
	"json",
	"jsx",
	"julia",
	"kotlin",
	"latex",
	"liquid",
	"lisp",
	"lua",
	"markdown",
	"matlab",
	"move",
	"nix",
	"objectivec",
	"ocaml",
	"php",
	"plaintext",
	"powershell",
	"prisma",
	"python",
	"r",
	"ruby",
	"rust",
	"scala",
	"scss",
	"solidity",
	"sql",
	"svelte",
	"swift",
	"toml",
	"tsx",
	"typescript",
	"v",
	"vue",
	"xml",
	"yaml",
	"zig",
] as const;

export type LanguageMeta = {
	readonly id: LanguageId;
	readonly name: string;
	readonly badge: string;
};

export const FONT_IDS = [
	"jetbrains",
	"geist",
	"plex",
	"fira",
	"source",
	"space",
	"martian",
	"victor",
	"sharetech",
	"vt323",
] as const;

export const PADDING_OPTIONS = [16, 32, 64, 128] as const;
export const SCALE_OPTIONS = [1, 2, 4, 6] as const;
export const FONT_SIZE_OPTIONS = [12, 14, 16, 18, 20, 24, 28, 32] as const;

export const MIN_FONT_SIZE = 10;
export const MAX_FONT_SIZE = 32;
export const MAX_CHARACTERS = 8_000;
export const MAX_COLUMNS = 96;
export const MAX_LINES = 80;
export const MAX_PIXELS = 4_000_000;

export type ThemeId = (typeof THEME_IDS)[number];
export type DesignId = (typeof DESIGN_IDS)[number];
export type SceneId = (typeof SCENE_IDS)[number];
export type SceneCategory = "hardware" | "print" | "atmospheric" | "retro";
export type FontId = (typeof FONT_IDS)[number];
export type LanguageId = (typeof LANGUAGE_IDS)[number];

export const LANGUAGE_META: Record<LanguageId, LanguageMeta> = {
	astro: { id: "astro", name: "Astro", badge: "ASTRO" },
	shell: { id: "shell", name: "Bash", badge: "SH" },
	csharp: { id: "csharp", name: "C#", badge: "C#" },
	cpp: { id: "cpp", name: "C++", badge: "CPP" },
	cedar: { id: "cedar", name: "Cedar", badge: "CEDAR" },
	clojure: { id: "clojure", name: "Clojure", badge: "CLJ" },
	console: { id: "console", name: "Console", badge: "TERM" },
	crystal: { id: "crystal", name: "Crystal", badge: "CR" },
	css: { id: "css", name: "CSS", badge: "CSS" },
	cypher: { id: "cypher", name: "Cypher", badge: "CYPHER" },
	dart: { id: "dart", name: "Dart", badge: "DART" },
	diff: { id: "diff", name: "Diff", badge: "DIFF" },
	dockerfile: { id: "dockerfile", name: "Docker", badge: "DOCKER" },
	elixir: { id: "elixir", name: "Elixir", badge: "EX" },
	elm: { id: "elm", name: "Elm", badge: "ELM" },
	erb: { id: "erb", name: "ERB", badge: "ERB" },
	erlang: { id: "erlang", name: "Erlang", badge: "ERL" },
	gleam: { id: "gleam", name: "Gleam", badge: "GLEAM" },
	go: { id: "go", name: "Go", badge: "GO" },
	graphql: { id: "graphql", name: "GraphQL", badge: "GQL" },
	haskell: { id: "haskell", name: "Haskell", badge: "HS" },
	hcl: { id: "hcl", name: "HCL", badge: "HCL" },
	html: { id: "html", name: "HTML", badge: "HTML" },
	java: { id: "java", name: "Java", badge: "JAVA" },
	javascript: { id: "javascript", name: "JavaScript", badge: "JS" },
	json: { id: "json", name: "JSON", badge: "JSON" },
	jsx: { id: "jsx", name: "JSX", badge: "JSX" },
	julia: { id: "julia", name: "Julia", badge: "JL" },
	kotlin: { id: "kotlin", name: "Kotlin", badge: "KT" },
	latex: { id: "latex", name: "LaTeX", badge: "TEX" },
	liquid: { id: "liquid", name: "Liquid", badge: "LIQUID" },
	lisp: { id: "lisp", name: "Lisp", badge: "LISP" },
	lua: { id: "lua", name: "Lua", badge: "LUA" },
	markdown: { id: "markdown", name: "Markdown", badge: "MD" },
	matlab: { id: "matlab", name: "MATLAB", badge: "MAT" },
	move: { id: "move", name: "Move", badge: "MOVE" },
	nix: { id: "nix", name: "Nix", badge: "NIX" },
	objectivec: { id: "objectivec", name: "Objective-C", badge: "OBJC" },
	ocaml: { id: "ocaml", name: "OCaml", badge: "ML" },
	php: { id: "php", name: "PHP", badge: "PHP" },
	plaintext: { id: "plaintext", name: "Plaintext", badge: "TXT" },
	powershell: { id: "powershell", name: "Powershell", badge: "PS1" },
	prisma: { id: "prisma", name: "Prisma", badge: "PRISMA" },
	python: { id: "python", name: "Python", badge: "PY" },
	r: { id: "r", name: "R", badge: "R" },
	ruby: { id: "ruby", name: "Ruby", badge: "RB" },
	rust: { id: "rust", name: "Rust", badge: "RS" },
	scala: { id: "scala", name: "Scala", badge: "SCALA" },
	scss: { id: "scss", name: "SCSS", badge: "SCSS" },
	solidity: { id: "solidity", name: "Solidity", badge: "SOL" },
	sql: { id: "sql", name: "SQL", badge: "SQL" },
	svelte: { id: "svelte", name: "Svelte", badge: "SVELTE" },
	swift: { id: "swift", name: "Swift", badge: "SWIFT" },
	toml: { id: "toml", name: "TOML", badge: "TOML" },
	tsx: { id: "tsx", name: "TSX", badge: "TSX" },
	typescript: { id: "typescript", name: "TypeScript", badge: "TS" },
	v: { id: "v", name: "V", badge: "V" },
	vue: { id: "vue", name: "Vue", badge: "VUE" },
	xml: { id: "xml", name: "XML", badge: "XML" },
	yaml: { id: "yaml", name: "YAML", badge: "YAML" },
	zig: { id: "zig", name: "Zig", badge: "ZIG" },
};
export type Padding = (typeof PADDING_OPTIONS)[number];
export type Scale = (typeof SCALE_OPTIONS)[number];

export type Scene = {
	readonly id: SceneId;
	readonly name: string;
	readonly category: SceneCategory;
	readonly defaultTheme: ThemeId;
	readonly defaultDarkMode: boolean;
	readonly description: string;
};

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
		id: "tty",
		name: "TTY",
		background: { from: "#06210F", to: "#000000" },
		syntax: {
			light: palette(
				"#102816",
				"#4A6B00",
				"#3F6212",
				"#6B8F74",
				"#0E7A32",
				"#1B6B3A",
				"#146B38",
				"#3D6A4A",
				"#5C6E00",
				"#1F6A3C",
			),
			dark: palette(
				"#C6F7C6",
				"#E8FF6A",
				"#D6FF8A",
				"#3E6B48",
				"#5DFF8A",
				"#9CFFB0",
				"#7DFFB2",
				"#4F8F62",
				"#E4FF70",
				"#8CFF9A",
			),
		},
	},
	{
		id: "dma",
		name: "DMA",
		background: { from: "#2A1848", to: "#12081F" },
		syntax: {
			light: palette(
				"#241433",
				"#8A3D62",
				"#6B4A2A",
				"#7A6E86",
				"#5B3D9A",
				"#3D5F8A",
				"#3D5F8A",
				"#6A5878",
				"#6B5420",
				"#5B3D9A",
			),
			dark: palette(
				"#F2E9FF",
				"#FF9AD5",
				"#F0C4A0",
				"#7A6B93",
				"#C9A6FF",
				"#A9D4FF",
				"#8EC5FF",
				"#B9A6D6",
				"#FFD27A",
				"#D4B8FF",
			),
		},
	},
	{
		id: "pll",
		name: "PLL",
		background: { from: "#3C3456", to: "#8E86B8" },
		syntax: {
			light: palette(
				"#2C2840",
				"#8A4A68",
				"#6E5428",
				"#7A748C",
				"#6A4A98",
				"#3E6A58",
				"#3E6A58",
				"#6E6484",
				"#4A5088",
				"#6A4A98",
			),
			dark: palette(
				"#F7F4FF",
				"#FFB4D0",
				"#F3D48A",
				"#8E86A8",
				"#E7B3FF",
				"#C4B5FF",
				"#9AD7C8",
				"#C8B8E0",
				"#B7C6FF",
				"#E7B3FF",
			),
		},
	},
	{
		id: "rst",
		name: "RST",
		background: { from: "#4A1024", to: "#1A0A10" },
		syntax: {
			light: palette(
				"#3A1822",
				"#A84820",
				"#7A4030",
				"#8A6A72",
				"#A12648",
				"#7A3850",
				"#7A3850",
				"#8A5A66",
				"#8A5A18",
				"#A12648",
			),
			dark: palette(
				"#FFE8EE",
				"#FF8FA8",
				"#FFC2A8",
				"#8A5A68",
				"#FF6B8A",
				"#FFD0DC",
				"#F2A3C2",
				"#C98496",
				"#FFB86B",
				"#FF6B8A",
			),
		},
	},
	{
		id: "uart",
		name: "UART",
		background: { from: "#1B3A4B", to: "#0E1C24" },
		syntax: {
			light: palette(
				"#1A2C36",
				"#8A6420",
				"#6A5430",
				"#6A7C86",
				"#1A6A86",
				"#2A5A68",
				"#2A5A68",
				"#5A707A",
				"#3A6848",
				"#1A6A86",
			),
			dark: palette(
				"#E6F1F5",
				"#F2C14E",
				"#F0D7A8",
				"#6D8490",
				"#7FDBFF",
				"#C5E4F2",
				"#9AD0E8",
				"#8AA4B0",
				"#B8E0C8",
				"#7FDBFF",
			),
		},
	},
	{
		id: "gpio",
		name: "GPIO",
		background: { from: "#1E3A24", to: "#0E1A12" },
		syntax: {
			light: palette(
				"#1A2A1C",
				"#7A5A18",
				"#5A5430",
				"#627064",
				"#2A6A38",
				"#3A6840",
				"#3A6840",
				"#5A6E58",
				"#4A6218",
				"#2A6A38",
			),
			dark: palette(
				"#E7F2E4",
				"#F0C36A",
				"#E6D39A",
				"#6D806C",
				"#8FDB7A",
				"#C6E2C0",
				"#A9D4B0",
				"#7E947C",
				"#D4E89A",
				"#8FDB7A",
			),
		},
	},
	{
		id: "i2c",
		name: "I2C",
		background: { from: "#0E3A3A", to: "#071616" },
		syntax: {
			light: palette(
				"#14302E",
				"#8A4068",
				"#6A5430",
				"#5E7470",
				"#0E6A64",
				"#2A5A68",
				"#2A5A68",
				"#56706C",
				"#6A5A18",
				"#0E6A64",
			),
			dark: palette(
				"#E5F7F4",
				"#F9A8D4",
				"#F6D7A8",
				"#5E7A76",
				"#5EEAD4",
				"#CFFAFE",
				"#99F6E4",
				"#7AA8A2",
				"#FDE68A",
				"#5EEAD4",
			),
		},
	},
	{
		id: "spi",
		name: "SPI",
		background: { from: "#122A5C", to: "#070E22" },
		syntax: {
			light: palette(
				"#162038",
				"#8A4060",
				"#6A4E30",
				"#667088",
				"#244A98",
				"#2A4A78",
				"#2A4A78",
				"#5A6888",
				"#5A4890",
				"#244A98",
			),
			dark: palette(
				"#E8EEFF",
				"#F9A8D4",
				"#F5D0A9",
				"#6E7C9A",
				"#8AB4FF",
				"#BFDBFE",
				"#93C5FD",
				"#8B9CC0",
				"#C4B5FD",
				"#8AB4FF",
			),
		},
	},
	{
		id: "tx",
		name: "TX",
		background: { from: "#7A3E12", to: "#2A1408" },
		syntax: {
			light: palette(
				"#3A2614",
				"#A84820",
				"#6A4A20",
				"#8A7460",
				"#A86A10",
				"#8A5A28",
				"#8A5A28",
				"#8A7058",
				"#7A6418",
				"#A86A10",
			),
			dark: palette(
				"#FFF4E5",
				"#FF8A5B",
				"#FFE08A",
				"#A68462",
				"#FFB020",
				"#FFE7C2",
				"#FFC46B",
				"#D4A574",
				"#FFD58A",
				"#FFB020",
			),
		},
	},
	{
		id: "irq",
		name: "IRQ",
		background: { from: "#8A2A12", to: "#2A0A06" },
		syntax: {
			light: palette(
				"#3A1A10",
				"#A84820",
				"#7A4030",
				"#8A7068",
				"#C43A12",
				"#8A4030",
				"#A84828",
				"#7A5850",
				"#8A5A18",
				"#C43A12",
			),
			dark: palette(
				"#FFE8DC",
				"#FFD0A8",
				"#FFC9A0",
				"#A87868",
				"#FF6A3C",
				"#FFB088",
				"#FF8A5A",
				"#C88870",
				"#FFD27A",
				"#FF6A3C",
			),
		},
	},
	{
		id: "adc",
		name: "ADC",
		background: { from: "#E4F3FA", to: "#8FB8D0" },
		syntax: {
			light: palette(
				"#1A3340",
				"#1A6A86",
				"#3A5870",
				"#6A8490",
				"#1A6A98",
				"#2A5878",
				"#2A5878",
				"#5A7888",
				"#2A6880",
				"#1A6A98",
			),
			dark: palette(
				"#EAF6FF",
				"#B9F6FF",
				"#D7ECFF",
				"#7A98A8",
				"#8FD4FF",
				"#C5E8FF",
				"#A9D8F0",
				"#9BB4C4",
				"#D4F1FF",
				"#8FD4FF",
			),
		},
	},
	{
		id: "gnd",
		name: "GND",
		background: { from: "#0C1220", to: "#05070E" },
		syntax: {
			light: palette(
				"#1A2436",
				"#3A4A68",
				"#5A4830",
				"#667088",
				"#2A4478",
				"#3A5070",
				"#3A5070",
				"#5A6880",
				"#6A5A30",
				"#2A4478",
			),
			dark: palette(
				"#E8EEF8",
				"#C9D6EA",
				"#F0D9B5",
				"#667088",
				"#9BB6E0",
				"#D5E2F4",
				"#C5D4EC",
				"#8090A8",
				"#E7D7A8",
				"#9BB6E0",
			),
		},
	},
	{
		id: "dram",
		name: "DRAM",
		background: { from: "#E6D3B0", to: "#A88858" },
		syntax: {
			light: palette(
				"#3A2E1C",
				"#8A6420",
				"#6A5430",
				"#8A7A60",
				"#A07830",
				"#7A5A30",
				"#7A5A30",
				"#8A7458",
				"#7A6418",
				"#A07830",
			),
			dark: palette(
				"#FFF6E8",
				"#F0C36A",
				"#FFE3B8",
				"#B09A78",
				"#E8B86A",
				"#FFE7C2",
				"#F2D2A0",
				"#C8B08A",
				"#FFE08A",
				"#E8B86A",
			),
		},
	},
	{
		id: "nmi",
		name: "NMI",
		background: { from: "#4A1848", to: "#1A0818" },
		syntax: {
			light: palette(
				"#3A1430",
				"#8A3868",
				"#6A4030",
				"#7A6070",
				"#8A2870",
				"#6A3858",
				"#6A3858",
				"#7A5870",
				"#7A5820",
				"#8A2870",
			),
			dark: palette(
				"#FBE8F6",
				"#F0A8D8",
				"#F6D0A8",
				"#8A6880",
				"#E070C0",
				"#F8C4E4",
				"#D9A0E0",
				"#B888A8",
				"#F0C878",
				"#E070C0",
			),
		},
	},
	{
		id: "bus",
		name: "Bus",
		background: { from: "#3E4854", to: "#1C242C" },
		syntax: {
			light: palette(
				"#1C242C",
				"#4A5A68",
				"#5A4830",
				"#6A7680",
				"#3A4E60",
				"#3A4A58",
				"#3A4A58",
				"#5A6874",
				"#6A5A30",
				"#3A4E60",
			),
			dark: palette(
				"#EEF2F6",
				"#C5D0DC",
				"#E4C89A",
				"#8A96A2",
				"#A8C0D4",
				"#D5DEE8",
				"#C2D2E0",
				"#98A6B4",
				"#D7C48A",
				"#A8C0D4",
			),
		},
	},
	{
		id: "rf",
		name: "RF",
		background: { from: "#12382C", to: "#2A1848" },
		syntax: {
			light: palette(
				"#142820",
				"#5A3878",
				"#6A5420",
				"#5E7068",
				"#1E6A58",
				"#3A6858",
				"#4A4878",
				"#5A7068",
				"#6A5420",
				"#1E6A58",
			),
			dark: palette(
				"#E8FFF6",
				"#C4B5FD",
				"#FDE68A",
				"#6E8A80",
				"#6EE7B7",
				"#A7F3D0",
				"#C4B5FD",
				"#8AA89C",
				"#F9A8D4",
				"#6EE7B7",
			),
		},
	},
	{
		id: "ceramic",
		name: "Ceramic",
		background: { from: "#C46A48", to: "#6A3224" },
		syntax: {
			light: palette(
				"#3A2018",
				"#A85030",
				"#7A4830",
				"#8A7068",
				"#B55230",
				"#8A4830",
				"#8A4830",
				"#8A6858",
				"#8A5A20",
				"#B55230",
			),
			dark: palette(
				"#FFF1EA",
				"#F0A070",
				"#FFD0B8",
				"#C49888",
				"#FF8A62",
				"#FFD0BC",
				"#F2B098",
				"#D4A090",
				"#FFD08A",
				"#FF8A62",
			),
		},
	},
	{
		id: "cs",
		name: "CS",
		background: { from: "#243848", to: "#101820" },
		syntax: {
			light: palette(
				"#182028",
				"#8A6420",
				"#5A4830",
				"#607078",
				"#2A4A60",
				"#2A4050",
				"#2A4050",
				"#5A6874",
				"#5A6830",
				"#2A4A60",
			),
			dark: palette(
				"#E6EEF4",
				"#F2C14E",
				"#D5E4F0",
				"#708088",
				"#8FB8D8",
				"#C5D8E8",
				"#A9C8DE",
				"#8498A6",
				"#E7D48A",
				"#8FB8D8",
			),
		},
	},
	{
		id: "bias",
		name: "Bias",
		background: { from: "#F0C45A", to: "#C48420" },
		syntax: {
			light: palette(
				"#3A2C10",
				"#A87818",
				"#7A5A20",
				"#8A7448",
				"#B8860B",
				"#8A6820",
				"#8A6820",
				"#8A7048",
				"#8A6A18",
				"#B8860B",
			),
			dark: palette(
				"#FFF8E8",
				"#FFE08A",
				"#FFF0C8",
				"#C8A868",
				"#FFD056",
				"#FFE7B0",
				"#FFE09A",
				"#D4B070",
				"#FFF3C4",
				"#FFD056",
			),
		},
	},
	{
		id: "alert",
		name: "Alert",
		background: { from: "#E07AA8", to: "#8A3068" },
		syntax: {
			light: palette(
				"#3A1828",
				"#A84868",
				"#7A4830",
				"#8A6878",
				"#B43A70",
				"#8A3858",
				"#8A3858",
				"#8A6878",
				"#8A5A20",
				"#B43A70",
			),
			dark: palette(
				"#FFF0F6",
				"#FFB4D4",
				"#FFE0B8",
				"#C890A8",
				"#FF7AAD",
				"#FFD0E4",
				"#F2A8C8",
				"#D4A0B4",
				"#FFD27A",
				"#FF7AAD",
			),
		},
	},
	{
		id: "pwm",
		name: "PWM",
		background: { from: "#0C2818", to: "#041008" },
		syntax: {
			light: palette(
				"#102014",
				"#5A7018",
				"#4A5428",
				"#5A7060",
				"#1E6A32",
				"#2A5838",
				"#2A5838",
				"#4A6454",
				"#5A6818",
				"#1E6A32",
			),
			dark: palette(
				"#E4F6E8",
				"#C6E2A0",
				"#D8F0C8",
				"#5E7A64",
				"#7DDB8A",
				"#C8E8C4",
				"#A8D8B0",
				"#6E8C74",
				"#E4F08A",
				"#7DDB8A",
			),
		},
	},
	{
		id: "clk",
		name: "CLK",
		background: { from: "#F4FBFD", to: "#C5DCE8" },
		syntax: {
			light: palette(
				"#1A3038",
				"#2A6880",
				"#4A6070",
				"#6A8490",
				"#2A7090",
				"#3A6070",
				"#3A6070",
				"#5A7884",
				"#3A6878",
				"#2A7090",
			),
			dark: palette(
				"#F4FBFF",
				"#D4F1FF",
				"#E8F4FF",
				"#8AA8B8",
				"#B9E6FF",
				"#E0F4FF",
				"#CDEAF8",
				"#A8C4D0",
				"#EAF6FF",
				"#B9E6FF",
			),
		},
	},
	{
		id: "fault",
		name: "Fault",
		background: { from: "#140606", to: "#A81810" },
		syntax: {
			light: palette(
				"#3A1210",
				"#A83020",
				"#7A3828",
				"#8A6058",
				"#C42818",
				"#8A3028",
				"#8A3028",
				"#7A5048",
				"#8A5818",
				"#C42818",
			),
			dark: palette(
				"#FFE8E4",
				"#FFB4A8",
				"#FFD0A0",
				"#A07068",
				"#FF5A4A",
				"#FFC2B8",
				"#FF8A78",
				"#C08078",
				"#FFD27A",
				"#FF5A4A",
			),
		},
	},
	{
		id: "sram",
		name: "SRAM",
		background: { from: "#F7F1E8", to: "#D9D0C4" },
		syntax: {
			light: palette(
				"#3A342C",
				"#8A6840",
				"#6A5840",
				"#8A8074",
				"#7A6854",
				"#6A5848",
				"#6A5848",
				"#8A7C70",
				"#7A6428",
				"#7A6854",
			),
			dark: palette(
				"#FFFBF6",
				"#F0D8B0",
				"#F6E6D0",
				"#B0A498",
				"#E8D2B8",
				"#F8EEE4",
				"#F2E4D4",
				"#C8BAA8",
				"#F6E2B8",
				"#E8D2B8",
			),
		},
	},
	{
		id: "phy",
		name: "PHY",
		background: { from: "#1A4A40", to: "#0A221C" },
		syntax: {
			light: palette(
				"#102820",
				"#8A6420",
				"#4A5840",
				"#5A7870",
				"#1A6A58",
				"#2A5850",
				"#2A5850",
				"#4A6860",
				"#6A6818",
				"#1A6A58",
			),
			dark: palette(
				"#E6F7F2",
				"#F0C36A",
				"#C8F0E0",
				"#6A9084",
				"#5EE0C0",
				"#C6F5E6",
				"#8FE0C8",
				"#7AA89C",
				"#E7E08A",
				"#5EE0C0",
			),
		},
	},
	{
		id: "mask",
		name: "Mask",
		background: { from: "#0E0E0E", to: "#2A2416" },
		syntax: {
			light: palette(
				"#2A2418",
				"#A07820",
				"#6A5430",
				"#7A7060",
				"#8A6820",
				"#6A5840",
				"#6A5840",
				"#6A6054",
				"#8A6A18",
				"#8A6820",
			),
			dark: palette(
				"#F6F1E6",
				"#F2C14E",
				"#E8D7A8",
				"#8A8070",
				"#E2B657",
				"#F6E6C0",
				"#F0D48A",
				"#A89880",
				"#FFE08A",
				"#E2B657",
			),
		},
	},
	{
		id: "nack",
		name: "NACK",
		background: { from: "#F8D5E0", to: "#E09AB0" },
		syntax: {
			light: palette(
				"#3A1824",
				"#A84860",
				"#7A4838",
				"#8A6874",
				"#C44870",
				"#8A3854",
				"#8A3854",
				"#8A6874",
				"#8A5A20",
				"#C44870",
			),
			dark: palette(
				"#FFF5F8",
				"#FFB4C8",
				"#FFE0C8",
				"#C8A0AE",
				"#FF8AAB",
				"#FFD0DC",
				"#F2B4C8",
				"#D4A8B6",
				"#FFD08A",
				"#FF8AAB",
			),
		},
	},
	{
		id: "miso",
		name: "MISO",
		background: { from: "#163044", to: "#0A1824" },
		syntax: {
			light: palette(
				"#14202C",
				"#2A6080",
				"#5A4830",
				"#607080",
				"#1E4E70",
				"#2A4860",
				"#2A4860",
				"#4A6070",
				"#4A6830",
				"#1E4E70",
			),
			dark: palette(
				"#E7F2F8",
				"#A9D4E8",
				"#F0D8B0",
				"#6E8494",
				"#7EB6D4",
				"#C5E0EE",
				"#A8D0E4",
				"#849AAB",
				"#D4E8C8",
				"#7EB6D4",
			),
		},
	},
	{
		id: "rx",
		name: "RX",
		background: { from: "#F2C14A", to: "#E07A20" },
		syntax: {
			light: palette(
				"#3A2808",
				"#C45A10",
				"#7A5018",
				"#8A7040",
				"#C47A08",
				"#8A5818",
				"#8A5818",
				"#8A6840",
				"#A86810",
				"#C47A08",
			),
			dark: palette(
				"#FFF8E6",
				"#FFE08A",
				"#FFF0C0",
				"#C8A060",
				"#FFCC33",
				"#FFE7A8",
				"#FFD56A",
				"#D4A868",
				"#FFF3C4",
				"#FFCC33",
			),
		},
	},
	{
		id: "vcc",
		name: "VCC",
		background: { from: "#10140A", to: "#C6E020" },
		syntax: {
			light: palette(
				"#1A2208",
				"#6A8010",
				"#4A5818",
				"#6A7848",
				"#5A8A08",
				"#4A6818",
				"#4A6818",
				"#5A6838",
				"#6A7010",
				"#5A8A08",
			),
			dark: palette(
				"#F4FFD0",
				"#E8FF6A",
				"#D6FF8A",
				"#8A9A60",
				"#D6FF3A",
				"#E8FFA0",
				"#C8F060",
				"#A8B870",
				"#F4FF80",
				"#D6FF3A",
			),
		},
	},
];

export const settings = {
	padding: PADDING_OPTIONS,
	scale: SCALE_OPTIONS,
	fontSizes: FONT_SIZE_OPTIONS,
	languages: LANGUAGE_IDS,
	designs: DESIGN_IDS,
	defaults: {
		theme: "pll" as const,
		language: "typescript" as const,
		design: "ghostty" as const,
		font: "jetbrains" as const,
		fontSize: 16,
		darkMode: true,
		background: true,
		padding: 64 as const,
		lineNumbers: false,
		title: "",
		scale: 2 as const,
	},
	limits: {
		minFontSize: MIN_FONT_SIZE,
		maxFontSize: MAX_FONT_SIZE,
		maxCharacters: MAX_CHARACTERS,
		maxColumns: MAX_COLUMNS,
		maxLines: MAX_LINES,
		maxPixels: MAX_PIXELS,
	},
	scenes: SCENE_IDS,
	fonts: FONT_IDS,
};

export const SCENES: readonly Scene[] = [
	{
		id: "aurora",
		name: "Aurora Mesh + Glass",
		category: "atmospheric",
		defaultTheme: "rf",
		defaultDarkMode: true,
		description: "Multi-orb radial mesh, film grain, frosted glass card, specular rim.",
	},
	{
		id: "pcb",
		name: "PCB Solder Mask",
		category: "hardware",
		defaultTheme: "gpio",
		defaultDarkMode: true,
		description: "Emerald solder mask, 45° copper and gold traces, vias, mounting holes, IC card.",
	},
	{
		id: "blueprint",
		name: "Engineering Blueprint",
		category: "hardware",
		defaultTheme: "spi",
		defaultDarkMode: true,
		description:
			"Cyanotype drafting grid, crop marks, live dimension lines, technical title block.",
	},
	{
		id: "crt",
		name: "CRT / Oscilloscope",
		category: "hardware",
		defaultTheme: "tty",
		defaultDarkMode: true,
		description: "Phosphor graticule, glowing sine and PWM waveforms, scanlines, green text bloom.",
	},
	{
		id: "riso",
		name: "Risograph Brutalist",
		category: "print",
		defaultTheme: "tx",
		defaultDarkMode: false,
		description:
			"140gsm cream paper, vermilion and cobalt halftone dots, bold ink border, hard shadow.",
	},
	{
		id: "topo",
		name: "Topographic Contours",
		category: "atmospheric",
		defaultTheme: "tx",
		defaultDarkMode: true,
		description: "Procedural elevation contours, warm obsidian card, gold rim light.",
	},
	{
		id: "film",
		name: "35mm Slide Film",
		category: "print",
		defaultTheme: "dram",
		defaultDarkMode: true,
		description:
			"Darkroom film strip with sprocket perforations, amber rebate markings, halation glow.",
	},
	{
		id: "bauhaus",
		name: "Swiss Bauhaus Grid",
		category: "retro",
		defaultTheme: "spi",
		defaultDarkMode: false,
		description: "Primary geometric color blocks, hairline Swiss grid, sharp editorial frame.",
	},
	{
		id: "outrun",
		name: "Synthwave Horizon",
		category: "retro",
		defaultTheme: "nmi",
		defaultDarkMode: true,
		description: "Sliced neon sunset, vanishing perspective grid, cyan-to-pink glowing rim.",
	},
	{
		id: "iso",
		name: "Isometric Lattice",
		category: "retro",
		defaultTheme: "uart",
		defaultDarkMode: true,
		description: "Architectural 3-tone isometric cube tessellation with cyan edge highlights.",
	},
	{
		id: "receipt",
		name: "Thermal POS Receipt",
		category: "print",
		defaultTheme: "bus",
		defaultDarkMode: false,
		description: "Serrated zigzag paper tear, dashed dividers, barcode, monochrome ink.",
	},
	{
		id: "titanium",
		name: "Brushed Titanium",
		category: "hardware",
		defaultTheme: "bus",
		defaultDarkMode: true,
		description: "Anodized brushed aluminum grain, corner screws, orange LED, recessed OLED.",
	},
	{
		id: "notebook",
		name: "Notebook & Margin",
		category: "print",
		defaultTheme: "dram",
		defaultDarkMode: false,
		description: "Ruled warm cream paper, red vertical margin rule, typographic listing.",
	},
	{
		id: "cosmos",
		name: "Celestial Star Chart",
		category: "atmospheric",
		defaultTheme: "gnd",
		defaultDarkMode: true,
		description: "Observatory navy, azimuth rings, dashed constellations, glowing stars.",
	},
	{
		id: "hud",
		name: "Tactical Cyber HUD",
		category: "hardware",
		defaultTheme: "bias",
		defaultDarkMode: true,
		description: "Hazard stripes, tactical corner brackets, RGB glitch offset, chamfered frame.",
	},
	{
		id: "silk",
		name: "Liquid Silk Waves",
		category: "atmospheric",
		defaultTheme: "rst",
		defaultDarkMode: true,
		description: "Flowing translucent gradient ribbons across a deep plum-coral canvas.",
	},
	{
		id: "carbon",
		name: "Carbon Fiber Weave",
		category: "hardware",
		defaultTheme: "irq",
		defaultDarkMode: true,
		description: "Diagonal twill carbon weave pattern, studio specular sweep, motorsport stripe.",
	},
	{
		id: "system6",
		name: "Classic Mac 1984",
		category: "retro",
		defaultTheme: "bus",
		defaultDarkMode: false,
		description: "1-bit stipple dither, System 6 menu bar, striped window title, monochrome ink.",
	},
	{
		id: "terrazzo",
		name: "Terrazzo Stone",
		category: "print",
		defaultTheme: "gpio",
		defaultDarkMode: true,
		description: "Warm limestone grain with terracotta, ochre, and forest stone chips.",
	},
	{
		id: "prism",
		name: "Optical Laser Prism",
		category: "atmospheric",
		defaultTheme: "pll",
		defaultDarkMode: true,
		description: "Pitch-black optical bench with refracted white beam into glowing spectrum.",
	},
];

const ThemeSchema = Schema.Literals(THEME_IDS);
const LanguageSchema = Schema.Literals(LANGUAGE_IDS);
const DesignSchema = Schema.Literals(DESIGN_IDS);
const SceneSchema = Schema.Literals(SCENE_IDS);
const FontSchema = Schema.Literals(FONT_IDS);
const PaddingSchema = Schema.Literals(PADDING_OPTIONS);
const ScaleSchema = Schema.Literals(SCALE_OPTIONS);

export const GenerateImageInput = Schema.Struct({
	code: Schema.String,
	theme: Schema.optional(ThemeSchema),
	scene: Schema.optional(SceneSchema),
	font: Schema.optional(FontSchema),
	fontSize: Schema.optional(Schema.Int),
	language: Schema.optional(LanguageSchema),
	design: Schema.optional(DesignSchema),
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
	readonly scene: Scene | undefined;
	readonly font: FontId;
	readonly fontSize: number;
	readonly language: LanguageId;
	readonly design: DesignId;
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
	const scene =
		decoded.scene === undefined ? undefined : SCENES.find((item) => item.id === decoded.scene);
	if (decoded.scene !== undefined && !scene) {
		return yield* Effect.fail(
			new InvalidImageRequest({ reason: `Unknown scene ${decoded.scene}.` }),
		);
	}
	const themeId = decoded.theme ?? scene?.defaultTheme ?? settings.defaults.theme;
	const theme = THEMES.find((item) => item.id === themeId);
	if (!theme) {
		return yield* Effect.fail(new InvalidImageRequest({ reason: `Unknown theme ${themeId}.` }));
	}
	const fontSize = decoded.fontSize ?? settings.defaults.fontSize;
	if (fontSize < MIN_FONT_SIZE || fontSize > MAX_FONT_SIZE) {
		return yield* Effect.fail(
			new InvalidImageRequest({
				reason: `fontSize must be between ${MIN_FONT_SIZE} and ${MAX_FONT_SIZE}.`,
			}),
		);
	}
	const title = (decoded.title ?? settings.defaults.title).trim().slice(0, 80);
	const highlightedLines = new Set((decoded.highlightedLines ?? []).filter((line) => line > 0));
	const request: ImageRequest = {
		code,
		theme,
		scene,
		font: decoded.font ?? settings.defaults.font,
		fontSize,
		language: decoded.language ?? settings.defaults.language,
		design: decoded.design ?? settings.defaults.design,
		darkMode: decoded.darkMode ?? scene?.defaultDarkMode ?? settings.defaults.darkMode,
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
