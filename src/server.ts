import { McpServer } from "@modelcontextprotocol/server";
import { Effect, Result } from "effect";

import {
	asMcpSchema,
	decodeImageRequest,
	GenerateImageInput,
	settings,
	THEMES,
	type InvalidImageRequest,
	type RasterFailed,
} from "./catalog.ts";
import { renderImage } from "./render.ts";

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
				"List the code image themes, including gradient backgrounds and light and dark syntax colors.",
		},
		async () => text(THEMES),
	);

	server.registerTool(
		"list_settings",
		{
			title: "List settings",
			description:
				"List the languages, designs, padding, export scale, defaults, and size limits accepted by generate_image.",
		},
		async () => text(settings),
	);

	server.registerTool(
		"generate_image",
		{
			title: "Generate code image",
			description:
				"Render source code as a PNG. Choose a theme and a design: ghostty, kitty, wezterm, alacritty, editor, terminal, or rust. Ghostty is the default. Use list_themes and list_settings for the allowed values. The image comes back as an image content block.",
			inputSchema: asMcpSchema(GenerateImageInput),
		},
		async (input) =>
			run(
				Effect.gen(function* () {
					const request = yield* decodeImageRequest(input);
					const image = yield* renderImage(request);
					return {
						content: [
							{ type: "image" as const, data: image.base64, mimeType: "image/png" as const },
							{
								type: "text" as const,
								text: `${image.design} ${image.theme} ${image.width}x${image.height} at ${image.scale}x`,
							},
						],
					};
				}),
			),
	);

	return server;
};
