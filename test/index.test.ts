import { SELF } from "cloudflare:test";
import { expect, it } from "vite-plus/test";

import { FONT_IDS, LANGUAGE_IDS, SCENE_IDS, THEME_IDS } from "../src/catalog.ts";

const endpoint = "https://example.com/mcp";

const headers = {
	"content-type": "application/json",
	accept: "application/json, text/event-stream",
};

type ToolContent = {
	readonly type: string;
	readonly data?: string;
	readonly mimeType?: string;
	readonly text?: string;
};

type RpcBody = {
	readonly result?: {
		readonly tools?: readonly { readonly name: string }[];
		readonly content?: readonly ToolContent[];
		readonly isError?: boolean;
	};
	readonly error?: { readonly message: string };
};

const rpc = async (method: string, params: unknown) => {
	const response = await SELF.fetch(endpoint, {
		method: "POST",
		headers,
		body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
	});
	const text = await response.text();
	const dataLine = text
		.split("\n")
		.filter((line) => line.startsWith("data:"))
		.at(-1);
	const payload = dataLine === undefined ? text : dataLine.slice("data:".length).trim();
	return { status: response.status, body: JSON.parse(payload) as RpcBody };
};

it("serves a homepage that explains the endpoint", async () => {
	const response = await SELF.fetch("https://example.com/");
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toContain("text/html");
	const html = await response.text();
	expect(html).toContain("https://code-image.priver.dev/mcp");
	expect(html).toContain('id="styleSelect"');
	expect(html).toContain('id="fontSelect"');
	expect(html).toContain('id="fontSizeSelect"');
	expect(html).toContain('id="directCode"');
	expect(html).toContain('id="previewGhost"');
	expect(html).toContain('id="paddingGroup"');
	expect(html).toContain('id="downloadBtn"');
	expect(html).toContain("/api/image");
	expect(html).toContain("/llms.txt");
	expect(html).toContain("/api/options");
	expect(html).toContain("list_scenes");
	expect(html).toContain("list_themes");
	expect(html).toContain("generate_image");
	expect(html).toContain("/examples/editor.png");
	expect(html).toContain("/examples/ghostty.png");
	expect(html).toContain("/examples/kitty.png");
	expect(html).toContain("/examples/wezterm.png");
	expect(html).toContain("/examples/alacritty.png");
	expect(html).toContain("/examples/rust.png");
	for (const id of FONT_IDS) expect(html).toContain(`value="${id}"`);
	for (const id of LANGUAGE_IDS) expect(html).toContain(`value="${id}"`);
	for (const id of SCENE_IDS) expect(html).toContain(`/examples/scene-${id}.png`);
	for (const id of THEME_IDS) expect(html).toContain(`/examples/${id}.png`);
});

it("lists all 20 scenes", async () => {
	const { status, body } = await rpc("tools/call", { name: "list_scenes", arguments: {} });
	expect(status).toBe(200);
	expect(body.result?.isError).not.toBe(true);
	const raw = body.result?.content?.[0]?.text ?? "[]";
	const scenes = JSON.parse(raw) as readonly { readonly id: string }[];
	expect(scenes.map((scene) => scene.id)).toEqual([...SCENE_IDS]);
});

it("lists the image tools", async () => {
	const { status, body } = await rpc("tools/list", {});
	expect(status).toBe(200);
	const names = body.result?.tools?.map((tool) => tool.name) ?? [];
	expect(names).toContain("list_scenes");
	expect(names).toContain("list_themes");
	expect(names).toContain("list_settings");
	expect(names).toContain("generate_image");
});

it("renders a png", async () => {
	const { status, body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: {
			code: "const answer = 42\n",
			theme: "i2c",
			title: "answer",
		},
	});
	expect(status).toBe(200);
	expect(body.result?.isError).not.toBe(true);
	const image = body.result?.content?.find((block) => block.type === "image");
	expect(image?.mimeType).toBe("image/png");
	const bytes = Uint8Array.from(atob(image?.data ?? ""), (char) => char.charCodeAt(0));
	expect(bytes[0]).toBe(0x89);
	expect(bytes[1]).toBe(0x50);
	expect(bytes[2]).toBe(0x4e);
	expect(bytes[3]).toBe(0x47);
});

