import { mkdir, writeFile } from "node:fs/promises";
import { Effect } from "effect";
import { decodeImageRequest, SCENES, THEME_IDS } from "../src/catalog.ts";
import { renderImage } from "../src/render.ts";

const sceneSample = `export async function renderFrame(src: string, seed = 42) {
  const tokens = tokenize(src, "typescript")
  const canvas = createSurface({ width: 720, grain: 0.06 })
  // deterministic procedural backdrop
  return rasterize(canvas, tokens, { scale: 2, seed })
}`;

const shots = [
	{
		file: "editor.png",
		theme: "pll",
		design: "editor",
		language: "typescript",
		title: "parse.ts",
		padding: 64,
		code: `export function parse(line: string) {
  const [key, value] = line.split("=")
  return { key, value: value?.trim() }
}
`,
	},
	{
		file: "terminal.png",
		theme: "tty",
		design: "terminal",
		language: "shell",
		title: "zsh",
		padding: 64,
		code: `git status --short
pnpm test
`,
	},
	{
		file: "ghostty.png",
		theme: "tty",
		design: "ghostty",
		language: "shell",
		title: "ghostty",
		padding: 64,
		code: `git status --short
pnpm test
`,
	},
	{
		file: "kitty.png",
		theme: "spi",
		design: "kitty",
		language: "shell",
		title: "zsh",
		padding: 64,
		code: `git status --short
pnpm test
`,
	},
	{
		file: "wezterm.png",
		theme: "irq",
		design: "wezterm",
		language: "shell",
		title: "zsh",
		padding: 64,
		code: `git status --short
pnpm test
`,
	},
	{
		file: "alacritty.png",
		theme: "adc",
		design: "alacritty",
		language: "shell",
		title: "Alacritty",
		padding: 64,
		code: `git status --short
pnpm test
`,
	},
	{
		file: "rust.png",
		theme: "vcc",
		design: "rust",
		language: "rust",
		title: "main.rs",
		padding: 64,
		code: `fn parse_line(line: &str) -> Option<(&str, &str)> {
    line.split_once('=')
}
`,
	},
	...SCENES.map((scene) => ({
		file: `scene-${scene.id}.png`,
		scene: scene.id,
		language: "typescript",
		title: "render.ts",
		padding: 64,
		lineNumbers: true,
		highlightedLines: scene.id === "topo" ? [3, 4] : undefined,
		code: sceneSample,
	})),
	...THEME_IDS.map((theme) => ({
		file: `${theme}.png`,
		theme,
		design: "editor",
		language: "typescript",
		title: "theme.ts",
		padding: 32,
		code: `const answer = 42

export function greet(name: string) {
  return \`hello \${name}\`
}
`,
	})),
];

await mkdir(new URL("../public/examples/", import.meta.url), { recursive: true });

for (const shot of shots) {
	const image = await Effect.runPromise(
		Effect.gen(function* () {
			const request = yield* decodeImageRequest({
				code: shot.code,
				scene: shot.scene,
				theme: shot.theme,
				design: shot.design,
				language: shot.language,
				title: shot.title,
				padding: shot.padding,
				lineNumbers: shot.lineNumbers,
				highlightedLines: shot.highlightedLines,
				darkMode: shot.scene ? undefined : true,
				background: true,
				scale: 2,
			});
			return yield* renderImage(request);
		}),
	);
	await writeFile(new URL(`../public/examples/${shot.file}`, import.meta.url), image.png);
	console.log(`${shot.file} ${image.width}x${image.height}`);
}
