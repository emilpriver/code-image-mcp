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

const paddingButtons = PADDING_OPTIONS.map(
	(p) =>
		`<button type="button" class="seg-btn${p === 64 ? " active" : ""}" data-pad="${p}" aria-pressed="${p === 64 ? "true" : "false"}">${p}</button>`,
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
<title>code-image — Code to PNG Studio, API &amp; MCP</title>
<meta name="description" content="Photoshop-style code-to-image studio: click or paste code directly into the image, pick from 20 scenes, 30 themes, 10 fonts, and 61 languages, download PNGs, or use the public API &amp; MCP.">
<link rel="alternate" type="text/markdown" href="/llms.txt" title="Markdown documentation for AI agents">
<link rel="api-catalog" href="/.well-known/api-catalog" type="application/linkset+json">
<link rel="service-desc" href="/openapi.json" type="application/openapi+json">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23111'/%3E%3Cpath d='M8 12h16M8 16h10M8 20h13' stroke='%23eee' stroke-width='1.5'/%3E%3C/svg%3E">
<style>
${fontFacesCss}
:root {
  color-scheme: light dark;
  --bg: #f5f5f6;
  --canvas: #ebebee;
  --surface: #ffffff;
  --surface-2: #f1f1f3;
  --ink: #171717;
  --muted: #5c5c63;
  --line: #e2e2e7;
  --code: #131316;
  --code-ink: #f4f4f5;
  --accent: #171717;
  --accent-ink: #ffffff;
  --ring: rgba(59, 130, 246, 0.55);
  --danger: #dc2626;
  --sans: ui-sans-serif, system-ui, -apple-system, sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0b0b0d;
    --canvas: #09090b;
    --surface: #131316;
    --surface-2: #1b1b20;
    --ink: #f2f2f4;
    --muted: #8e8e98;
    --line: #24242b;
    --code: #0c0c0f;
    --code-ink: #eeeef0;
    --accent: #f4f4f5;
    --accent-ink: #0b0b0d;
    --ring: rgba(96, 165, 250, 0.55);
    --danger: #f87171;
  }
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 14px;
  line-height: 1.5;
}
a { color: inherit; }
img { max-width: 100%; height: auto; display: block; }
code, pre, textarea, select, input { font-family: var(--mono); }

/* Top Photoshop-style Editor Bar */
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  height: 52px;
  padding: 0 18px;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.topbar-left {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}
.brand {
  font-family: var(--mono);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-decoration: none;
}
.topbar nav {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
.topbar nav a { text-decoration: none; }
.topbar nav a:hover { color: var(--ink); }
.topbar-actions {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}
.btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink);
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
  padding: 6px 11px;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
}
.btn:hover { border-color: var(--muted); }
.btn:disabled { opacity: 0.5; cursor: progress; }
.btn.primary {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}
.btn.primary:hover { opacity: 0.9; }

/* Photoshop-style Split Workspace */
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  min-height: calc(100vh - 52px);
  min-height: calc(100dvh - 52px);
  border-bottom: 1px solid var(--line);
}
.canvas-pane {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background:
    radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0) 0 0 / 20px 20px,
    var(--canvas);
}
.canvas-pane.drag-over::after {
  content: "Drop code file to render";
  position: absolute;
  inset: 14px;
  border-radius: 12px;
  border: 2px dashed var(--ring);
  background: rgba(11, 11, 13, 0.72);
  color: #fff;
  font-family: var(--mono);
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 25;
  pointer-events: none;
}
.stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 28px 18px;
  gap: 12px;
  position: relative;
  min-width: 0;
}
.artboard {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.35);
  outline: none;
  will-change: width, height;
}
.artboard:focus-within {
  box-shadow: 0 0 0 2px var(--ring), 0 22px 60px rgba(0, 0, 0, 0.42);
}
.stage-ghost {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
}
.stage-ghost.behind {
  z-index: 0;
}
.stage-canvas {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 100%;
}
.stage-ghost svg,
.stage-canvas img,
.stage-canvas svg {
  max-width: 100%;
  max-height: calc(100vh - 150px);
  max-height: calc(100dvh - 150px);
  width: auto;
  height: auto;
  display: block;
  border-radius: 10px;
}
.stage.loading .stage-canvas { opacity: 0.85; transition: opacity 0.14s ease; }

