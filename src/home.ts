import {
	DESIGN_IDS,
	FONT_IDS,
	FONT_SIZE_OPTIONS,
	LANGUAGE_IDS,
	LANGUAGE_META,
	PADDING_OPTIONS,
	SCENES,
	SCENE_IDS,
	THEMES,
	settings,
} from "./catalog.ts";
import { FONT_SPECS } from "./font.ts";
import { escapeXml } from "./render.ts";

const origin = "https://code-image.priver.dev";
const endpoint = `${origin}/mcp`;
const apiEndpoint = `${origin}/api/image`;
const llmsEndpoint = `${origin}/llms.txt`;

const cursorConfig = `{
  "mcpServers": {
    "code-image": {
      "url": "${endpoint}"
    }
  }
}`;

const claudeConfig = `{
  "mcpServers": {
    "code-image": {
      "type": "http",
      "url": "${endpoint}"
    }
  }
}`;

const curlApiExample = `curl -X POST "${apiEndpoint}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "code": "export const answer = 42\\n",
    "scene": "pcb",
    "font": "geist",
    "fontSize": 16,
    "language": "typescript",
    "lineNumbers": true
  }' \\
  --output code.png`;

const getApiExample = `${apiEndpoint}?code=export+const+answer+%3D+42&scene=aurora&font=geist&fontSize=16&language=typescript`;

const callExample = `{
  "code": "export const answer = 42\\n",
  "scene": "pcb",
  "font": "geist",
  "language": "typescript",
  "lineNumbers": true
}`;

const defaultCode = `export async function renderFrame(src: string, seed = 42) {
  const tokens = tokenize(src, "typescript")
  const canvas = createSurface({ width: 720, grain: 0.06 })
  // deterministic procedural backdrop
  return rasterize(canvas, tokens, { scale: 2, seed })
}`;

const languages = LANGUAGE_IDS.join(", ");
const designs = DESIGN_IDS.join(", ");
const scenes = SCENE_IDS.join(", ");
const fonts = FONT_IDS.join(", ");

const sceneDefaultsJson = JSON.stringify(
	Object.fromEntries(
		SCENES.map((s) => [s.id, { theme: s.defaultTheme, darkMode: s.defaultDarkMode }]),
	),
);

const fontFamiliesJson = JSON.stringify(
	Object.fromEntries(FONT_IDS.map((id) => [id, FONT_SPECS[id].family])),
);

const fontFacesCss = FONT_IDS.map(
	(id) =>
		`@font-face{font-family:'${FONT_SPECS[id].family}';src:url('/fonts/${id}.ttf') format('truetype');font-display:swap;}`,
).join("\n");

const styleOptions = [
	`<optgroup label="Scenes (${SCENES.length})">${SCENES.map((s) => `<option value="scene:${s.id}"${s.id === "aurora" ? " selected" : ""}>${escapeXml(s.name)} (${s.id})</option>`).join("")}</optgroup>`,
	`<optgroup label="Gradient Themes (${THEMES.length})">${THEMES.map((t) => `<option value="theme:${t.id}">${escapeXml(t.name)} (${t.id})</option>`).join("")}</optgroup>`,
].join("");

const fontOptions = FONT_IDS.map(
	(id) => `<option value="${id}">${escapeXml(FONT_SPECS[id].name)}</option>`,
).join("");

const fontSizeOptions = FONT_SIZE_OPTIONS.map(
	(size) => `<option value="${size}"${size === 16 ? " selected" : ""}>${size}px</option>`,
).join("");

const langOptions = LANGUAGE_IDS.map(
	(id) =>
		`<option value="${id}"${id === "typescript" ? " selected" : ""}>${escapeXml(LANGUAGE_META[id].name)}</option>`,
).join("");

const designOptions = DESIGN_IDS.map(
	(id) => `<option value="${id}"${id === "ghostty" ? " selected" : ""}>${id}</option>`,
).join("");

const paletteOverrideOptions = [
	`<option value="">scene default</option>`,
	...THEMES.map((t) => `<option value="${t.id}">${escapeXml(t.name)} (${t.id})</option>`),
].join("");

const paddingOptions = PADDING_OPTIONS.map(
	(p) => `<option value="${p}"${p === 64 ? " selected" : ""}>${p}px</option>`,
).join("");

const sceneCards = SCENES.map(
	(scene) =>
		`<figure data-pick-style="scene:${scene.id}"><img src="/examples/scene-${scene.id}.png" alt="${escapeXml(scene.name)}" loading="lazy" width="1200" height="580"><figcaption><code>${scene.id}</code> — ${escapeXml(scene.name)}</figcaption></figure>`,
).join("");

