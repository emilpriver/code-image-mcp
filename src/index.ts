import { createMcpHandler } from "agents/mcp/server";
import { Effect, Result } from "effect";

import { homepage } from "./home.ts";
import { generatePng } from "./render.ts";
import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);

const htmlHeaders = {
	"content-type": "text/html; charset=utf-8",
	"cache-control": "public, max-age=300",
};

const safeFilename = (title: string, fallback: string) => {
	const cleaned = title
		.trim()
		.replace(/\.[^.]+$/, "")
		.replace(/[^a-zA-Z0-9_-]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 48);
	return `${cleaned || fallback}.png`;
};

const handleRender = async (request: Request, url: URL) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "Expected a JSON request body." }, { status: 400 });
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
			`attachment; filename="${safeFilename(decoded.title, fallback)}"`,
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
		if (request.method === "POST" && url.pathname === "/api/render") {
			return handleRender(request, url);
		}
		if (request.method === "GET" && url.pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