/* Direct in-image transparent editor overlay */
#directCode {
  position: absolute;
  z-index: 5;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  resize: none;
  overflow: hidden;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: #ffffff;
  white-space: pre;
  word-wrap: normal;
  tab-size: 2;
  cursor: text;
  box-sizing: border-box;
}
#directCode.light-caret {
  caret-color: #111111;
}
#directCode::selection {
  background: rgba(96, 165, 250, 0.34);
  color: transparent;
  -webkit-text-fill-color: transparent;
}
.canvas-toast {
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%) translateY(-6px);
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--accent-ink);
  font-family: var(--mono);
  font-size: 11.5px;
  font-weight: 500;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.16s ease, transform 0.16s ease;
  z-index: 20;
}
.canvas-toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
.stage-error {
  display: none;
  max-width: 680px;
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--danger);
  background: var(--surface);
  color: var(--danger);
  font-family: var(--mono);
  font-size: 12px;
}
.stage-error.visible { display: block; }
.canvas-bar {
  padding: 9px 18px;
  border-top: 1px solid var(--line);
  background: var(--surface);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--muted);
}
.canvas-hint {
  color: var(--muted);
  opacity: 0.9;
}

/* Right Inspector Panel */
.inspector {
  background: var(--surface);
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}
.insp-group {
  padding: 13px 15px;
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.insp-group:last-child { border-bottom: 0; flex: 1; }
.insp-title {
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.insp-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.insp-row.pad-row {
  grid-template-columns: minmax(0, 1fr) 92px;
}
.seg-group {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2px;
  padding: 2px;
  border-radius: 7px;
  border: 1px solid var(--line);
  background: var(--bg);
}
.seg-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 0;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}
.seg-btn:hover { color: var(--ink); }
.seg-btn.active {
  background: var(--accent);
  color: var(--accent-ink);
}
.field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.field label {
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--muted);
}
.field select,
.field input[type="text"] {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
}
.field.dimmed { opacity: 0.42; }
.style-row { display: flex; gap: 5px; align-items: stretch; }
.style-row select { flex: 1; min-width: 0; }
.icon-btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  font-family: var(--mono);
  font-size: 12.5px;
  padding: 0 9px;
  border-radius: 6px;
  cursor: pointer;
}
.icon-btn:hover { background: var(--surface-2); }
.toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg);
  font-family: var(--mono);
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
}
.toggle input { margin: 0; accent-color: var(--accent); }
#codeInput {
  width: 100%;
  min-height: 220px;
  flex: 1;
  resize: vertical;
  padding: 10px 11px;
  border-radius: 7px;
  border: 1px solid var(--line);
  background: var(--code);
  color: var(--code-ink);
  font-size: 12px;
  line-height: 1.5;
  tab-size: 2;
}

/* Docs & Gallery below workspace */
.docs { width: min(1160px, calc(100% - 36px)); margin: 0 auto; padding: 12px 0 80px; }
h2 {
  margin: 44px 0 10px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--muted);
}
.docs-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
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
.tools p { margin: 2px 0 0; color: var(--muted); font-size: 13.5px; }
.meta { margin: 0 0 12px; color: var(--muted); font-size: 13.5px; }
.meta code { color: var(--ink); font-size: 12.5px; }
.shots, .themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 12px; }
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

