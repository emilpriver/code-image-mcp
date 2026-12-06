import { createMcpHandler } from "agents/mcp/server";
import { Effect, Result } from "effect";

import {
	AGENT_LINK_HEADER,
	CONTENT_SIGNAL,
	agentMarkdownHome,
	apiCatalog,
	mcpServerCard,
	openApiSpec,
	prefersMarkdown,
	robotsTxt,
	sitemapXml,
} from "./agent.ts";
import {
	DESIGN_IDS,
	FONT_IDS,
	LANGUAGE_IDS,
	LANGUAGE_META,
	SCENES,
	THEMES,
	settings,
	type FontId,
} from "./catalog.ts";
import { FONT_SPECS, loadFontBuffer } from "./font.ts";
import { homepage } from "./home.ts";
import { llmsTxt } from "./llms.ts";
import { generatePng, generateSvg } from "./render.ts";
import { createServer } from "./server.ts";

const handler = createMcpHandler(createServer);

const corsHeaders = {
	"access-control-allow-origin": "*",
	"access-control-allow-methods": "GET, POST, OPTIONS",
	"access-control-allow-headers": "content-type",
	"access-control-expose-headers":
		"x-image-width, x-image-height, content-disposition, retry-after",
};

const RATE_LIMIT_PERIOD_SECONDS = 60;

const clientIp = (request: Request) => request.headers.get("cf-connecting-ip")?.trim() || "local";

const enforceRateLimit = async (
	limiter: RateLimit,
	request: Request,
	scope: "svg" | "png" | "mcp",
): Promise<Response | null> => {
	const { success } = await limiter.limit({ key: `${scope}:${clientIp(request)}` });
	if (success) return null;
	return Response.json(
		{ error: "Rate limit exceeded. Please slow down and try again." },
		{
			status: 429,
			headers: {
				"retry-after": String(RATE_LIMIT_PERIOD_SECONDS),
				...corsHeaders,
			},
		},
	);
};

const htmlHeaders = {
	"content-type": "text/html; charset=utf-8",
	"cache-control": "public, max-age=60",
	vary: "Accept",
	link: AGENT_LINK_HEADER,
	"content-signal": CONTENT_SIGNAL,
};

const markdownResponse = (headOnly = false) => {
	const { markdown, tokens } = agentMarkdownHome();
	return new Response(headOnly ? null : markdown, {
		status: 200,
		headers: {
			"content-type": "text/markdown; charset=utf-8",
			"cache-control": "public, max-age=300",
			vary: "Accept",
			link: AGENT_LINK_HEADER,
			"content-signal": CONTENT_SIGNAL,
			"x-markdown-tokens": String(tokens),
			...corsHeaders,
		},
	});
};