const themeCards = THEMES.map(
	(theme) =>
		`<figure data-pick-style="theme:${theme.id}"><img src="/examples/${theme.id}.png" alt="${escapeXml(theme.name)}" loading="lazy" width="800" height="420"><figcaption><code>${theme.id}</code></figcaption></figure>`,
).join("");

export const homepage = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>code-image — Code to PNG Studio &amp; MCP</title>
<meta name="description" content="Paste code, pick from 20 procedural scenes, 30 themes, and 10 fonts, and download PNGs directly — or connect the HTTP MCP at ${endpoint}.">
<link rel="alternate" type="text/markdown" href="/llms.txt" title="Markdown documentation for AI agents">
<link rel="api-catalog" href="/.well-known/api-catalog" type="application/linkset+json">
<link rel="service-desc" href="/openapi.json" type="application/openapi+json">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23111'/%3E%3Cpath d='M8 12h16M8 16h10M8 20h13' stroke='%23eee' stroke-width='1.5'/%3E%3C/svg%3E">
<style>
${fontFacesCss}
:root {
  color-scheme: light dark;
  --bg: #fafafa;
  --surface: #ffffff;
  --surface-2: #f3f3f4;
  --ink: #171717;
  --muted: #5c5c60;
  --line: #e4e4e7;
  --code: #141416;
  --code-ink: #f4f4f5;
  --accent: #171717;
  --accent-ink: #ffffff;
  --danger: #dc2626;
  --sans: ui-sans-serif, system-ui, -apple-system, sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0c0c0e;
    --surface: #141417;
    --surface-2: #1c1c21;
    --ink: #f2f2f4;
    --muted: #9898a0;
    --line: #27272d;
    --code: #0a0a0c;
    --code-ink: #eeeef0;
    --accent: #f4f4f5;
    --accent-ink: #0c0c0e;
    --danger: #f87171;
  }
}
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 15px;
  line-height: 1.5;
}
a { color: inherit; }
img { max-width: 100%; height: auto; display: block; }
code, pre, textarea, select, input { font-family: var(--mono); }
.wrap { width: min(920px, calc(100% - 32px)); margin: 0 auto; padding: 24px 0 80px; }
header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}
h1 { margin: 0; font-family: var(--mono); font-size: 16px; font-weight: 600; }
.lead { margin: 4px 0 0; color: var(--muted); font-size: 13.5px; }
.lead a { font-family: var(--mono); font-size: 12.5px; }
nav { display: flex; flex-wrap: wrap; gap: 14px; font-family: var(--mono); font-size: 12.5px; color: var(--muted); }
nav a { text-decoration: none; }
nav a:hover { color: var(--ink); }

/* Studio */
.studio { margin-top: 22px; display: flex; flex-direction: column; gap: 14px; }
.stage {
  position: relative;
  min-height: 220px;
  padding: 18px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background:
    radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0) 0 0 / 18px 18px,
    var(--surface);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.stage-canvas {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.stage-canvas img,
.stage-canvas svg {
  max-width: 100%;
  max-height: 520px;
  width: auto;
  height: auto;
  display: block;
  border-radius: 8px;
  transition: opacity 0.12s ease;
}
.stage.loading .stage-canvas { opacity: 0.72; }
.style-row { display: flex; gap: 6px; align-items: stretch; }
.style-row select { flex: 1; min-width: 0; }
.icon-btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  font-family: var(--mono);
  font-size: 13px;
  padding: 0 10px;
  border-radius: 7px;
  cursor: pointer;
}
.icon-btn:hover { background: var(--surface-2); }
.stage-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 8px;
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--muted);
}
.stage-error {
  display: none;
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--danger);
  color: var(--danger);
  font-family: var(--mono);
  font-size: 12px;
}
.stage-error.visible { display: block; }

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-family: var(--mono);
  font-size: 12.5px;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
}
.btn:hover { background: var(--surface-2); }
.btn:disabled { opacity: 0.5; cursor: progress; }
.btn.primary {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}
.btn.primary:hover { opacity: 0.9; }

.panel {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.controls {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 760px) { .controls { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 440px) { .controls { grid-template-columns: 1fr; } }
.field { display: flex; flex-direction: column; gap: 4px; }
.field.wide { grid-column: span 2; }
@media (max-width: 440px) { .field.wide { grid-column: span 1; } }
.field label {
  font-family: var(--mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}
.field select,
.field input[type="text"] {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  border-radius: 7px;
  padding: 7px 9px;
  font-size: 12.5px;
}
.field.dimmed { opacity: 0.45; }

.toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg);
  font-family: var(--mono);
  font-size: 12px;
  cursor: pointer;
  user-select: none;
}
.toggle input { margin: 0; accent-color: var(--accent); }

.editor-wrap { display: flex; flex-direction: column; gap: 6px; }
.editor-wrap label {
  font-family: var(--mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}
#codeInput {
  width: 100%;
  min-height: 156px;
  resize: vertical;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--code);
  color: var(--code-ink);
  font-size: 13px;
  line-height: 1.55;
  tab-size: 2;
}