@media (max-width: 980px) {
  .workspace { grid-template-columns: 1fr; min-height: auto; }
  .stage { padding: 18px 14px 14px; }
  .stage-canvas img, .stage-canvas svg { max-height: 460px; }
  .inspector {
    position: static;
    max-height: none;
    border-left: 0;
    border-top: 1px solid var(--line);
  }
  .shots, .themes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 720px) {
  .topbar { height: auto; padding: 10px 14px; flex-wrap: wrap; }
  .topbar nav { display: none; }
  .topbar-actions { width: 100%; overflow-x: auto; }
  .docs-grid { grid-template-columns: 1fr; }
  .shots, .themes { grid-template-columns: 1fr; }
  .canvas-hint { display: none; }
}
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-left">
    <a class="brand" href="#studio">code-image</a>
    <nav>
      <a href="#studio">studio</a>
      <a href="#api">api</a>
      <a href="#connect">mcp</a>
      <a href="#tools">tools</a>
      <a href="#scenes">scenes</a>
      <a href="/llms.txt">llms.txt</a>
    </nav>
  </div>
  <div class="topbar-actions">
    <button type="button" class="btn" id="shareBtn">Share</button>
    <button type="button" class="btn" id="copyMcpBtn">MCP JSON</button>
    <button type="button" class="btn" id="copyImgBtn">Copy PNG</button>
    <button type="button" class="btn primary" id="downloadBtn">Download PNG</button>
  </div>
</header>

<section id="studio" class="workspace">
  <div class="canvas-pane" id="canvasPane">
    <div class="canvas-toast" id="canvasToast"></div>
    <div class="stage" id="stage">
      <div class="artboard" id="artboard" tabindex="0" aria-label="Interactive code image canvas — click to edit or paste code">
        <div class="stage-ghost" id="previewGhost" aria-hidden="true"></div>
        <div class="stage-canvas" id="previewCanvas">
          <img id="previewImg" src="/examples/scene-aurora.png" alt="Live code image preview">
        </div>
        <textarea id="directCode" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Edit or paste code directly in the image">${escapeXml(defaultCode)}</textarea>
      </div>
      <div class="stage-error" id="stageError"></div>
    </div>
    <div class="canvas-bar">
      <span id="stageStatus">live · scene:aurora · JetBrains Mono 16px</span>
      <span class="canvas-hint">click code to type · ⌘V / Ctrl+V anywhere to paste · drop a file</span>
      <span id="stageDims">1520×680 (2x export)</span>
    </div>
  </div>

  <aside class="inspector" aria-label="Inspector controls">
    <div class="insp-group">
      <div class="insp-title"><span>Appearance</span></div>
      <div class="field">
        <label for="styleSelect">Theme / Scene</label>
        <div class="style-row">
          <select id="styleSelect">${styleOptions}</select>
          <button type="button" class="icon-btn" id="prevStyleBtn" title="Previous theme or scene">←</button>
          <button type="button" class="icon-btn" id="nextStyleBtn" title="Next theme or scene">→</button>
        </div>
      </div>
      <div class="insp-row">
        <div class="field" id="designField">
          <label for="designSelect">Window Frame</label>
          <select id="designSelect">${designOptions}</select>
        </div>
        <div class="field" id="paletteField">
          <label for="paletteSelect">Syntax Palette</label>
          <select id="paletteSelect">${paletteOverrideOptions}</select>
        </div>
      </div>
      <div class="toggles">
        <label class="toggle"><input type="checkbox" id="darkModeToggle" checked> Dark</label>
        <label class="toggle"><input type="checkbox" id="bgToggle" checked> Backdrop</label>
        <label class="toggle"><input type="checkbox" id="lineNumbersToggle" checked> Line #</label>
      </div>
    </div>

    <div class="insp-group">
      <div class="insp-title"><span>Typography</span></div>
      <div class="insp-row">
        <div class="field">
          <label for="fontSelect">Font</label>
          <select id="fontSelect">${fontOptions}</select>
        </div>
        <div class="field">
          <label for="fontSizeSelect">Size</label>
          <select id="fontSizeSelect">${fontSizeOptions}</select>
        </div>
      </div>
      <div class="field">
        <label for="langSelect">Language</label>
        <select id="langSelect">${langOptions}</select>
      </div>
    </div>

    <div class="insp-group">
      <div class="insp-title"><span>Layout &amp; Export</span></div>
      <div class="insp-row pad-row">
        <div class="field">
          <label>Padding</label>
          <div class="seg-group" id="paddingGroup" role="group" aria-label="Padding">
            ${paddingButtons}
          </div>
        </div>
        <div class="field">
          <label for="scaleSelect">Scale</label>
          <select id="scaleSelect">
            <option value="2" selected>2x</option>
            <option value="4">4x</option>
            <option value="6">6x</option>
          </select>
        </div>
      </div>
      <div class="insp-row">
        <div class="field">
          <label for="titleInput">Window Title</label>
          <input id="titleInput" type="text" value="render.ts" maxlength="80" placeholder="render.ts">
        </div>
        <div class="field">
          <label for="focusInput">Focus Lines</label>
          <input id="focusInput" type="text" value="" placeholder="3,4 or 2-5">
        </div>
      </div>
    </div>

    <div class="insp-group">
      <div class="insp-title"><span>Source Code</span><button type="button" class="icon-btn" id="pasteBtn" style="font-size:11px;padding:2px 8px">Paste</button></div>
      <textarea id="codeInput" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Source code">${escapeXml(defaultCode)}</textarea>
    </div>
  </aside>
