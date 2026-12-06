import {
	DESIGN_IDS,
	FONT_IDS,
	FONT_SIZE_OPTIONS,
	LANGUAGE_IDS,
	LANGUAGE_META,
	SCENES,
	THEMES,
	settings,
} from "./catalog.ts";
import { FONT_SPECS } from "./font.ts";

const ORIGIN = "https://code-image.priver.dev";

export const llmsTxt = (): string => {
	const sceneLines = SCENES.map(
		(s) =>
			`- \`${s.id}\` (${s.name}, ${s.category}, default theme: \`${s.defaultTheme}\`, ${s.defaultDarkMode ? "dark" : "light"}): ${s.description}`,
	).join("\n");

	const fontLines = FONT_IDS.map((id) => `- \`${id}\`: ${FONT_SPECS[id].name}`).join("\n");

	const themeIds = THEMES.map((t) => t.id).join(", ");
	const languageList = LANGUAGE_IDS.map((id) => `${id} (${LANGUAGE_META[id].name})`).join(", ");

	return `# code-image

> Turn source code into styled PNG or SVG images over HTTP or MCP. No authentication or API key required.

- Homepage & Live Studio: ${ORIGIN}/ (send \`Accept: text/markdown\` to receive Markdown directly)
- Public Image API: ${ORIGIN}/api/image (POST JSON or GET query params)
- Public Options Discovery: ${ORIGIN}/api/options (GET JSON)
- OpenAPI 3.1 Spec: ${ORIGIN}/openapi.json
- API Catalog (RFC 9727): ${ORIGIN}/.well-known/api-catalog
- MCP Server Card: ${ORIGIN}/.well-known/mcp/server-card.json
- Streamable HTTP MCP: ${ORIGIN}/mcp
- Documentation for LLMs: ${ORIGIN}/llms.txt

## Public REST API

CORS is enabled (\`Access-Control-Allow-Origin: *\`). No token is required.

### POST /api/image

Send a JSON body with your code and styling instructions and receive \`image/png\` (default) or \`image/svg+xml\` directly.

\`\`\`sh
curl -X POST "${ORIGIN}/api/image" \\
  -H "Content-Type: application/json" \\
  -d '{
    "code": "export function hello(name: string) {\\n  return \`Hello, \${name}!\`\\n}\\n",
    "language": "typescript",
    "scene": "pcb",
    "font": "geist",
    "fontSize": 16,
    "lineNumbers": true,
    "title": "hello.ts",
    "scale": 2
  }' \\
  --output code.png
\`\`\`

Query parameters:
- \`format=png\` (default) or \`format=svg\` (can also be passed as \`"format": "svg"\` in JSON)
- \`download=1\` sets \`Content-Disposition: attachment; filename="<title>.png"\`

Response headers:
- \`Content-Type\`: \`image/png\` or \`image/svg+xml; charset=utf-8\`
- \`X-Image-Width\` / \`X-Image-Height\`: output pixel dimensions

Errors return HTTP \`400\` with \`{ "error": "..." }\`. Rate limits apply per client IP (\`120/min\` for SVG previews, \`30/min\` for PNG and MCP renders) and return HTTP \`429\` with \`Retry-After: 60\`.

### GET /api/image

Generate an image directly via URL query parameters (handy for Markdown embeds, previews, and quick curl calls):

\`\`\`text
${ORIGIN}/api/image?code=const+ok+%3D+true&language=typescript&scene=aurora&font=geist&fontSize=16&lineNumbers=true
\`\`\`

Boolean query values accept \`true\`/\`1\` or \`false\`/\`0\`. \`highlightedLines\` accepts comma-separated line numbers or ranges (e.g. \`3,4\` or \`2-5\`).

### GET /api/options

Returns JSON listing all supported \`scenes\`, \`themes\`, \`fonts\`, \`languages\`, \`designs\`, and \`settings\` (defaults and limits).

## Parameters

| Field | Type | Default | Notes |
|---|---|---|---|
| \`code\` | string (required) | — | Source code (max ${settings.limits.maxCharacters} chars, ${settings.limits.maxLines} lines, wraps at ${settings.limits.maxColumns} cols) |
| \`scene\` | string | *(none)* | Procedural SVG scene (overrides backdrop + card material and picks a matching default theme and dark/light mode) |
| \`theme\` | string | \`${settings.defaults.theme}\` | Color palette (gradient backdrop when \`scene\` is omitted, or syntax palette override inside a scene) |
| \`design\` | string | \`${settings.defaults.design}\` | Window frame for gradient themes: ${DESIGN_IDS.join(", ")} |
| \`font\` | string | \`${settings.defaults.font}\` | Bundled monospace font (10 options) |
| \`fontSize\` | integer | \`${settings.defaults.fontSize}\` | Code font size in px (${settings.limits.minFontSize}–${settings.limits.maxFontSize}; studio presets: ${FONT_SIZE_OPTIONS.join(", ")}) |
| \`language\` | string | \`${settings.defaults.language}\` | Syntax highlighting language (${LANGUAGE_IDS.length} options) |
| \`darkMode\` | boolean | \`true\` (or scene default) | Dark or light syntax/card mode |
| \`background\` | boolean | \`true\` | Include backdrop art/gradient (\`false\` for transparent/card-only) |
| \`padding\` | number | \`${settings.defaults.padding}\` | Outer padding in px: ${settings.padding.join(", ")} |
| \`lineNumbers\` | boolean | \`false\` | Show line numbers gutter |
| \`title\` | string | \`""\` | Window title / filename (max 80 chars) |
| \`scale\` | number | \`${settings.defaults.scale}\` | Export pixel scale: ${settings.scale.join(", ")} (max ${settings.limits.maxPixels.toLocaleString("en-US")} total pixels) |
| \`highlightedLines\` | number[] | \`[]\` | 1-based line numbers to focus; non-highlighted lines dim for readability |
| \`format\` | \`"png" \\| "svg"\` | \`"png"\` | Output format for \`/api/image\` and \`/api/render\` |

## MCP Integration

Endpoint: \`${ORIGIN}/mcp\` (Streamable HTTP, \`Accept: application/json, text/event-stream\`, no auth token).

Tools:
- \`list_scenes\`: List all ${SCENES.length} procedural SVG scenes with categories and default themes.
- \`list_themes\`: List all ${THEMES.length} color themes and syntax palettes.
- \`list_settings\`: List languages, designs, scenes, fonts, font sizes, padding, scale, defaults, and limits.
- \`generate_image\`: Render source code to an \`image/png\` content block using any combination of the parameters above.

Cursor (\`.cursor/mcp.json\`):
\`\`\`json
{
  "mcpServers": {
    "code-image": {
      "url": "${ORIGIN}/mcp"
    }
  }
}
\`\`\`

Claude (\`.mcp.json\`):
\`\`\`json
{
  "mcpServers": {
    "code-image": {
      "type": "http",
      "url": "${ORIGIN}/mcp"
    }
  }
}
\`\`\`

## Scenes (${SCENES.length})

${sceneLines}

## Fonts (${FONT_IDS.length})

${fontLines}

## Gradient Themes (${THEMES.length})

${themeIds}

## Languages (${LANGUAGE_IDS.length})

${languageList}
`;
};
