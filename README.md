# code-image-mcp

A Cloudflare Worker that serves an MCP endpoint for themed code images.

`list_themes` and `list_settings` describe the options. `generate_image` takes source code and returns a PNG.

```sh
npm install
npm test
npm run dev
```

The local endpoint is `http://localhost:5173/mcp`. Deploy with `npm run deploy` when you want it on your Cloudflare account. The endpoint has no authentication.