it("renders a scene png", async () => {
	const { status, body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: {
			code: "const ok = true\nreturn ok\n",
			scene: "pcb",
			font: "geist",
			lineNumbers: true,
			highlightedLines: [2],
		},
	});
	expect(status).toBe(200);
	expect(body.result?.isError).not.toBe(true);
	const image = body.result?.content?.find((block) => block.type === "image");
	expect(image?.mimeType).toBe("image/png");
	const bytes = Uint8Array.from(atob(image?.data ?? ""), (char) => char.charCodeAt(0));
	expect(bytes[0]).toBe(0x89);
	expect(bytes[1]).toBe(0x50);
	expect(bytes[2]).toBe(0x4e);
	expect(bytes[3]).toBe(0x47);
});

it("renders a png via POST /api/render with download headers and custom font", async () => {
	const response = await SELF.fetch("https://example.com/api/render?download=1", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			code: "const ok = true\n",
			scene: "crt",
			font: "vt323",
			title: "demo.ts",
			scale: 1,
		}),
	});
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toBe("image/png");
	expect(response.headers.get("content-disposition")).toBe('attachment; filename="demo.png"');
	expect(Number(response.headers.get("x-image-width"))).toBeGreaterThan(0);
	const bytes = new Uint8Array(await response.arrayBuffer());
	expect(bytes[0]).toBe(0x89);
	expect(bytes[1]).toBe(0x50);
	expect(bytes[2]).toBe(0x4e);
	expect(bytes[3]).toBe(0x47);
});

it("renders an svg via POST /api/render?format=svg and serves bundled fonts", async () => {
	const response = await SELF.fetch("https://example.com/api/render?format=svg", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			code: "const live = true\n",
			scene: "aurora",
			font: "geist",
			scale: 2,
		}),
	});
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toContain("image/svg+xml");
	const svg = await response.text();
	expect(svg).toContain("<svg");
	expect(svg).toContain("data-code-box=");
	expect(svg).toContain("Geist Mono");
	expect(svg).toContain("live");

	const fontRes = await SELF.fetch("https://example.com/fonts/geist.ttf");
	expect(fontRes.status).toBe(200);
	expect(fontRes.headers.get("content-type")).toBe("font/ttf");
	expect((await fontRes.arrayBuffer()).byteLength).toBeGreaterThan(10_000);
});

it("scales output dimensions with fontSize and rejects out-of-range fontSize", async () => {
	const small = await SELF.fetch("https://example.com/api/render?format=svg", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ code: "const hello = 'world'\n", scene: "pcb", fontSize: 12 }),
	});
	const large = await SELF.fetch("https://example.com/api/render?format=svg", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ code: "const hello = 'world'\n", scene: "pcb", fontSize: 24 }),
	});
	expect(small.status).toBe(200);
	expect(large.status).toBe(200);
	expect(Number(large.headers.get("x-image-width"))).toBeGreaterThan(
		Number(small.headers.get("x-image-width")),
	);
	expect(Number(large.headers.get("x-image-height"))).toBeGreaterThan(
		Number(small.headers.get("x-image-height")),
	);
	expect(await large.text()).toContain('font-size="24"');

	const bad = await SELF.fetch("https://example.com/api/render", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ code: "const x = 1", fontSize: 64 }),
	});
	expect(bad.status).toBe(400);
});

it("highlights new ray.so languages via POST /api/render?format=svg", async () => {
	for (const [language, code] of [
		["zig", 'const std = @import("std");\npub fn main() void {}\n'],
		["elixir", "defmodule App do\n  def run, do: :ok\nend\n"],
		["diff", "@@ -1,2 +1,2 @@\n-old\n+new\n"],
		["yaml", "name: code-image\nscale: 2\n"],
		["dockerfile", "FROM node:24-alpine\nRUN npm ci\n"],
		["swift", "struct User { let name: String }\n"],
	] as const) {
		const res = await SELF.fetch("https://example.com/api/render?format=svg", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ code, language, scene: "blueprint" }),
		});
		expect(res.status).toBe(200);
		expect(await res.text()).toContain("<svg");
	}
});

