import { createMcpHandler } from "agents/mcp/server";

import exampleImages from "./example-images.json" with { type: "json" };
import { homepage } from "./home.ts";
import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);
const images: Record<string, string> = exampleImages;

const htmlHeaders = {
	"content-type": "text/html; charset=utf-8",
	"cache-control": "public, max-age=300",
};

const pngHeaders = {
	"content-type": "image/png",
	"cache-control": "public, max-age=86400",
};

const png = (name: string) => {
	const encoded = images[name];
	if (encoded === undefined) return undefined;
	const binary = atob(encoded);
	const bytes = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
	return new Response(bytes, { headers: pngHeaders });
};

export default {
	fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
			return new Response(homepage(), { headers: htmlHeaders });
		}
		if (request.method === "GET" && url.pathname.startsWith("/examples/")) {
			const image = png(url.pathname.slice("/examples/".length));
			if (image) return image;
		}
		if (request.method === "GET" && url.pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
