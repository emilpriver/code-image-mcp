import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	accountId: "e46cdae41316e2a716471e6c98dd8cc6",
	worker: {
		name: "code-image-mcp",
		compatibilityDate: "2026-11-16",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint,
		assets: {
			notFoundHandling: "none",
		},
		domains: ["code-image.priver.dev"],
	},
});