it("serves /llms.txt with API, MCP, scenes, fonts, and languages docs", async () => {
	const res = await SELF.fetch("https://example.com/llms.txt");
	expect(res.status).toBe(200);
	expect(res.headers.get("content-type")).toContain("text/markdown");
	expect(res.headers.get("access-control-allow-origin")).toBe("*");
	expect(Number(res.headers.get("x-markdown-tokens"))).toBeGreaterThan(100);
	const text = await res.text();
	expect(text).toContain("https://code-image.priver.dev/api/image");
	expect(text).toContain("https://code-image.priver.dev/mcp");
	expect(text).toContain("POST /api/image");
	expect(text).toContain("GET /api/image");
	expect(text).toContain("`pcb`");
	expect(text).toContain("`geist`");
	expect(text).toContain("zig (Zig)");
});

it("negotiates Markdown for agents on / and serves well-known discovery files", async () => {
	const md = await SELF.fetch("https://example.com/", {
		headers: { accept: "text/markdown, text/html;q=0.8" },
	});
	expect(md.status).toBe(200);
	expect(md.headers.get("content-type")).toContain("text/markdown");
	expect(md.headers.get("vary")).toContain("Accept");
	expect(md.headers.get("link")).toContain("/.well-known/api-catalog");
	expect(md.headers.get("content-signal")).toContain("ai-input=yes");
	expect(Number(md.headers.get("x-markdown-tokens"))).toBeGreaterThan(100);
	const mdText = await md.text();
	expect(mdText.startsWith("---\n")).toBe(true);
	expect(mdText).toContain("# code-image");

	const browser = await SELF.fetch("https://example.com/", {
		headers: { accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
	});
	expect(browser.status).toBe(200);
	expect(browser.headers.get("content-type")).toContain("text/html");
	expect(browser.headers.get("vary")).toContain("Accept");
	expect(browser.headers.get("link")).toContain("/llms.txt");

	const indexMd = await SELF.fetch("https://example.com/index.md");
	expect(indexMd.status).toBe(200);
	expect(indexMd.headers.get("content-type")).toContain("text/markdown");

	const robots = await SELF.fetch("https://example.com/robots.txt");
	expect(robots.status).toBe(200);
	expect(await robots.text()).toContain("Content-Signal:");

	const sitemap = await SELF.fetch("https://example.com/sitemap.xml");
	expect(sitemap.status).toBe(200);
	expect(await sitemap.text()).toContain("<urlset");

	const catalog = await SELF.fetch("https://example.com/.well-known/api-catalog");
	expect(catalog.status).toBe(200);
	expect(catalog.headers.get("content-type")).toContain("application/linkset+json");
	const catalogJson = (await catalog.json()) as { readonly linkset: readonly unknown[] };
	expect(catalogJson.linkset.length).toBe(2);

	const card = await SELF.fetch("https://example.com/.well-known/mcp/server-card.json");
	expect(card.status).toBe(200);
	const cardJson = (await card.json()) as {
		readonly transport: { readonly type: string };
		readonly tools: readonly unknown[];
	};
	expect(cardJson.transport.type).toBe("streamable-http");
	expect(cardJson.tools.length).toBe(4);

	const openapi = await SELF.fetch("https://example.com/openapi.json");
	expect(openapi.status).toBe(200);
	const spec = (await openapi.json()) as { readonly openapi: string };
	expect(spec.openapi).toBe("3.1.0");
});

it("serves public POST and GET /api/image, /api/options, and CORS preflight", async () => {
	const preflight = await SELF.fetch("https://example.com/api/image", { method: "OPTIONS" });
	expect(preflight.status).toBe(204);
	expect(preflight.headers.get("access-control-allow-origin")).toBe("*");

	const postPng = await SELF.fetch("https://example.com/api/image", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			code: "export const ok = true\n",
			scene: "aurora",
			font: "geist",
			fontSize: 18,
			scale: 1,
		}),
	});
	expect(postPng.status).toBe(200);
	expect(postPng.headers.get("content-type")).toBe("image/png");
	expect(postPng.headers.get("access-control-allow-origin")).toBe("*");
	const pngBytes = new Uint8Array(await postPng.arrayBuffer());
	expect(pngBytes[0]).toBe(0x89);
	expect(pngBytes[1]).toBe(0x50);

	const postSvgBody = await SELF.fetch("https://example.com/api/image", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ code: "const x = 1\n", scene: "pcb", format: "svg" }),
	});
	expect(postSvgBody.status).toBe(200);
	expect(postSvgBody.headers.get("content-type")).toContain("image/svg+xml");
	expect(await postSvgBody.text()).toContain("<svg");

	const getSvg = await SELF.fetch(
		"https://example.com/api/image?code=const+x+%3D+1&scene=blueprint&font=plex&fontSize=16&lineNumbers=true&highlightedLines=1&format=svg",
	);
	expect(getSvg.status).toBe(200);
	expect(getSvg.headers.get("content-type")).toContain("image/svg+xml");
	expect(await getSvg.text()).toContain("IBM Plex Mono");

	const missingCode = await SELF.fetch("https://example.com/api/image");
	expect(missingCode.status).toBe(400);

	const optionsRes = await SELF.fetch("https://example.com/api/options");
	expect(optionsRes.status).toBe(200);
	const options = (await optionsRes.json()) as {
		readonly scenes: readonly unknown[];
		readonly fonts: readonly unknown[];
		readonly languages: readonly unknown[];
	};
	expect(options.scenes.length).toBe(SCENE_IDS.length);
	expect(options.fonts.length).toBe(FONT_IDS.length);
	expect(options.languages.length).toBe(LANGUAGE_IDS.length);
});

