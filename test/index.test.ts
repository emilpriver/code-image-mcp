import { SELF } from "cloudflare:test";
import { expect, it } from "vite-plus/test";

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

it("lists the image tools", async () => {
	const { status, body } = await rpc("tools/list", {});
	expect(status).toBe(200);
	const names = body.result?.tools?.map((tool) => tool.name) ?? [];
	expect(names).toContain("list_themes");
	expect(names).toContain("list_settings");
	expect(names).toContain("generate_image");
});

it("renders a png", async () => {
	const { status, body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: {
			code: "const answer = 42\n",
			theme: "midnight",
			title: "answer",
		},
	});
	expect(status).toBe(200);
	expect(body.result?.isError).not.toBe(true);
	const image = body.result?.content?.find((block) => block.type === "image");
	expect(image?.mimeType).toBe("image/png");
	const bytes = Uint8Array.from(atob(image?.data ?? ""), (char) => char.charCodeAt(0));
	expect(bytes.slice(0, 4)).toEqual([0x89, 0x50, 0x4e, 0x47]);
});

it("rejects an unknown theme", async () => {
	const { body } = await rpc("tools/call", {
		name: "generate_image",
		arguments: { code: "const answer = 42", theme: "vercel" },
	});
	const failed = body.error !== undefined || body.result?.isError === true;
	expect(failed).toBe(true);
});