const llmsHeaders = {
	"content-type": "text/markdown; charset=utf-8",
	"cache-control": "public, max-age=300",
	"content-signal": CONTENT_SIGNAL,
	...corsHeaders,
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

const parseBool = (value: string | null): boolean | undefined => {
	if (value === null) return undefined;
	const lower = value.toLowerCase();
	if (lower === "true" || lower === "1") return true;
	if (lower === "false" || lower === "0") return false;
	return undefined;
};

const parseIntParam = (value: string | null): number | undefined => {
	if (value === null || value.trim() === "") return undefined;
	const n = Number(value);
	return Number.isInteger(n) ? n : Number.NaN;
};

const parseLineSpec = (raw: string | null): number[] | undefined => {
	if (!raw) return undefined;
	const out: number[] = [];
	for (const part of raw.split(",")) {
		const s = part.trim();
		if (!s) continue;
		const range = s.match(/^(\d+)\s*-\s*(\d+)$/);
		if (range) {
			const a = Number(range[1]);
			const b = Number(range[2]);
			for (let n = Math.min(a, b); n <= Math.max(a, b) && out.length < 80; n++) out.push(n);
		} else if (/^\d+$/.test(s)) {
			out.push(Number(s));
		}
	}
	return out.length > 0 ? [...new Set(out.filter((n) => n > 0))] : undefined;
};

const inputFromQuery = (params: URLSearchParams): Record<string, unknown> => {
	const input: Record<string, unknown> = {
		code: params.get("code") ?? "",
	};
	for (const key of ["scene", "theme", "font", "language", "design", "title"] as const) {
		const value = params.get(key);
		if (value !== null && value.length > 0) input[key] = value;
	}
	for (const key of ["fontSize", "padding", "scale"] as const) {
		const value = parseIntParam(params.get(key));
		if (value !== undefined) input[key] = value;
	}
	for (const key of ["darkMode", "background", "lineNumbers"] as const) {
		const value = parseBool(params.get(key));
		if (value !== undefined) input[key] = value;
	}
	const lines = parseLineSpec(params.get("highlightedLines"));
	if (lines) input.highlightedLines = lines;
	return input;
};

const renderResponse = async (
	input: unknown,
	format: "png" | "svg",
	download: boolean,
	cacheControl: string,
) => {
	if (format === "svg") {
		const result = await Effect.runPromise(Effect.result(generateSvg(input)));
		if (Result.isFailure(result)) {
			return Response.json({ error: result.failure.reason }, { status: 400, headers: corsHeaders });
		}
		const { request: decoded, rendered } = result.success;
		const headers = new Headers({
			"content-type": "image/svg+xml; charset=utf-8",
			"cache-control": cacheControl,
			"x-image-width": String(rendered.scaledWidth),
			"x-image-height": String(rendered.scaledHeight),
			...corsHeaders,
		});
		if (download) {
			const fallback = decoded.scene ? `code-${decoded.scene.id}` : `code-${decoded.theme.id}`;
			headers.set(
				"content-disposition",
				`attachment; filename="${safeFilename(decoded.title, fallback, "svg")}"`,
			);
		}
		return new Response(rendered.svg, { status: 200, headers });
	}
	const result = await Effect.runPromise(Effect.result(generatePng(input)));
	if (Result.isFailure(result)) {
		const status = result.failure._tag === "InvalidImageRequest" ? 400 : 500;
		return Response.json({ error: result.failure.reason }, { status, headers: corsHeaders });
	}
	const { request: decoded, image } = result.success;
	const headers = new Headers({
		"content-type": "image/png",
		"cache-control": cacheControl,
		"x-image-width": String(image.width),
		"x-image-height": String(image.height),
		...corsHeaders,
	});
	if (download) {
		const fallback = decoded.scene ? `code-${decoded.scene.id}` : `code-${decoded.theme.id}`;
		headers.set(
			"content-disposition",
			`attachment; filename="${safeFilename(decoded.title, fallback, "png")}"`,
		);
	}
	return new Response(new Uint8Array(image.png), { status: 200, headers });
};

const handlePostImage = async (request: Request, url: URL, env: Env) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return Response.json(
			{ error: "Expected a JSON request body." },
			{ status: 400, headers: corsHeaders },
		);
	}
	const bodyFormat =
		typeof body === "object" && body !== null && "format" in body
			? (body as { readonly format?: unknown }).format
			: undefined;
	const rawFormat = url.searchParams.get("format") ?? bodyFormat ?? "png";
	if (rawFormat !== "png" && rawFormat !== "svg") {
		return Response.json(
			{ error: 'format must be "png" or "svg".' },
			{ status: 400, headers: corsHeaders },
		);
	}
	const limited = await enforceRateLimit(
		rawFormat === "svg" ? env.PREVIEW_LIMITER : env.RENDER_LIMITER,
		request,
		rawFormat,
	);
	if (limited) return limited;
	return renderResponse(body, rawFormat, url.searchParams.get("download") === "1", "no-store");
};

