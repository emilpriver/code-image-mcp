import {
	DESIGN_IDS,
	FONT_IDS,
	LANGUAGE_IDS,
	PADDING_OPTIONS,
	SCALE_OPTIONS,
	SCENE_IDS,
	THEME_IDS,
	settings,
} from "./catalog.ts";
import { llmsTxt } from "./llms.ts";

export const ORIGIN = "https://code-image.priver.dev";

export const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

export const AGENT_LINK_HEADER = [
	`</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
	`</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"`,
	`</openapi.json>; rel="service-desc"; type="application/openapi+json"`,
	`</llms.txt>; rel="alternate"; type="text/markdown"`,
].join(", ");

/**
 * Parse HTTP Accept header quality factors to decide whether the client
 * prefers Markdown over HTML (e.g. `Accept: text/markdown` or
 * `Accept: text/markdown, text/html;q=0.8`). Standard browsers send
 * `text/html` (higher q than wildcard) and keep receiving the HTML studio.
 */
export const prefersMarkdown = (acceptHeader: string | null): boolean => {
	if (!acceptHeader) return false;
	let mdQ = -1;
	let htmlQ = -1;
	for (const rawPart of acceptHeader.split(",")) {
		const part = rawPart.trim();
		if (!part) continue;
		const [typeRaw, ...params] = part.split(";");
		const type = (typeRaw ?? "").trim().toLowerCase();
		let q = 1;
		for (const p of params) {
			const [k, v] = p.trim().split("=");
			if (k?.toLowerCase() === "q" && v !== undefined) {
				const parsed = Number(v);
				if (!Number.isNaN(parsed)) q = parsed;
			}
		}
		if (type === "text/markdown" || type === "text/x-markdown") {
			mdQ = Math.max(mdQ, q);
		} else if (type === "text/html" || type === "application/xhtml+xml") {
			htmlQ = Math.max(htmlQ, q);
		}
	}
	return mdQ > 0 && mdQ >= htmlQ;
};

export const estimateMarkdownTokens = (markdown: string): number =>
	Math.max(1, Math.ceil(markdown.length / 4));

export const agentMarkdownHome = (): { readonly markdown: string; readonly tokens: number } => {
	const body = llmsTxt();
	const frontmatter = [
		"---",
		'title: "code-image — Code to PNG/SVG Studio, REST API & MCP"',
		`url: "${ORIGIN}/"`,
		`mcp: "${ORIGIN}/mcp"`,
		`api: "${ORIGIN}/api/image"`,
		`options: "${ORIGIN}/api/options"`,
		`openapi: "${ORIGIN}/openapi.json"`,
		`llms: "${ORIGIN}/llms.txt"`,
		"auth: none",
		"---",
		"",
	].join("\n");
	const markdown = frontmatter + body;
	return { markdown, tokens: estimateMarkdownTokens(markdown) };
};

export const robotsTxt = (): string =>
	[
		"# code-image — Agent-first code-to-image studio, REST API, and MCP",
		"User-agent: *",
		`Content-Signal: ${CONTENT_SIGNAL}`,
		"Allow: /",
		"",
		`Sitemap: ${ORIGIN}/sitemap.xml`,
		`# LLM documentation: ${ORIGIN}/llms.txt`,
		"",
	].join("\n");

export const sitemapXml = (): string => {
	const urls = [
		`${ORIGIN}/`,
		`${ORIGIN}/llms.txt`,
		`${ORIGIN}/openapi.json`,
		`${ORIGIN}/api/options`,
		`${ORIGIN}/.well-known/api-catalog`,
		`${ORIGIN}/.well-known/mcp/server-card.json`,
	];
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map((loc) => `  <url><loc>${loc}</loc></url>`),
		"</urlset>",
		"",
	].join("\n");
};

export const apiCatalog = () => ({
	linkset: [
		{
			anchor: `${ORIGIN}/api/image`,
			"service-desc": [{ href: `${ORIGIN}/openapi.json`, type: "application/openapi+json" }],
			"service-doc": [{ href: `${ORIGIN}/llms.txt`, type: "text/markdown" }],
			status: [{ href: `${ORIGIN}/api/options`, type: "application/json" }],
		},
		{
			anchor: `${ORIGIN}/mcp`,
			"service-desc": [
				{ href: `${ORIGIN}/.well-known/mcp/server-card.json`, type: "application/json" },
			],
			"service-doc": [{ href: `${ORIGIN}/llms.txt`, type: "text/markdown" }],
		},
	],
});

export const mcpServerCard = () => ({
	$schema: "https://static.modelcontextprotocol.io/schemas/server-card/v1.json",
	serverInfo: {
		name: "code-image-mcp",
		version: "0.1.0",
		title: "code-image",
		description:
			"Render source code into styled PNG images with 20 procedural SVG scenes, 30 themes, 10 fonts, and 61 languages.",
		websiteUrl: `${ORIGIN}/`,
	},
	transport: {
		type: "streamable-http",
		endpoint: `${ORIGIN}/mcp`,
	},
	authentication: {
		required: false,
	},
	capabilities: {
		tools: { listChanged: false },
	},
	tools: [
		{ name: "list_scenes", description: "List all 20 procedural SVG scenes." },
		{ name: "list_themes", description: "List all 30 color themes and syntax palettes." },
		{
			name: "list_settings",
			description:
				"List languages, designs, scenes, fonts, font sizes, padding, scale, and limits.",
		},
		{
			name: "generate_image",
			description: "Render source code to an image/png content block.",
		},
	],
});

