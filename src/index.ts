import { createMcpHandler } from "agents/mcp/server";

import { homepage } from "./home.ts";
import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);

const htmlHeaders = {
	"content-type": "text/html; charset=utf-8",
	"cache-control": "public, max-age=300",
};

export default {
	fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
			return new Response(homepage(), { headers: htmlHeaders });
		}
		if (request.method === "GET" && url.pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
