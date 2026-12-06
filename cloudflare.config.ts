import { bindings, defineConfig } from "cf/config";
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
		env: {
			PREVIEW_LIMITER: bindings.rateLimit({
				namespace: "1001",
				simple: { limit: 120, period: 60 },
			}),
			RENDER_LIMITER: bindings.rateLimit({
				namespace: "1002",
				simple: { limit: 30, period: 60 },
			}),
		},
	},
});