/* Docs & gallery */
h2 {
  margin: 42px 0 10px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
}
.docs-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
@media (max-width: 680px) { .docs-grid { grid-template-columns: 1fr; } }
.block { margin: 0 0 14px; }
.block h3 { margin: 0 0 4px; font-family: var(--mono); font-size: 13px; font-weight: 500; }
.block p { margin: 0 0 8px; color: var(--muted); font-size: 13.5px; }
.snippet { position: relative; }
pre {
  margin: 0;
  padding: 12px 14px;
  overflow: auto;
  border-radius: 8px;
  background: var(--code);
  color: var(--code-ink);
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.snippet button {
  position: absolute;
  top: 8px;
  right: 8px;
  border: 0;
  background: transparent;
  color: #aaa;
  font-family: var(--mono);
  font-size: 11px;
  cursor: pointer;
}
.tools { margin: 0; }
.tools div { padding: 10px 0; border-top: 1px solid var(--line); }
.tools code { font-size: 13px; }
.tools p { margin: 2px 0 0; color: var(--muted); font-size: 14px; }
.meta { margin: 0 0 12px; color: var(--muted); font-size: 13.5px; }
.meta code { color: var(--ink); font-size: 12.5px; }
.shots, .themes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; }
figure { margin: 0; }
figure[data-pick-style], figure[data-pick-design] { cursor: pointer; }
figure[data-pick-style] img, figure[data-pick-design] img {
  border-radius: 8px;
  border: 1px solid var(--line);
  transition: transform 0.14s ease, border-color 0.14s ease;
}
figure[data-pick-style]:hover img, figure[data-pick-design]:hover img {
  transform: translateY(-2px);
  border-color: var(--muted);
}
figcaption { margin-top: 6px; font-family: var(--mono); font-size: 12px; color: var(--muted); }
details { margin-top: 10px; }
summary {
  cursor: pointer;
  font-family: var(--mono);
  font-size: 12.5px;
  color: var(--ink);
  padding: 8px 0;
}
footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
footer a { font-family: var(--mono); }
@media (max-width: 640px) {
  .shots, .themes { grid-template-columns: 1fr; }
}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div>
    <h1>code-image</h1>
    <p class="lead">Paste code, preview live, download PNG — or connect the HTTP MCP at <a href="${endpoint}">${endpoint}</a></p>
  </div>
  <nav>
    <a href="#studio">studio</a>
    <a href="#api">api</a>
    <a href="#connect">mcp</a>
    <a href="#tools">tools</a>
    <a href="#scenes">scenes</a>
    <a href="/llms.txt">llms.txt</a>
  </nav>
</header>

