# code-image-mcp

A Cloudflare Worker that serves an MCP endpoint for themed code images.

`list_scenes`, `list_themes`, and `list_settings` describe the options (20 procedural SVG scenes, 30 color themes, and 7 window designs). `generate_image` takes source code and returns a PNG.

```sh
npm install
npm test
npm run dev
```

The homepage is `http://localhost:5173/`. The MCP endpoint is `http://localhost:5173/mcp`. `npm run deploy` publishes both with the `cf` CLI. In production the homepage is `https://code-image.priver.dev/` and the MCP endpoint is `https://code-image.priver.dev/mcp`. It has no authentication.
