import { DESIGN_IDS, LANGUAGE_IDS, SCENES, SCENE_IDS, THEMES, settings } from "./catalog.ts";

const endpoint = "https://code-image.priver.dev/mcp";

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

const callExample = `{
  "code": "export const answer = 42\\n",
  "scene": "pcb",
  "language": "typescript",
  "lineNumbers": true
}`;

const languages = LANGUAGE_IDS.join(", ");
const designs = DESIGN_IDS.join(", ");
const scenes = SCENE_IDS.join(", ");
const sceneCards = SCENES.map(
	(scene) =>
		`<figure><img src="/examples/scene-${scene.id}.png" alt="${scene.name}" loading="lazy" width="1200" height="580"><figcaption><code>${scene.id}</code> — ${scene.name}</figcaption></figure>`,
).join("");
const themeCards = THEMES.map(
	(theme) =>
		`<figure><img src="/examples/${theme.id}.png" alt="${theme.name}" loading="lazy" width="800" height="420"><figcaption><code>${theme.id}</code></figcaption></figure>`,
).join("");

export const homepage = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>code-image</title>
<meta name="description" content="HTTP MCP at ${endpoint}. Source in, PNG out. No token.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23111'/%3E%3Cpath d='M8 12h16M8 16h10M8 20h13' stroke='%23eee' stroke-width='1.5'/%3E%3C/svg%3E">
<style>
:root {
  color-scheme: light dark;
  --bg: #fff;
  --ink: #1a1a1a;
  --muted: #5c5c5c;
  --line: #e4e4e4;
  --code: #141414;
  --code-ink: #f2f2f2;
  --sans: ui-sans-serif, system-ui, sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111;
    --ink: #eee;
    --muted: #9a9a9a;
    --line: #2c2c2c;
    --code: #0c0c0c;
    --code-ink: #eee;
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
code, pre { font-family: var(--mono); }
.wrap { width: min(760px, calc(100% - 32px)); margin: 0 auto; padding: 28px 0 72px; }
h1 { margin: 0; font-family: var(--mono); font-size: 16px; font-weight: 600; }
.lead { margin: 10px 0 0; color: var(--muted); }
.lead a { font-family: var(--mono); font-size: 13px; }
h2 {
  margin: 36px 0 10px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
}
.block { margin: 0 0 18px; }
.block h3 { margin: 0 0 4px; font-family: var(--mono); font-size: 13px; font-weight: 500; }
.block p { margin: 0 0 8px; color: var(--muted); font-size: 14px; }
.snippet { position: relative; }
pre {
  margin: 0;
  padding: 12px 14px;
  overflow: auto;
  border-radius: 6px;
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
.tools p { margin: 2px 0 0; color: var(--muted); }
.meta { margin: 0; color: var(--muted); font-size: 14px; }
.meta code { color: var(--ink); font-size: 13px; }
.shots, .themes { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 12px; }
figure { margin: 0; }
figcaption { margin-top: 6px; font-family: var(--mono); font-size: 12px; color: var(--muted); }
footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; }
footer a { font-family: var(--mono); }
@media (max-width: 640px) {
  .shots, .themes { grid-template-columns: 1fr; }
}
</style>
</head>
<body>
<div class="wrap">
<header>
  <h1>code-image</h1>
  <p class="lead">HTTP MCP. Source in, PNG out. No token.<br><a href="${endpoint}">${endpoint}</a></p>
</header>
<section id="connect">
  <h2>connect</h2>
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
  <div class="block">
    <h3>other clients</h3>
    <p>Streamable HTTP. Accept <code>application/json, text/event-stream</code>.</p>
    <div class="snippet">
      <button type="button" data-copy>copy</button>
      <pre>${endpoint}</pre>
    </div>
  </div>
</section>
<section id="tools">
  <h2>tools</h2>
  <div class="tools">
    <div>
      <code>list_scenes</code>
      <p>${SCENES.length} procedural SVG scenes with bespoke backdrops, card materials, and default palettes.</p>
    </div>
    <div>
      <code>list_themes</code>
      <p>Theme ids, background gradient, light and dark syntax colors.</p>
    </div>
    <div>
      <code>list_settings</code>
      <p>Languages, designs, scenes, padding, scale, defaults, limits.</p>
    </div>
    <div>
      <code>generate_image</code>
      <p>Code in. <code>image/png</code> back. Optional scene, theme, language, design, dark mode, background, padding, line numbers, title, scale, highlighted lines.</p>
    </div>
  </div>
  <p class="meta">Default theme <code>${settings.defaults.theme}</code>, design <code>${settings.defaults.design}</code>. Padding ${settings.padding.join(" ")}. Scale ${settings.scale.join(" ")}. Languages: ${languages}. Limits: ${settings.limits.maxCharacters} characters, ${settings.limits.maxLines} lines, ${settings.limits.maxColumns} columns, ${settings.limits.maxPixels.toLocaleString("en-US")} pixels.</p>
</section>
<section id="scenes">
  <h2>scenes</h2>
  <p class="meta">${SCENES.length} procedural SVG scenes: <code>${scenes}</code></p>
  <div class="themes">${sceneCards}</div>
</section>
<section id="designs">
  <h2>designs</h2>
  <p class="meta"><code>${designs}</code></p>
  <div class="shots">
    <figure>
      <img src="/examples/editor.png" alt="Editor frame" width="960" height="540">
      <figcaption>editor</figcaption>
    </figure>
    <figure>
      <img src="/examples/ghostty.png" alt="Ghostty frame" width="720" height="420">
      <figcaption>ghostty</figcaption>
    </figure>
    <figure>
      <img src="/examples/kitty.png" alt="Kitty frame" width="720" height="420">
      <figcaption>kitty</figcaption>
    </figure>
    <figure>
      <img src="/examples/wezterm.png" alt="WezTerm frame" width="720" height="420">
      <figcaption>wezterm</figcaption>
    </figure>
    <figure>
      <img src="/examples/alacritty.png" alt="Alacritty frame" width="720" height="420">
      <figcaption>alacritty</figcaption>
    </figure>
    <figure>
      <img src="/examples/rust.png" alt="Rust frame" width="720" height="420">
      <figcaption>rust</figcaption>
    </figure>
  </div>
</section>
<section id="themes">
  <h2>themes</h2>
  <p class="meta">${THEMES.length} themes. Same snippet, editor frame, dark mode, background on.</p>
  <div class="themes">${themeCards}</div>
  <div class="block">
    <h3>generate_image</h3>
    <div class="snippet">
      <button type="button" data-copy>copy</button>
      <pre>${callExample}</pre>
    </div>
  </div>
</section>
<footer>
  <a href="${endpoint}">${endpoint}</a>
</footer>
</div>
<script>
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const pre = button.parentElement.querySelector("pre");
    if (!pre) return;
    await navigator.clipboard.writeText(pre.innerText);
    const previous = button.textContent;
    button.textContent = "copied";
    setTimeout(() => {
      button.textContent = previous;
    }, 1200);
  });
});
</script>
</body>
</html>`;