<section id="studio" class="studio">
  <div class="stage" id="stage">
    <div class="stage-canvas" id="previewCanvas">
      <img id="previewImg" src="/examples/scene-aurora.png" alt="Live code image preview">
    </div>
    <div class="stage-error" id="stageError"></div>
    <div class="stage-meta">
      <span id="stageStatus">live · scene:aurora · JetBrains Mono</span>
      <span id="stageDims">1520×680</span>
    </div>
  </div>

  <div class="actions">
    <button type="button" class="btn primary" id="downloadBtn">Download PNG</button>
    <button type="button" class="btn" id="copyImgBtn">Copy Image</button>
    <button type="button" class="btn" id="copyMcpBtn">Copy MCP JSON</button>
    <button type="button" class="btn" id="shareBtn">Copy Share Link</button>
  </div>

  <div class="panel">
    <div class="controls">
      <div class="field wide">
        <label for="styleSelect">Theme / Scene</label>
        <div class="style-row">
          <select id="styleSelect">${styleOptions}</select>
          <button type="button" class="icon-btn" id="prevStyleBtn" title="Previous theme or scene">←</button>
          <button type="button" class="icon-btn" id="nextStyleBtn" title="Next theme or scene">→</button>
        </div>
      </div>
      <div class="field">
        <label for="fontSelect">Font</label>
        <select id="fontSelect">${fontOptions}</select>
      </div>
      <div class="field">
        <label for="fontSizeSelect">Font Size</label>
        <select id="fontSizeSelect">${fontSizeOptions}</select>
      </div>
      <div class="field">
        <label for="langSelect">Language</label>
        <select id="langSelect">${langOptions}</select>
      </div>
      <div class="field" id="designField">
        <label for="designSelect">Window Frame</label>
        <select id="designSelect">${designOptions}</select>
      </div>
      <div class="field" id="paletteField">
        <label for="paletteSelect">Syntax Palette</label>
        <select id="paletteSelect">${paletteOverrideOptions}</select>
      </div>
      <div class="field">
        <label for="paddingSelect">Padding</label>
        <select id="paddingSelect">${paddingOptions}</select>
      </div>
      <div class="field">
        <label for="scaleSelect">Export Scale</label>
        <select id="scaleSelect">
          <option value="2" selected>2x</option>
          <option value="4">4x</option>
          <option value="6">6x</option>
        </select>
      </div>
      <div class="field">
        <label for="titleInput">Window Title</label>
        <input id="titleInput" type="text" value="render.ts" maxlength="80" placeholder="render.ts">
      </div>
      <div class="field wide">
        <label for="focusInput">Focus Lines (optional)</label>
        <input id="focusInput" type="text" value="" placeholder="e.g. 3,4 or 2-5">
      </div>
    </div>

    <div class="toggles">
      <label class="toggle"><input type="checkbox" id="darkModeToggle" checked> Dark mode</label>
      <label class="toggle"><input type="checkbox" id="bgToggle" checked> Background</label>
      <label class="toggle"><input type="checkbox" id="lineNumbersToggle" checked> Line numbers</label>
    </div>

    <div class="editor-wrap">
      <label for="codeInput">Code</label>
      <textarea id="codeInput" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${escapeXml(defaultCode)}</textarea>
    </div>
  </div>
</section>

<section id="api">
  <h2>public api &amp; llms.txt</h2>
  <p class="meta">Send code and styling instructions to <code>POST /api/image</code> or <code>GET /api/image</code> and get a <code>PNG</code> or <code>SVG</code> back. CORS enabled, no token. Read <a href="/llms.txt"><code>/llms.txt</code></a> for the full agent guide or <code>GET /api/options</code> for all valid values.</p>
  <div class="docs-grid">
    <div class="block">
      <h3>post /api/image</h3>
      <p>JSON body in, <code>image/png</code> out (pass <code>"format": "svg"</code> or <code>?format=svg</code> for SVG, <code>?download=1</code> for attachment).</p>
      <div class="snippet">
        <button type="button" data-copy>copy</button>
        <pre>${curlApiExample}</pre>
      </div>
    </div>
    <div class="block">
      <h3>get /api/image &amp; llms.txt</h3>
      <p>Direct URL for Markdown embeds and previews. Full docs at <a href="/llms.txt">${llmsEndpoint}</a>.</p>
      <div class="snippet">
        <button type="button" data-copy>copy</button>
        <pre>${getApiExample}</pre>
      </div>
      <p style="margin-top:10px">Agent-first: send <code>Accept: text/markdown</code> to <code>/</code> for Markdown, or read <a href="/openapi.json"><code>/openapi.json</code></a>, <a href="/.well-known/api-catalog"><code>/.well-known/api-catalog</code></a>, and <a href="/.well-known/mcp/server-card.json"><code>/.well-known/mcp/server-card.json</code></a>.</p>
    </div>
  </div>
</section>

<section id="connect">
  <h2>connect mcp</h2>
  <div class="docs-grid">
    <div class="block">
      <h3>cursor</h3>
      <p><code>.cursor/mcp.json</code></p>
      <div class="snippet">
        <button type="button" data-copy>copy</button>
        <pre>${cursorConfig}</pre>
      </div>
    </div>
    <div class="block">
      <h3>claude</h3>
      <p><code>.mcp.json</code></p>
      <div class="snippet">
        <button type="button" data-copy>copy</button>
        <pre>${claudeConfig}</pre>
      </div>
    </div>
  </div>
  <div class="block">
    <h3>other clients</h3>
    <p>Streamable HTTP. Accept <code>application/json, text/event-stream</code>. No token required.</p>
    <div class="snippet">
      <button type="button" data-copy>copy</button>
      <pre>${endpoint}</pre>
    </div>
  </div>
</section>

