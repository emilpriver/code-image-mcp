# code-image-mcp

A Cloudflare Worker that serves an MCP endpoint for themed code images.

`list_scenes`, `list_themes`, and `list_settings` describe the options (20 procedural SVG scenes, 30 color themes, and 7 window designs). `generate_image` takes source code and returns a PNG.

```sh
npm install
npm test
npm run dev
```

The homepage is `http://localhost:5173/`. The public image API is `POST` / `GET /api/image` (with `GET /api/options` and `GET /llms.txt`), and the MCP endpoint is `/mcp`. `npm run deploy` publishes with the `cf` CLI. In production:

- Studio: `https://code-image.priver.dev/`
- Public API: `https://code-image.priver.dev/api/image`
- Options JSON: `https://code-image.priver.dev/api/options`
- LLM docs: `https://code-image.priver.dev/llms.txt`
- MCP endpoint: `https://code-image.priver.dev/mcp`

No authentication is required.
