import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "code-image-mcp",
		compatibilityDate: "2026-11-16",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint,
	},
});