it("returns 400 from POST /api/render on invalid input", async () => {
	const response = await SELF.fetch("https://example.com/api/render", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ code: "const x = 1", font: "comic-sans" }),
	});
	expect(response.status).toBe(400);
	const body = (await response.json()) as { readonly error?: string };
	expect(body.error).toBeTruthy();
});

it("rejects an unknown theme", async () => {
	const { body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: { code: "const answer = 42", theme: "vercel" },
	});
	const failed = body.error !== undefined || body.result?.isError === true;
	expect(failed).toBe(true);
});

it("rejects an unknown scene", async () => {
	const { body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: { code: "const answer = 42", scene: "mars" },
	});
	const failed = body.error !== undefined || body.result?.isError === true;
	expect(failed).toBe(true);
});

it("rate limits per CF-Connecting-IP with separate SVG preview and PNG/MCP buckets", async () => {
	const blockedIp = "203.0.113.42";
	const otherIp = "203.0.113.99";

	for (let i = 0; i < 30; i++) {
		const res = await SELF.fetch("https://example.com/api/image", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"cf-connecting-ip": blockedIp,
			},
			body: JSON.stringify({ code: "const x = 1", theme: "nonexistent" }),
		});
		expect(res.status).toBe(400);
	}

	const limited = await SELF.fetch("https://example.com/api/image", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			"cf-connecting-ip": blockedIp,
		},
		body: JSON.stringify({ code: "const x = 1" }),
	});
	expect(limited.status).toBe(429);
	expect(limited.headers.get("retry-after")).toBe("60");
	expect(limited.headers.get("access-control-allow-origin")).toBe("*");
	const errBody = (await limited.json()) as { readonly error?: string };
	expect(errBody.error).toContain("Rate limit exceeded");

	const otherUser = await SELF.fetch("https://example.com/api/image", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			"cf-connecting-ip": otherIp,
		},
		body: JSON.stringify({ code: "const x = 1", theme: "nonexistent" }),
	});
	expect(otherUser.status).toBe(400);

	const svgPreview = await SELF.fetch("https://example.com/api/image?format=svg", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			"cf-connecting-ip": blockedIp,
		},
		body: JSON.stringify({ code: "const ok = true", scene: "aurora" }),
	});
	expect(svgPreview.status).toBe(200);
	expect(svgPreview.headers.get("content-type")).toContain("image/svg+xml");
});