<section id="tools">
  <h2>tools &amp; api</h2>
  <div class="tools">
    <div>
      <code>list_scenes</code>
      <p>${SCENES.length} procedural SVG scenes with bespoke backdrops, card materials, and default palettes.</p>
    </div>
    <div>
      <code>list_themes</code>
      <p>${THEMES.length} color themes with gradient backgrounds and light and dark syntax palettes.</p>
    </div>
    <div>
      <code>list_settings</code>
      <p>Languages, designs, scenes, fonts, padding, scale, defaults, limits.</p>
    </div>
    <div>
      <code>generate_image</code>
      <p>Code in. <code>image/png</code> back. Optional <code>scene</code>, <code>theme</code>, <code>font</code>, <code>fontSize</code> (${settings.limits.minFontSize}–${settings.limits.maxFontSize}, default ${settings.defaults.fontSize}), <code>language</code>, <code>design</code>, <code>darkMode</code>, <code>background</code>, <code>padding</code>, <code>lineNumbers</code>, <code>title</code>, <code>scale</code>, <code>highlightedLines</code>.</p>
    </div>
    <div>
      <code>POST / GET /api/image</code>
      <p>Public HTTP image API (also aliased at <code>/api/render</code>). Returns <code>image/png</code> or <code>image/svg+xml</code> (<code>format=svg</code>); add <code>?download=1</code> for attachment headers.</p>
    </div>
    <div>
      <code>GET /api/options</code> &amp; <code>GET /llms.txt</code>
      <p>JSON catalog of all options and a plain-text <a href="/llms.txt"><code>llms.txt</code></a> guide for AI agents.</p>
    </div>
  </div>
  <p class="meta">Fonts: <code>${fonts}</code>. Padding ${settings.padding.join(" ")}. Scale ${settings.scale.join(" ")}. ${LANGUAGE_IDS.length} languages: ${languages}. Limits: ${settings.limits.maxCharacters} characters, ${settings.limits.maxLines} lines, ${settings.limits.maxColumns} columns, ${settings.limits.maxPixels.toLocaleString("en-US")} pixels.</p>
  <div class="block">
    <h3>generate_image</h3>
    <div class="snippet">
      <button type="button" data-copy>copy</button>
      <pre>${callExample}</pre>
    </div>
  </div>
</section>

<section id="scenes">
  <h2>scenes — click any to load in studio</h2>
  <p class="meta">${SCENES.length} procedural SVG scenes: <code>${scenes}</code></p>
  <div class="themes">${sceneCards}</div>
</section>

<section id="designs">
  <h2>window frames (gradient themes)</h2>
  <p class="meta"><code>${designs}</code></p>
  <div class="shots">
    <figure data-pick-design="editor">
      <img src="/examples/editor.png" alt="Editor frame" loading="lazy" width="960" height="540">
      <figcaption>editor</figcaption>
    </figure>
    <figure data-pick-design="ghostty">
      <img src="/examples/ghostty.png" alt="Ghostty frame" loading="lazy" width="720" height="420">
      <figcaption>ghostty</figcaption>
    </figure>
    <figure data-pick-design="kitty">
      <img src="/examples/kitty.png" alt="Kitty frame" loading="lazy" width="720" height="420">
      <figcaption>kitty</figcaption>
    </figure>
    <figure data-pick-design="wezterm">
      <img src="/examples/wezterm.png" alt="WezTerm frame" loading="lazy" width="720" height="420">
      <figcaption>wezterm</figcaption>
    </figure>
    <figure data-pick-design="alacritty">
      <img src="/examples/alacritty.png" alt="Alacritty frame" loading="lazy" width="720" height="420">
      <figcaption>alacritty</figcaption>
    </figure>
    <figure data-pick-design="rust">
      <img src="/examples/rust.png" alt="Rust frame" loading="lazy" width="720" height="420">
      <figcaption>rust</figcaption>
    </figure>
  </div>
</section>

<section id="themes">
  <h2>gradient themes</h2>
  <details>
    <summary>Show all ${THEMES.length} gradient themes (click any to load in studio)</summary>
    <div class="themes" style="margin-top:12px">${themeCards}</div>
  </details>
</section>

<footer>
  <span><a href="${endpoint}">${endpoint}</a> · <a href="/llms.txt">/llms.txt</a> · <a href="/api/options">/api/options</a></span>
  <span>No token · Rendered with resvg on Cloudflare Workers</span>
</footer>
</div>

