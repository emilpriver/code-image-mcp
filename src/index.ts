import { createMcpHandler } from "agents/mcp/server";

import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);

export default {
	fetch(request, env, ctx) {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
