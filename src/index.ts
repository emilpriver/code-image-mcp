import { createMcpHandler } from "agents/mcp/server";
import { Effect, Result } from "effect";

import { FONT_IDS, type FontId } from "./catalog.ts";
import { loadFontBuffer } from "./font.ts";
import { homepage } from "./home.ts";
import { generatePng, generateSvg } from "./render.ts";
import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);

const htmlHeaders = {
	"content-type": "text/html; charset=utf-8",
	"cache-control": "public, max-age=60",
};

const fontHeaders = {
	"content-type": "font/ttf",
	"cache-control": "public, max-age=31536000, immutable",
};

const fontIdSet = new Set<string>(FONT_IDS);

const safeFilename = (title: string, fallback: string, ext: string) => {
	const cleaned = title
		.trim()
		.replace(/\.[^.]+$/, "")
		.replace(/[^a-zA-Z0-9_-]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 48);
	return `${cleaned || fallback}.${ext}`;
};

const handleRender = async (request: Request, url: URL) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "Expected a JSON request body." }, { status: 400 });
	}
	const format = url.searchParams.get("format") === "svg" ? "svg" : "png";
	if (format === "svg") {
		const result = await Effect.runPromise(Effect.result(generateSvg(body)));
		if (Result.isFailure(result)) {
			return Response.json({ error: result.failure.reason }, { status: 400 });
		}
		const { request: decoded, rendered } = result.success;
		const headers = new Headers({
			"content-type": "image/svg+xml; charset=utf-8",
			"cache-control": "no-store",
			"x-image-width": String(rendered.scaledWidth),
			"x-image-height": String(rendered.scaledHeight),
		});
		if (url.searchParams.get("download") === "1") {
			const fallback = decoded.scene ? `code-${decoded.scene.id}` : `code-${decoded.theme.id}`;
			headers.set(
				"content-disposition",
				`attachment; filename="${safeFilename(decoded.title, fallback, "svg")}"`,
			);
		}
		return new Response(rendered.svg, { status: 200, headers });
	}
	const result = await Effect.runPromise(Effect.result(generatePng(body)));
	if (Result.isFailure(result)) {
		const status = result.failure._tag === "InvalidImageRequest" ? 400 : 500;
		return Response.json({ error: result.failure.reason }, { status });
	}
	const { request: decoded, image } = result.success;
	const headers = new Headers({
		"content-type": "image/png",
		"cache-control": "no-store",
		"x-image-width": String(image.width),
		"x-image-height": String(image.height),
	});
	if (url.searchParams.get("download") === "1") {
		const fallback = decoded.scene ? `code-${decoded.scene.id}` : `code-${decoded.theme.id}`;
		headers.set(
			"content-disposition",
			`attachment; filename="${safeFilename(decoded.title, fallback, "png")}"`,
		);
	}
	return new Response(new Uint8Array(image.png), { status: 200, headers });
};

export default {
	fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
			return new Response(homepage(), { headers: htmlHeaders });
		}
		if (
			request.method === "GET" &&
			url.pathname.startsWith("/fonts/") &&
			url.pathname.endsWith(".ttf")
		) {
			const id = url.pathname.slice("/fonts/".length, -".ttf".length);
			if (fontIdSet.has(id)) {
				return new Response(new Uint8Array(loadFontBuffer(id as FontId)), {
					status: 200,
					headers: fontHeaders,
				});
			}
		}
		if (request.method === "POST" && url.pathname === "/api/render") {
			return handleRender(request, url);
		}
		if (request.method === "GET" && url.pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