<script>
(() => {
  const SCENE_DEFAULTS = ${sceneDefaultsJson};
  const FONT_FAMILIES = ${fontFamiliesJson};
  const el = (id) => document.getElementById(id);
  const stage = el("stage");
  const previewCanvas = el("previewCanvas");
  const stageError = el("stageError");
  const stageStatus = el("stageStatus");
  const stageDims = el("stageDims");
  const styleSelect = el("styleSelect");
  const prevStyleBtn = el("prevStyleBtn");
  const nextStyleBtn = el("nextStyleBtn");
  const fontSelect = el("fontSelect");
  const fontSizeSelect = el("fontSizeSelect");
  const langSelect = el("langSelect");
  const designSelect = el("designSelect");
  const designField = el("designField");
  const paletteSelect = el("paletteSelect");
  const paletteField = el("paletteField");
  const paddingSelect = el("paddingSelect");
  const scaleSelect = el("scaleSelect");
  const titleInput = el("titleInput");
  const focusInput = el("focusInput");
  const darkModeToggle = el("darkModeToggle");
  const bgToggle = el("bgToggle");
  const lineNumbersToggle = el("lineNumbersToggle");
  const codeInput = el("codeInput");
  const downloadBtn = el("downloadBtn");
  const copyImgBtn = el("copyImgBtn");
  const copyMcpBtn = el("copyMcpBtn");
  const shareBtn = el("shareBtn");

  let timer = null;
  let inFlight = false;
  let pendingRender = false;
  let loadedFonts = new Set();

  const parseFocusLines = (raw) => {
    const out = [];
    for (const part of raw.split(",")) {
      const s = part.trim();
      if (!s) continue;
      const range = s.match(/^(\\d+)\\s*-\\s*(\\d+)$/);
      if (range) {
        const a = Number(range[1]);
        const b = Number(range[2]);
        for (let n = Math.min(a, b); n <= Math.max(a, b) && out.length < 80; n++) out.push(n);
      } else if (/^\\d+$/.test(s)) {
        out.push(Number(s));
      }
    }
    return [...new Set(out.filter((n) => n > 0))];
  };

  const syncFieldStates = () => {
    const isScene = styleSelect.value.startsWith("scene:");
    designField.classList.toggle("dimmed", isScene);
    designSelect.disabled = isScene;
    paletteField.classList.toggle("dimmed", !isScene);
    paletteSelect.disabled = !isScene;
  };

  const buildPayload = (forExport) => {
    const rawStyle = styleSelect.value;
    const isScene = rawStyle.startsWith("scene:");
    const id = rawStyle.slice(rawStyle.indexOf(":") + 1);
    const payload = {
      code: codeInput.value || " ",
      language: langSelect.value,
      font: fontSelect.value,
      fontSize: Number(fontSizeSelect.value),
      darkMode: darkModeToggle.checked,
      background: bgToggle.checked,
      padding: Number(paddingSelect.value),
      lineNumbers: lineNumbersToggle.checked,
      title: titleInput.value,
      scale: forExport ? Number(scaleSelect.value) : 2,
    };
    if (isScene) {
      payload.scene = id;
      if (paletteSelect.value) payload.theme = paletteSelect.value;
    } else {
      payload.theme = id;
      payload.design = designSelect.value;
    }
    const focus = parseFocusLines(focusInput.value);
    if (focus.length > 0) payload.highlightedLines = focus;
    return payload;
  };

  const writeHash = () => {
    try {
      const state = {
        s: styleSelect.value,
        f: fontSelect.value,
        fs: fontSizeSelect.value,
        l: langSelect.value,
        d: designSelect.value,
        p: paletteSelect.value,
        pad: paddingSelect.value,
        sc: scaleSelect.value,
        t: titleInput.value,
        hl: focusInput.value,
        dk: darkModeToggle.checked ? 1 : 0,
        bg: bgToggle.checked ? 1 : 0,
        ln: lineNumbersToggle.checked ? 1 : 0,
        c: codeInput.value,
      };
      const bytes = new TextEncoder().encode(JSON.stringify(state));
      let bin = "";
      for (const b of bytes) bin += String.fromCharCode(b);
      history.replaceState(null, "", "#" + btoa(bin).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, ""));
    } catch {}
  };

  const readHash = () => {
    if (!location.hash || location.hash.length < 3) return false;
    try {
      const b64 = location.hash.slice(1).replace(/-/g, "+").replace(/_/g, "/");
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
      const state = JSON.parse(new TextDecoder().decode(bytes));
      if (state.s && styleSelect.querySelector('option[value="' + state.s + '"]')) styleSelect.value = state.s;
      if (state.f && fontSelect.querySelector('option[value="' + state.f + '"]')) fontSelect.value = state.f;
      if (state.fs && fontSizeSelect.querySelector('option[value="' + state.fs + '"]')) fontSizeSelect.value = String(state.fs);
      if (state.l && langSelect.querySelector('option[value="' + state.l + '"]')) langSelect.value = state.l;
      if (state.d && designSelect.querySelector('option[value="' + state.d + '"]')) designSelect.value = state.d;
      if (typeof state.p === "string") paletteSelect.value = state.p;
      if (state.pad) paddingSelect.value = String(state.pad);
      if (state.sc) scaleSelect.value = String(state.sc);
      if (typeof state.t === "string") titleInput.value = state.t;
      if (typeof state.hl === "string") focusInput.value = state.hl;
      if (state.dk !== undefined) darkModeToggle.checked = Boolean(state.dk);
      if (state.bg !== undefined) bgToggle.checked = Boolean(state.bg);
      if (state.ln !== undefined) lineNumbersToggle.checked = Boolean(state.ln);
      if (typeof state.c === "string") codeInput.value = state.c;
      return true;
    } catch {
      return false;
    }
  };

  const requestRender = async (payload, { format = "png", download = false } = {}) => {
    const params = new URLSearchParams();
    if (format === "svg") params.set("format", "svg");
    if (download) params.set("download", "1");
    const qs = params.toString();
    const res = await fetch(qs ? "/api/image?" + qs : "/api/image", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "Render failed." }));
      throw new Error(err.error || "Render failed.");
    }
    return {
      res,
      body: format === "svg" ? await res.text() : await res.blob(),
    };
  };

  const ensureFontLoaded = async (fontId) => {
    const family = FONT_FAMILIES[fontId];
    if (!family || loadedFonts.has(fontId) || !document.fonts) return;
    try {
      await document.fonts.load('16px "' + family + '"');
      loadedFonts.add(fontId);
    } catch {}
  };

  const applyStyleDefaults = () => {
    if (styleSelect.value.startsWith("scene:")) {
      const def = SCENE_DEFAULTS[styleSelect.value.slice(6)];
      if (def) darkModeToggle.checked = def.darkMode;
      paletteSelect.value = "";
    }
  };

  const renderPreview = async () => {
    if (inFlight) {
      pendingRender = true;
      return;
    }
    inFlight = true;
    pendingRender = false;
    syncFieldStates();
    stage.classList.add("loading");
    stageError.classList.remove("visible");
    const payload = buildPayload(false);
    const exportScale = Number(scaleSelect.value);
    try {
      const [{ res, body: svg }] = await Promise.all([
        requestRender(payload, { format: "svg" }),
        ensureFontLoaded(payload.font),
      ]);
      previewCanvas.innerHTML = svg;
      const w = Number(res.headers.get("x-image-width") || 0);
      const h = Number(res.headers.get("x-image-height") || 0);
      const label = payload.scene ? "scene:" + payload.scene : payload.design + " · " + payload.theme;
      stageStatus.textContent = "live · " + label + " · " + fontSelect.options[fontSelect.selectedIndex].text + " " + payload.fontSize + "px";
      if (w && h) {
        const ew = Math.round((w / payload.scale) * exportScale);
        const eh = Math.round((h / payload.scale) * exportScale);
        stageDims.textContent = ew + "×" + eh + " (" + exportScale + "x export)";
      }
      writeHash();
    } catch (err) {
      stageError.textContent = err instanceof Error ? err.message : "Could not reach /api/render.";
      stageError.classList.add("visible");
      stageStatus.textContent = "error";
    } finally {
      inFlight = false;
      stage.classList.remove("loading");
      if (pendingRender) renderPreview();
    }
  };

  const scheduleRender = (delay = 0) => {
    clearTimeout(timer);
    if (delay <= 0) {
      renderPreview();
    } else {
      timer = setTimeout(renderPreview, delay);
    }
  };

  const stepStyle = (delta) => {
    const opts = Array.from(styleSelect.options);
    const idx = opts.findIndex((o) => o.value === styleSelect.value);
    const next = opts[(idx + delta + opts.length) % opts.length];
    if (!next) return;
    styleSelect.value = next.value;
    applyStyleDefaults();
    scheduleRender(0);
  };

  prevStyleBtn.addEventListener("click", () => stepStyle(-1));
  nextStyleBtn.addEventListener("click", () => stepStyle(1));

  styleSelect.addEventListener("change", () => {
    applyStyleDefaults();
    scheduleRender(0);
  });
  styleSelect.addEventListener("input", () => {
    applyStyleDefaults();
    scheduleRender(0);
  });

  [fontSelect, fontSizeSelect, langSelect, designSelect, paletteSelect, paddingSelect, scaleSelect, darkModeToggle, bgToggle, lineNumbersToggle].forEach((node) => {
    node.addEventListener("change", () => scheduleRender(0));
    node.addEventListener("input", () => scheduleRender(0));
  });
  [titleInput, focusInput].forEach((node) => {
    node.addEventListener("input", () => scheduleRender(60));
  });
  codeInput.addEventListener("input", () => scheduleRender(60));
  codeInput.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = codeInput.selectionStart;
      const end = codeInput.selectionEnd;
      codeInput.value = codeInput.value.slice(0, start) + "  " + codeInput.value.slice(end);
      codeInput.selectionStart = codeInput.selectionEnd = start + 2;
      scheduleRender(40);
    }
  });

  const flash = (btn, text) => {
    const prev = btn.textContent;
    btn.textContent = text;
    setTimeout(() => { btn.textContent = prev; }, 1300);
  };

  downloadBtn.addEventListener("click", async () => {
    downloadBtn.disabled = true;
    const prev = downloadBtn.textContent;
    downloadBtn.textContent = "Rendering " + scaleSelect.value + "x PNG...";
    try {
      const { res, body: blob } = await requestRender(buildPayload(true), { format: "png", download: true });
      const cd = res.headers.get("content-disposition") || "";
      const match = cd.match(/filename="([^"]+)"/);
      const a = document.createElement("a");
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = match ? match[1] : "code-image.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      stageError.textContent = err instanceof Error ? err.message : "Download failed.";
      stageError.classList.add("visible");
    } finally {
      downloadBtn.disabled = false;
      downloadBtn.textContent = prev;
    }
  });

  copyImgBtn.addEventListener("click", async () => {
    copyImgBtn.disabled = true;
    try {
      const { body: blob } = await requestRender(buildPayload(true), { format: "png" });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      flash(copyImgBtn, "Copied PNG");
    } catch {
      flash(copyImgBtn, "Use Download");
    } finally {
      copyImgBtn.disabled = false;
    }
  });

  copyMcpBtn.addEventListener("click", async () => {
    const payload = buildPayload(true);
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    flash(copyMcpBtn, "Copied JSON");
  });

  shareBtn.addEventListener("click", async () => {
    writeHash();
    await navigator.clipboard.writeText(location.href);
    flash(shareBtn, "Copied Link");
  });

  document.querySelectorAll("[data-pick-style]").forEach((fig) => {
    fig.addEventListener("click", () => {
      styleSelect.value = fig.dataset.pickStyle;
      applyStyleDefaults();
      scheduleRender(0);
      stage.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-pick-design]").forEach((fig) => {
    fig.addEventListener("click", () => {
      if (styleSelect.value.startsWith("scene:")) styleSelect.value = "theme:tty";
      designSelect.value = fig.dataset.pickDesign;
      scheduleRender(0);
      stage.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const pre = button.parentElement.querySelector("pre");
      if (!pre) return;
      await navigator.clipboard.writeText(pre.innerText);
      flash(button, "copied");
    });
  });

  readHash();
  syncFieldStates();
  renderPreview();

  if (typeof navigator !== "undefined" && navigator.modelContext && typeof navigator.modelContext.registerTool === "function") {
    try {
      navigator.modelContext.registerTool({
        name: "preview_code_image",
        description: "Update the live code-image studio with code, scene/theme, font, fontSize, language, and lineNumbers.",
        inputSchema: {
          type: "object",
          properties: {
            code: { type: "string" },
            scene: { type: "string" },
            theme: { type: "string" },
            font: { type: "string" },
            fontSize: { type: "integer" },
            language: { type: "string" },
            lineNumbers: { type: "boolean" },
            title: { type: "string" },
          },
        },
        execute: async (args) => {
          if (typeof args.code === "string") codeInput.value = args.code;
          if (typeof args.scene === "string" && styleSelect.querySelector('option[value="scene:' + args.scene + '"]')) {
            styleSelect.value = "scene:" + args.scene;
            applyStyleDefaults();
          } else if (typeof args.theme === "string" && styleSelect.querySelector('option[value="theme:' + args.theme + '"]')) {
            styleSelect.value = "theme:" + args.theme;
          }
          if (typeof args.font === "string" && fontSelect.querySelector('option[value="' + args.font + '"]')) fontSelect.value = args.font;
          if (typeof args.fontSize === "number" && fontSizeSelect.querySelector('option[value="' + args.fontSize + '"]')) fontSizeSelect.value = String(args.fontSize);
          if (typeof args.language === "string" && langSelect.querySelector('option[value="' + args.language + '"]')) langSelect.value = args.language;
          if (typeof args.lineNumbers === "boolean") lineNumbersToggle.checked = args.lineNumbers;
          if (typeof args.title === "string") titleInput.value = args.title;
          await renderPreview();
          return { ok: true, apiUrl: location.origin + "/api/image", shareUrl: location.href };
        },
      });
    } catch {}
  }
})();
</script>
</body>
</html>`;
