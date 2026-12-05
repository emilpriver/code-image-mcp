import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { Effect } from "effect";
import { decodeImageRequest, THEME_IDS } from "../src/catalog.ts";
import { renderImage } from "../src/render.ts";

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
				theme: shot.theme,
				design: shot.design,
				language: shot.language,
				title: shot.title,
				padding: shot.padding,
				darkMode: true,
				background: true,
				scale: 2,
			});
			return yield* renderImage(request);
		}),
	);
	await writeFile(new URL(`../public/examples/${shot.file}`, import.meta.url), image.png);
	console.log(`${shot.file} ${image.width}x${image.height}`);
}

const directory = new URL("../public/examples/", import.meta.url);
const names = (await readdir(directory)).filter((name) => name.endsWith(".png")).sort();
const embedded = {};
for (const name of names) {
	embedded[name] = (await readFile(new URL(name, directory))).toString("base64");
}
await writeFile(new URL("../src/example-images.json", import.meta.url), JSON.stringify(embedded));