</section>

<div class="docs">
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
  const EXT_LANG = {
    ts: "typescript", mts: "typescript", cts: "typescript", tsx: "tsx",
    js: "javascript", mjs: "javascript", cjs: "javascript", jsx: "jsx",
    py: "python", rs: "rust", go: "go", rb: "ruby", php: "php", java: "java",
    kt: "kotlin", swift: "swift", dart: "dart", cs: "csharp", cpp: "cpp", cc: "cpp",
    c: "cpp", h: "cpp", zig: "zig", v: "v", ex: "elixir", exs: "elixir", erl: "erlang",
    gleam: "gleam", hs: "haskell", ml: "ocaml", clj: "clojure", lisp: "lisp", lua: "lua",
    jl: "julia", r: "r", m: "objectivec", scala: "scala", sol: "solidity", move: "move",
    nix: "nix", tf: "hcl", hcl: "hcl", gql: "graphql", graphql: "graphql", prisma: "prisma",
    sql: "sql", sh: "shell", bash: "shell", zsh: "shell", ps1: "powershell",
    html: "html", css: "css", scss: "scss", xml: "xml", svg: "xml", json: "json",
    yml: "yaml", yaml: "yaml", toml: "toml", md: "markdown", diff: "diff", patch: "diff",
    astro: "astro", svelte: "svelte", vue: "vue", erb: "erb", liquid: "liquid", tex: "latex",
    dockerfile: "dockerfile", elm: "elm", cr: "crystal", cedar: "cedar",
  };
  const el = (id) => document.getElementById(id);
  const canvasPane = el("canvasPane");
  const canvasToast = el("canvasToast");
  const stage = el("stage");
  const artboard = el("artboard");
  const previewGhost = el("previewGhost");
  const previewCanvas = el("previewCanvas");
  const directCode = el("directCode");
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
  const paddingGroup = el("paddingGroup");
  const scaleSelect = el("scaleSelect");
  const titleInput = el("titleInput");
  const focusInput = el("focusInput");
  const darkModeToggle = el("darkModeToggle");
  const bgToggle = el("bgToggle");
  const lineNumbersToggle = el("lineNumbersToggle");
  const codeInput = el("codeInput");
  const pasteBtn = el("pasteBtn");
  const downloadBtn = el("downloadBtn");
  const copyImgBtn = el("copyImgBtn");
  const copyMcpBtn = el("copyMcpBtn");
  const shareBtn = el("shareBtn");

  let currentPadding = 64;
  let timer = null;
  let toastTimer = null;
  let loadingTimer = null;
  let inFlight = false;
  let pendingRender = false;
  let pendingMode = "none";
  let prevSvgMarkup = "";
  let activeAnims = [];
  let animGen = 0;
  let ghostSeq = 0;
  let loadedFonts = new Set();

  const setPadding = (val) => {
    const n = Number(val);
    if (!Number.isFinite(n)) return;
    currentPadding = n;
    paddingGroup.querySelectorAll("[data-pad]").forEach((btn) => {
      const on = Number(btn.dataset.pad) === n;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  };

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scopeSvgIds = (markup, prefix) => {
    const ids = new Set();
    for (const m of markup.matchAll(/\\bid="([^"]+)"/g)) ids.add(m[1]);
    if (ids.size === 0) return markup;
    let out = markup;
    for (const id of ids) {
      const next = prefix + id;
      out = out
        .replaceAll('id="' + id + '"', 'id="' + next + '"')
        .replaceAll("url(#" + id + ")", "url(#" + next + ")")
        .replaceAll('href="#' + id + '"', 'href="#' + next + '"');
    }
    return out;
  };

  const showToast = (msg) => {
    canvasToast.textContent = msg;
    canvasToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => canvasToast.classList.remove("show"), 1600);
  };

  const setCode = (next, source) => {
    if (source !== codeInput) codeInput.value = next;
    if (source !== directCode) directCode.value = next;
  };

  const positionDirectEditor = () => {
    const svg = previewCanvas.querySelector("svg");
    if (!svg) return;
    const box = svg.getAttribute("data-code-box");
    const vb = svg.getAttribute("viewBox");
    if (!box || !vb) return;
    const [bx, by, bw, bh] = box.split(",").map(Number);
    const vbParts = vb.split(/\\s+/).map(Number);
    const vbW = vbParts[2] || 1;
    const rect = svg.getBoundingClientRect();
    const artRect = artboard.getBoundingClientRect();
    if (!rect.width) return;
    const scale = rect.width / vbW;
    const offsetX = rect.left - artRect.left;
    const offsetY = rect.top - artRect.top;
    const fs = Number(svg.getAttribute("data-font-size") || 16);
    const lh = Number(svg.getAttribute("data-line-height") || 24);
    const isDark = svg.getAttribute("data-dark") !== "0";
    directCode.classList.toggle("light-caret", !isDark);
    directCode.style.left = (offsetX + bx * scale).toFixed(2) + "px";
    directCode.style.top = (offsetY + by * scale).toFixed(2) + "px";
    directCode.style.width = (bw * scale).toFixed(2) + "px";
    directCode.style.height = (bh * scale).toFixed(2) + "px";
    directCode.style.fontSize = (fs * scale).toFixed(2) + "px";
    directCode.style.lineHeight = (lh * scale).toFixed(2) + "px";
    directCode.style.fontFamily = "'" + (FONT_FAMILIES[fontSelect.value] || "JetBrains Mono") + "', monospace";
  };

  const clearPreviewAnimations = () => {
    for (const a of activeAnims) {
      try { a.cancel(); } catch {}
    }
    activeAnims = [];
    previewGhost.innerHTML = "";
    previewGhost.className = "stage-ghost";
    previewGhost.style.cssText = "";
    artboard.style.width = "";
    artboard.style.height = "";
    previewCanvas.style.cssText = "";
    const cur = previewCanvas.querySelector("svg");
    if (cur) {
      cur.style.width = "";
      cur.style.height = "";
      cur.style.maxWidth = "";
      cur.style.maxHeight = "";
    }
  };

  const animatePreviewSwap = (nextSvg, mode) => {
    const liveArtRect = artboard.getBoundingClientRect();
    const liveSvg = previewCanvas.querySelector("svg");
    const liveSvgRect = liveSvg ? liveSvg.getBoundingClientRect() : liveArtRect;
    const prevMarkup = prevSvgMarkup;
    const gen = ++animGen;

    clearPreviewAnimations();
    previewCanvas.innerHTML = nextSvg;
    prevSvgMarkup = nextSvg;

    const newSvg = previewCanvas.querySelector("svg");
    const toRect = newSvg ? newSvg.getBoundingClientRect() : null;
    const canAnimate =
      mode !== "none" &&
      Boolean(prevMarkup) &&
      Boolean(newSvg) &&
      Boolean(toRect && toRect.width && toRect.height && liveArtRect.width && liveArtRect.height) &&
      typeof artboard.animate === "function" &&
      !prefersReducedMotion();

    if (!canAnimate) {
      positionDirectEditor();
      return;
    }

    const fromW = liveArtRect.width;
    const fromH = liveArtRect.height;
    const toW = toRect.width;
    const toH = toRect.height;
    const sizeChanged = Math.abs(toW - fromW) > 1.5 || Math.abs(toH - fromH) > 1.5;
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

    if (mode === "resize") {
      if (!sizeChanged) {
        positionDirectEditor();
        return;
      }
      newSvg.style.width = toW.toFixed(2) + "px";
      newSvg.style.height = toH.toFixed(2) + "px";
      newSvg.style.maxWidth = "none";
      newSvg.style.maxHeight = "none";
      const resizeAnim = artboard.animate(
        [
          { width: fromW.toFixed(2) + "px", height: fromH.toFixed(2) + "px" },
          { width: toW.toFixed(2) + "px", height: toH.toFixed(2) + "px" },
        ],
        { duration: 170, easing: ease },
      );
      activeAnims = [resizeAnim];
      positionDirectEditor();
      resizeAnim.finished.catch(() => {}).finally(() => {
        if (gen !== animGen) return;
        clearPreviewAnimations();
        positionDirectEditor();
      });
      return;
    }

    // Full studio transition (padding, scene/theme, font, fontSize, darkMode, backdrop, line numbers, paste)
    previewGhost.innerHTML = scopeSvgIds(prevMarkup, "g" + (++ghostSeq) + "_");
    const ghostSvg = previewGhost.querySelector("svg");
    if (!ghostSvg) {
      positionDirectEditor();
      return;
    }

    newSvg.style.width = toW.toFixed(2) + "px";
    newSvg.style.height = toH.toFixed(2) + "px";
    newSvg.style.maxWidth = "none";
    newSvg.style.maxHeight = "none";
    ghostSvg.style.width = liveSvgRect.width.toFixed(2) + "px";
    ghostSvg.style.height = liveSvgRect.height.toFixed(2) + "px";
    ghostSvg.style.maxWidth = "none";
    ghostSvg.style.maxHeight = "none";

    const expanding = toW >= fromW - 1 && toH >= fromH - 1;
    const shrinking = toW <= fromW + 1 && toH <= fromH + 1;
    const anims = [];

    if (sizeChanged) {
      anims.push(
        artboard.animate(
          [
            { width: fromW.toFixed(2) + "px", height: fromH.toFixed(2) + "px" },
            { width: toW.toFixed(2) + "px", height: toH.toFixed(2) + "px" },
          ],
          { duration: 320, easing: ease },
        ),
      );
    }

    if (!sizeChanged || expanding) {
      previewGhost.className = "stage-ghost";
      previewGhost.style.opacity = "1";
      anims.push(
        previewGhost.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 220, easing: ease, fill: "forwards" },
        ),
      );
    } else if (shrinking) {
      previewGhost.className = "stage-ghost behind";
      previewGhost.style.opacity = "1";
      anims.push(
        previewCanvas.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 240, easing: ease },
        ),
      );
    } else {
      previewGhost.className = "stage-ghost";
      previewGhost.style.opacity = "1";
      const sx = (toW / fromW).toFixed(4);
      const sy = (toH / fromH).toFixed(4);
      const ix = (fromW / toW).toFixed(4);
      const iy = (fromH / toH).toFixed(4);
      anims.push(
        previewGhost.animate(
          [
            { opacity: 1, transform: "scale(1, 1)" },
            { opacity: 0, transform: "scale(" + sx + ", " + sy + ")" },
          ],
          { duration: 260, easing: ease, fill: "forwards" },
        ),
      );
      anims.push(
        previewCanvas.animate(
          [
            { transform: "scale(" + ix + ", " + iy + ")" },
            { transform: "scale(1, 1)" },
          ],
          { duration: 320, easing: ease },
        ),
      );
    }

    activeAnims = anims;
    positionDirectEditor();
    Promise.all(anims.map((a) => a.finished.catch(() => {}))).finally(() => {
      if (gen !== animGen) return;
      clearPreviewAnimations();
      positionDirectEditor();
    });
  };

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
      padding: currentPadding,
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
        pad: String(currentPadding),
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
      if (state.pad) setPadding(state.pad);
      if (state.sc) scaleSelect.value = String(state.sc);
      if (typeof state.t === "string") titleInput.value = state.t;
      if (typeof state.hl === "string") focusInput.value = state.hl;
      if (state.dk !== undefined) darkModeToggle.checked = Boolean(state.dk);
      if (state.bg !== undefined) bgToggle.checked = Boolean(state.bg);
      if (state.ln !== undefined) lineNumbersToggle.checked = Boolean(state.ln);
      if (typeof state.c === "string") setCode(state.c);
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

  const renderPreview = async (mode = "full") => {
    if (inFlight) {
      pendingRender = true;
      if (mode === "full" || (mode === "resize" && pendingMode === "none")) pendingMode = mode;
      return;
    }
    inFlight = true;
    pendingRender = false;
    pendingMode = "none";
    syncFieldStates();
    clearTimeout(loadingTimer);
    loadingTimer = setTimeout(() => stage.classList.add("loading"), 180);
    stageError.classList.remove("visible");
    const payload = buildPayload(false);
    const exportScale = Number(scaleSelect.value);
    try {
      const [{ res, body: svg }] = await Promise.all([
        requestRender(payload, { format: "svg" }),
        ensureFontLoaded(payload.font),
      ]);
      animatePreviewSwap(svg, mode);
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
      stageError.textContent = err instanceof Error ? err.message : "Could not reach /api/image.";
      stageError.classList.add("visible");
      stageStatus.textContent = "error";
    } finally {
      inFlight = false;
      clearTimeout(loadingTimer);
      stage.classList.remove("loading");
      if (pendingRender) {
        const nextMode = pendingMode;
        pendingMode = "none";
        renderPreview(nextMode);
      }
    }
  };

  const scheduleRender = (delay = 0, mode = "full") => {
    clearTimeout(timer);
    if (delay <= 0) {
      renderPreview(mode);
    } else {
      timer = setTimeout(() => renderPreview(mode), delay);
    }
  };

  const handleTabKey = (node, e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const start = node.selectionStart;
    const end = node.selectionEnd;
    const next = node.value.slice(0, start) + "  " + node.value.slice(end);
    setCode(next);
    node.selectionStart = node.selectionEnd = start + 2;
    scheduleRender(35, "resize");
  };

  const applyPastedCode = (text, labelPrefix = "Pasted") => {
    const cleaned = text.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");
    if (!cleaned.trim()) return;
    setCode(cleaned);
    const lines = cleaned.split("\\n").length;
    showToast(labelPrefix + " " + lines + (lines === 1 ? " line" : " lines"));
    scheduleRender(0, "full");
  };

  directCode.addEventListener("input", () => {
    setCode(directCode.value, directCode);
    scheduleRender(45, "resize");
  });
  directCode.addEventListener("keydown", (e) => handleTabKey(directCode, e));

  codeInput.addEventListener("input", () => {
    setCode(codeInput.value, codeInput);
    scheduleRender(45, "resize");
  });
  codeInput.addEventListener("keydown", (e) => handleTabKey(codeInput, e));

  // Paste anywhere on the image / page (unless typing inside another input)
  document.addEventListener("paste", (e) => {
    const active = document.activeElement;
    if (active === codeInput || active === directCode || active === titleInput || active === focusInput) return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    applyPastedCode(text);
  });

  // Click on artboard outside directCode focuses the direct editor
  artboard.addEventListener("click", (e) => {
    if (e.target !== directCode) directCode.focus();
  });

  // Quick Paste button in sidebar
  pasteBtn.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) applyPastedCode(text);
    } catch {
      directCode.focus();
      showToast("Press ⌘V / Ctrl+V to paste");
    }
  });

  // Drag and drop a code file directly onto the image canvas
  const setDrag = (on) => canvasPane.classList.toggle("drag-over", on);
  canvasPane.addEventListener("dragover", (e) => { e.preventDefault(); setDrag(true); });
  canvasPane.addEventListener("dragleave", (e) => { if (e.target === canvasPane) setDrag(false); });
  canvasPane.addEventListener("drop", async (e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const text = await file.text();
    titleInput.value = file.name.slice(0, 80);
    const lower = file.name.toLowerCase();
    const ext = lower === "dockerfile" ? "dockerfile" : lower.split(".").pop() || "";
    const lang = EXT_LANG[ext];
    if (lang && langSelect.querySelector('option[value="' + lang + '"]')) langSelect.value = lang;
    applyPastedCode(text, "Loaded " + file.name + " ·");
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => positionDirectEditor());
    ro.observe(previewCanvas);
    ro.observe(artboard);
  }
  window.addEventListener("resize", positionDirectEditor);

  const stepStyle = (delta) => {
    const opts = Array.from(styleSelect.options);
    const idx = opts.findIndex((o) => o.value === styleSelect.value);
    const next = opts[(idx + delta + opts.length) % opts.length];
    if (!next) return;
    styleSelect.value = next.value;
    applyStyleDefaults();
    scheduleRender(0, "full");
  };

  prevStyleBtn.addEventListener("click", () => stepStyle(-1));
  nextStyleBtn.addEventListener("click", () => stepStyle(1));

  styleSelect.addEventListener("change", () => { applyStyleDefaults(); scheduleRender(0, "full"); });
  styleSelect.addEventListener("input", () => { applyStyleDefaults(); scheduleRender(0, "full"); });

  paddingGroup.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pad]");
    if (!btn) return;
    const next = Number(btn.dataset.pad);
    if (next === currentPadding) return;
    setPadding(next);
    scheduleRender(0, "full");
  });

  [fontSelect, fontSizeSelect, langSelect, designSelect, paletteSelect, scaleSelect, darkModeToggle, bgToggle, lineNumbersToggle].forEach((node) => {
    node.addEventListener("change", () => scheduleRender(0, "full"));
    node.addEventListener("input", () => scheduleRender(0, "full"));
  });
  [titleInput, focusInput].forEach((node) => {
    node.addEventListener("input", () => scheduleRender(60, "resize"));
  });

  const flash = (btn, text) => {
    const prev = btn.textContent;
    btn.textContent = text;
    setTimeout(() => { btn.textContent = prev; }, 1300);
  };

  downloadBtn.addEventListener("click", async () => {
    downloadBtn.disabled = true;
    const prev = downloadBtn.textContent;
    downloadBtn.textContent = "Rendering " + scaleSelect.value + "x...";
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-pick-design]").forEach((fig) => {
    fig.addEventListener("click", () => {
      if (styleSelect.value.startsWith("scene:")) styleSelect.value = "theme:tty";
      designSelect.value = fig.dataset.pickDesign;
      scheduleRender(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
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
  renderPreview("none");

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
          if (typeof args.code === "string") setCode(args.code);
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
