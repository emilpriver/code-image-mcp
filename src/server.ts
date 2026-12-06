import { McpServer } from "@modelcontextprotocol/server";
import { Effect, Result } from "effect";

import {
	asMcpSchema,
	GenerateImageInput,
	SCENES,
	settings,
	THEMES,
	type InvalidImageRequest,
	type RasterFailed,
} from "./catalog.ts";
import { generatePng } from "./render.ts";

const text = (value: unknown) => ({
	content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
});

const failure = (reason: string) => ({
	isError: true as const,
	content: [{ type: "text" as const, text: reason }],
});

const run = async <A>(program: Effect.Effect<A, InvalidImageRequest | RasterFailed>) => {
	const result = await Effect.runPromise(Effect.result(program));
	if (Result.isFailure(result)) return failure(result.failure.reason);
	return result.success;
};

export const createServer = () => {
	const server = new McpServer({
		name: "code-image-mcp",
		version: "0.1.0",
	});

	server.registerTool(
		"list_themes",
		{
			title: "List themes",
			description:
				"List the 30 color themes, including gradient backgrounds and light and dark syntax colors.",
		},
		async () => text(THEMES),
	);

	server.registerTool(
		"list_scenes",
		{
			title: "List scenes",
			description:
				"List the 20 procedural SVG scenes (aurora, pcb, blueprint, crt, riso, topo, film, bauhaus, outrun, iso, receipt, titanium, notebook, cosmos, hud, silk, carbon, system6, terrazzo, prism) with their default themes and descriptions.",
		},
		async () => text(SCENES),
	);

	server.registerTool(
		"list_settings",
		{
			title: "List settings",
			description:
				"List the languages, designs, scenes, fonts, padding, export scale, defaults, and size limits accepted by generate_image.",
		},
		async () => text(settings),
	);

	server.registerTool(
		"generate_image",
		{
			title: "Generate code image",
			description:
				"Render source code as a PNG. Optionally pass a procedural scene (aurora, pcb, blueprint, crt, riso, topo, film, bauhaus, outrun, iso, receipt, titanium, notebook, cosmos, hud, silk, carbon, system6, terrazzo, prism), a font (jetbrains, geist, plex, fira, source, space, martian, victor, sharetech, vt323), fontSize (10-32, default 16), or combine a color theme with a design (ghostty, kitty, wezterm, alacritty, editor, terminal, rust). Use list_scenes, list_themes, and list_settings for all values.",
			inputSchema: asMcpSchema(GenerateImageInput),
		},
		async (input) =>
			run(
				Effect.gen(function* () {
					const { image } = yield* generatePng(input);
					const label = image.scene
						? `scene:${image.scene} ${image.theme}`
						: `${image.design} ${image.theme}`;
					return {
						content: [
							{ type: "image" as const, data: image.base64, mimeType: "image/png" as const },
							{
								type: "text" as const,
								text: `${label} ${image.font} ${image.width}x${image.height} at ${image.scale}x`,
							},
						],
					};
				}),
			),
	);

	return server;
};