const handleGetImage = async (request: Request, url: URL, env: Env) => {
	if (!url.searchParams.has("code")) {
		return Response.json(
			{ error: 'Missing required "code" query parameter.' },
			{ status: 400, headers: corsHeaders },
		);
	}
	const rawFormat = url.searchParams.get("format") ?? "png";
	if (rawFormat !== "png" && rawFormat !== "svg") {
		return Response.json(
			{ error: 'format must be "png" or "svg".' },
			{ status: 400, headers: corsHeaders },
		);
	}
	const limited = await enforceRateLimit(
		rawFormat === "svg" ? env.PREVIEW_LIMITER : env.RENDER_LIMITER,
		request,
		rawFormat,
	);
	if (limited) return limited;
	return renderResponse(
		inputFromQuery(url.searchParams),
		rawFormat,
		url.searchParams.get("download") === "1",
		"public, max-age=300",
	);
};

const handleOptions = () =>
	Response.json(
		{
			scenes: SCENES,
			themes: THEMES,
			fonts: FONT_IDS.map((id) => ({ id, name: FONT_SPECS[id].name })),
			languages: LANGUAGE_IDS.map((id) => LANGUAGE_META[id]),
			designs: DESIGN_IDS,
			settings,
		},
		{
			headers: {
				"cache-control": "public, max-age=300",
				...corsHeaders,
			},
		},
	);

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
			return new Response(null, { status: 204, headers: corsHeaders });
		}
		if (
			(request.method === "GET" || request.method === "HEAD") &&
			(url.pathname === "/" || url.pathname === "/index.html")
		) {
			const headOnly = request.method === "HEAD";
			if (prefersMarkdown(request.headers.get("accept"))) {
				return markdownResponse(headOnly);
			}
			return new Response(headOnly ? null : homepage(), { headers: htmlHeaders });
		}
		if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/index.md") {
			return markdownResponse(request.method === "HEAD");
		}
		if (request.method === "GET" && url.pathname === "/llms.txt") {
			const text = llmsTxt();
			return new Response(text, {
				headers: {
					...llmsHeaders,
					"x-markdown-tokens": String(Math.max(1, Math.ceil(text.length / 4))),
				},
			});
		}
		if (request.method === "GET" && url.pathname === "/robots.txt") {
			return new Response(robotsTxt(), {
				headers: {
					"content-type": "text/plain; charset=utf-8",
					"cache-control": "public, max-age=3600",
				},
			});
		}
		if (request.method === "GET" && url.pathname === "/sitemap.xml") {
			return new Response(sitemapXml(), {
				headers: {
					"content-type": "application/xml; charset=utf-8",
					"cache-control": "public, max-age=3600",
				},
			});
		}
		if (request.method === "GET" && url.pathname === "/.well-known/api-catalog") {
			return new Response(JSON.stringify(apiCatalog(), null, 2), {
				headers: {
					"content-type": "application/linkset+json; charset=utf-8",
					"cache-control": "public, max-age=300",
					...corsHeaders,
				},
			});
		}
		if (request.method === "GET" && url.pathname === "/.well-known/mcp/server-card.json") {
			return Response.json(mcpServerCard(), {
				headers: { "cache-control": "public, max-age=300", ...corsHeaders },
			});
		}
		if (request.method === "GET" && url.pathname === "/openapi.json") {
			return Response.json(openApiSpec(), {
				headers: { "cache-control": "public, max-age=300", ...corsHeaders },
			});
		}
		if (request.method === "GET" && url.pathname === "/api/options") {
			return handleOptions();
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
		if (url.pathname === "/api/image" || url.pathname === "/api/render") {
			if (request.method === "POST") return handlePostImage(request, url, env);
			if (request.method === "GET") return handleGetImage(request, url, env);
		}
		if (request.method === "GET" && url.pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}
		const limited = await enforceRateLimit(env.RENDER_LIMITER, request, "mcp");
		if (limited) return limited;
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler<Env>;
