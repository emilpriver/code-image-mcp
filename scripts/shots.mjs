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
		title: "connect.ts",
		padding: 64,
		code: `const endpoint = "https://code-image.priver.dev/mcp"

export function connect(agent: Agent) {
  return agent.use("code-image", endpoint)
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
		code: `curl https://code-image.priver.dev/mcp \\
  -H "accept: application/json, text/event-stream"
`,
	},
	{
		file: "rust.png",
		theme: "vcc",
		design: "rust",
		language: "rust",
		title: "main.rs",
		padding: 64,
		code: `pub struct Image {
    theme: &'static str,
    design: Design,
}

fn main() {
    let card = Image { theme: "vcc", design: Design::Rust };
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