export const openApiSpec = () => ({
	openapi: "3.1.0",
	info: {
		title: "code-image API",
		version: "0.1.0",
		description: "Public no-auth HTTP API for rendering source code into styled PNG or SVG images.",
	},
	servers: [{ url: ORIGIN }],
	paths: {
		"/api/image": {
			post: {
				operationId: "renderCodeImagePost",
				summary: "Render source code into a PNG or SVG image",
				parameters: [
					{
						name: "format",
						in: "query",
						schema: { type: "string", enum: ["png", "svg"], default: "png" },
					},
					{
						name: "download",
						in: "query",
						schema: { type: "string", enum: ["1"] },
					},
				],
				requestBody: {
					required: true,
					content: {
						"application/json": {
							schema: { $ref: "#/components/schemas/ImageRequest" },
						},
					},
				},
				responses: {
					"200": {
						description: "Rendered code image",
						content: {
							"image/png": { schema: { type: "string", format: "binary" } },
							"image/svg+xml": { schema: { type: "string" } },
						},
					},
					"400": {
						description: "Invalid parameters",
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: { error: { type: "string" } },
									required: ["error"],
								},
							},
						},
					},
				},
			},
			get: {
				operationId: "renderCodeImageGet",
				summary: "Render source code into a PNG or SVG via query parameters",
				parameters: [
					{ name: "code", in: "query", required: true, schema: { type: "string" } },
					{ name: "scene", in: "query", schema: { type: "string", enum: [...SCENE_IDS] } },
					{ name: "theme", in: "query", schema: { type: "string", enum: [...THEME_IDS] } },
					{ name: "font", in: "query", schema: { type: "string", enum: [...FONT_IDS] } },
					{
						name: "fontSize",
						in: "query",
						schema: {
							type: "integer",
							minimum: settings.limits.minFontSize,
							maximum: settings.limits.maxFontSize,
							default: settings.defaults.fontSize,
						},
					},
					{ name: "language", in: "query", schema: { type: "string", enum: [...LANGUAGE_IDS] } },
					{ name: "design", in: "query", schema: { type: "string", enum: [...DESIGN_IDS] } },
					{ name: "darkMode", in: "query", schema: { type: "boolean" } },
					{ name: "background", in: "query", schema: { type: "boolean" } },
					{ name: "padding", in: "query", schema: { type: "integer", enum: [...PADDING_OPTIONS] } },
					{ name: "lineNumbers", in: "query", schema: { type: "boolean" } },
					{ name: "title", in: "query", schema: { type: "string" } },
					{ name: "scale", in: "query", schema: { type: "integer", enum: [...SCALE_OPTIONS] } },
					{
						name: "highlightedLines",
						in: "query",
						description: "Comma-separated line numbers or ranges (e.g. 3,4 or 2-5).",
						schema: { type: "string" },
					},
					{
						name: "format",
						in: "query",
						schema: { type: "string", enum: ["png", "svg"], default: "png" },
					},
					{ name: "download", in: "query", schema: { type: "string", enum: ["1"] } },
				],
				responses: {
					"200": {
						description: "Rendered code image",
						content: {
							"image/png": { schema: { type: "string", format: "binary" } },
							"image/svg+xml": { schema: { type: "string" } },
						},
					},
					"400": { description: "Invalid parameters" },
				},
			},
		},
		"/api/options": {
			get: {
				operationId: "listOptions",
				summary: "List all supported scenes, themes, fonts, languages, designs, and limits",
				responses: {
					"200": {
						description: "JSON options catalog",
						content: { "application/json": { schema: { type: "object" } } },
					},
				},
			},
		},
	},
	components: {
		schemas: {
			ImageRequest: {
				type: "object",
				required: ["code"],
				properties: {
					code: { type: "string", maxLength: settings.limits.maxCharacters },
					scene: { type: "string", enum: [...SCENE_IDS] },
					theme: { type: "string", enum: [...THEME_IDS], default: settings.defaults.theme },
					font: { type: "string", enum: [...FONT_IDS], default: settings.defaults.font },
					fontSize: {
						type: "integer",
						minimum: settings.limits.minFontSize,
						maximum: settings.limits.maxFontSize,
						default: settings.defaults.fontSize,
					},
					language: {
						type: "string",
						enum: [...LANGUAGE_IDS],
						default: settings.defaults.language,
					},
					design: { type: "string", enum: [...DESIGN_IDS], default: settings.defaults.design },
					darkMode: { type: "boolean", default: settings.defaults.darkMode },
					background: { type: "boolean", default: settings.defaults.background },
					padding: {
						type: "integer",
						enum: [...PADDING_OPTIONS],
						default: settings.defaults.padding,
					},
					lineNumbers: { type: "boolean", default: settings.defaults.lineNumbers },
					title: { type: "string", maxLength: 80 },
					scale: {
						type: "integer",
						enum: [...SCALE_OPTIONS],
						default: settings.defaults.scale,
					},
					highlightedLines: { type: "array", items: { type: "integer", minimum: 1 } },
					format: { type: "string", enum: ["png", "svg"], default: "png" },
				},
			},
		},
	},
});
