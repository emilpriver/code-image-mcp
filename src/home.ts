import { DESIGN_IDS, LANGUAGE_IDS, THEME_IDS, settings } from "./catalog.ts";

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
  "theme": "hacker",
  "design": "terminal",
  "language": "typescript"
}`;

const themes = THEME_IDS.join(", ");
const languages = LANGUAGE_IDS.join(", ");
const designs = DESIGN_IDS.join(", ");

export const homepage = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Code Image — an MCP for code images</title>
<meta name="description" content="Connect an agent to ${endpoint}. It lists themes and renders source code as a PNG.">
<meta name="theme-color" content="#f7f7f4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#14120b" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2314120b'/%3E%3Cpath d='M9 12h14M9 16h10M9 20h12' stroke='%23f7f7f4' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E">
<style>
:root {
  color-scheme: light dark;
  --bg: #f7f7f4;
  --ink: #14120b;
  --muted: #6f6a60;
  --line: rgba(20, 18, 11, 0.12);
  --card: #fff;
  --soft: rgba(20, 18, 11, 0.04);
  --shadow: 0 30px 80px rgba(20, 18, 11, 0.12);
  --sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --serif: "Iowan Old Style", Palatino, "Palatino Linotype", Georgia, serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #14120b;
    --ink: #f7f7f4;
    --muted: #a39e93;
    --line: rgba(247, 247, 244, 0.14);
    --card: #1c1a16;
    --soft: rgba(247, 247, 244, 0.04);
    --shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
  }
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.5;
}
a { color: inherit; }
img { max-width: 100%; height: auto; display: block; }
button, input { font: inherit; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.wrap { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
nav {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 28px;
  height: 64px;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}
.brand { font-weight: 500; letter-spacing: -0.03em; text-decoration: none; }
.links { display: flex; gap: 22px; font-size: 14px; }
.links a { color: var(--muted); text-decoration: none; }
.links a:hover { color: var(--ink); }
.nav-end { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.endpoint {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  text-decoration: none;
}
.pill, .ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 14px;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  background: transparent;
  color: var(--ink);
}
.pill { background: var(--ink); color: var(--bg); }
.ghost { border-color: var(--line); }
.hero { padding: 88px 0 28px; }
h1 {
  margin: 0;
  max-width: 16ch;
  font-weight: 400;
  font-size: clamp(46px, 6.4vw, 80px);
  letter-spacing: -0.045em;
  line-height: 0.98;
}
.lede {
  max-width: 38rem;
  margin: 22px 0 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.45;
}
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.stage { padding: 28px 0 20px; }
.stage-frame {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 16px;
  align-items: end;
}
.shot {
  margin: 0;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 12px;
  box-shadow: var(--shadow);
}
.shot img { border-radius: 10px; width: 100%; }
.shot figcaption {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 6px 4px;
  font-size: 13px;
  color: var(--muted);
}
.shot strong { color: var(--ink); font-weight: 500; }
section { padding: 84px 0; }
h2 {
  margin: 0 0 12px;
  font-weight: 400;
  font-size: clamp(32px, 4vw, 48px);
  letter-spacing: -0.04em;
  line-height: 1.05;
}
.section-copy { max-width: 38rem; color: var(--muted); margin: 0 0 28px; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 22px;
}
.card h3 { margin: 0 0 8px; font-size: 18px; font-weight: 500; letter-spacing: -0.02em; }
.card p { margin: 0 0 16px; color: var(--muted); font-size: 14px; }
.kicker {
  font-family: var(--serif);
  font-style: italic;
  color: var(--muted);
  margin: 0 0 10px;
}
.snippet { position: relative; }
.snippet pre {
  margin: 0;
  padding: 16px;
  overflow: auto;
  border-radius: 12px;
  background: #14120b;
  color: #f7f7f4;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.snippet button {
  position: absolute;
  top: 10px;
  right: 10px;
  border: 0;
  border-radius: 999px;
  padding: 4px 10px;
  background: #f7f7f4;
  color: #14120b;
  font-size: 12px;
  cursor: pointer;
}
.prompt {
  margin-top: 16px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--soft);
  padding: 22px 24px;
}
.prompt p { margin: 8px 0 0; font-size: 18px; letter-spacing: -0.02em; }
.themes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.tools { display: grid; gap: 0; border-top: 1px solid var(--line); }
.tool {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}
.tool code { font-family: var(--mono); font-size: 14px; }
.tool p { margin: 0; color: var(--muted); }
.spec {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 28px;
}
.spec div {
  border-top: 1px solid var(--line);
  padding-top: 12px;
}
.spec dt { font-size: 13px; color: var(--muted); }
.spec dd { margin: 4px 0 0; letter-spacing: -0.02em; }
.call { margin-top: 22px; }
.names { margin: 18px 0 0; color: var(--muted); font-size: 14px; }
footer {
  border-top: 1px solid var(--line);
  padding: 28px 0 48px;
  color: var(--muted);
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
footer a { color: var(--ink); }
@media (max-width: 900px) {
  .links, .endpoint { display: none; }
  .stage-frame, .grid, .themes, .spec { grid-template-columns: 1fr; }
  .tool { grid-template-columns: 1fr; gap: 6px; }
  .hero { padding-top: 48px; }
  section { padding: 56px 0; }
}
</style>
</head>
<body>
<div class="wrap">
<nav>
  <a class="brand" href="/">Code Image</a>
  <div class="links">
    <a href="#connect">Connect</a>
    <a href="#examples">Examples</a>
    <a href="#tools">Tools</a>
  </div>
  <div class="nav-end">
    <a class="endpoint" href="${endpoint}">${endpoint.replace("https://", "")}</a>
    <a class="pill" href="#connect">Add to your agent</a>
  </div>
</nav>
<header class="hero">
  <p class="kicker">MCP for coding agents</p>
  <h1>Turn source code into an image.</h1>
  <p class="lede">Give your agent one URL. It can list the themes, choose a frame, and hand back a PNG. The endpoint is public. There is no token.</p>
  <div class="actions">
    <a class="pill" href="#connect">Connect</a>
    <a class="ghost" href="#examples">See examples</a>
  </div>
</header>
</div>
<div class="wrap stage">
  <div class="stage-frame">
    <figure class="shot">
      <img src="/examples/editor.png" alt="TypeScript in an editor window on the lilac theme" width="960" height="540">
      <figcaption><strong>Editor</strong><span>lilac</span></figcaption>
    </figure>
    <figure class="shot">
      <img src="/examples/terminal.png" alt="A shell command in a terminal window on the hacker theme" width="720" height="420">
      <figcaption><strong>Terminal</strong><span>hacker</span></figcaption>
    </figure>
    <figure class="shot">
      <img src="/examples/rust.png" alt="Rust source in a rust window on the voltage theme" width="720" height="420">
      <figcaption><strong>Rust</strong><span>voltage</span></figcaption>
    </figure>
  </div>
</div>
<main>
<section id="connect">
  <div class="wrap">
    <h2>Add the URL to your agent.</h2>
    <p class="section-copy">The server speaks MCP over HTTP at <a href="${endpoint}">${endpoint}</a>. Streamable clients should accept <code>application/json, text/event-stream</code>.</p>
    <div class="grid">
      <article class="card">
        <h3>Cursor</h3>
        <p>Put this in <code>.cursor/mcp.json</code> in the project, or in your global MCP config. Then enable the server in Cursor Settings → MCP.</p>
        <div class="snippet">
          <button type="button" data-copy>Copy</button>
          <pre>${cursorConfig}</pre>
        </div>
      </article>
      <article class="card">
        <h3>Claude</h3>
        <p>Add an HTTP server in Claude Code or Claude Desktop. The project file is <code>.mcp.json</code>.</p>
        <div class="snippet">
          <button type="button" data-copy>Copy</button>
          <pre>${claudeConfig}</pre>
        </div>
      </article>
      <article class="card">
        <h3>Any MCP client</h3>
        <p>Use the streamable HTTP transport. No headers, no OAuth. After it connects, the agent sees three tools.</p>
        <div class="snippet">
          <button type="button" data-copy>Copy</button>
          <pre>${endpoint}</pre>
        </div>
      </article>
    </div>
    <div class="prompt">
      <p class="kicker">Ask the agent</p>
      <p>Use the code-image tools. List the themes, then render this function as a PNG with the terminal design and the hacker theme.</p>
    </div>
  </div>
</section>
<section id="examples">
  <div class="wrap">
    <h2>Same code, different themes.</h2>
    <p class="section-copy">Thirty themes. Three frames: editor, terminal, and rust. Dark mode, a background gradient, and 64px of padding are the defaults.</p>
    <div class="themes">
      <figure class="shot"><img src="/examples/iris.png" alt="One line of TypeScript on the iris theme"><figcaption><strong>iris</strong><span>editor</span></figcaption></figure>
      <figure class="shot"><img src="/examples/lagoon.png" alt="One line of TypeScript on the lagoon theme"><figcaption><strong>lagoon</strong><span>editor</span></figcaption></figure>
      <figure class="shot"><img src="/examples/marigold.png" alt="One line of TypeScript on the marigold theme"><figcaption><strong>marigold</strong><span>editor</span></figcaption></figure>
      <figure class="shot"><img src="/examples/glacier.png" alt="One line of TypeScript on the glacier theme"><figcaption><strong>glacier</strong><span>editor</span></figcaption></figure>
      <figure class="shot"><img src="/examples/garnet.png" alt="One line of TypeScript on the garnet theme"><figcaption><strong>garnet</strong><span>editor</span></figcaption></figure>
      <figure class="shot"><img src="/examples/moss.png" alt="One line of TypeScript on the moss theme"><figcaption><strong>moss</strong><span>editor</span></figcaption></figure>
    </div>
    <p class="names">${themes}</p>
    <div class="card call">
      <h3>What <code>generate_image</code> receives</h3>
      <p>The agent sends JSON. The tool returns an image block, <code>image/png</code>, plus a short caption.</p>
      <div class="snippet">
        <button type="button" data-copy>Copy</button>
        <pre>${callExample}</pre>
      </div>
    </div>
  </div>
</section>
<section id="tools">
  <div class="wrap">
    <h2>Three tools.</h2>
    <div class="tools">
      <div class="tool">
        <code>list_themes</code>
        <p>Every theme id, with its background gradient and light and dark syntax colors.</p>
      </div>
      <div class="tool">
        <code>list_settings</code>
        <p>Languages, designs, padding, scale, defaults, and the size limits.</p>
      </div>
      <div class="tool">
        <code>generate_image</code>
        <p>Source code in. A PNG back. Optional theme, language, design, dark mode, background, padding, line numbers, title, scale, and highlighted lines.</p>
      </div>
    </div>
    <dl class="spec">
      <div><dt>Designs</dt><dd>${designs}</dd></div>
      <div><dt>Padding</dt><dd>${settings.padding.join(" · ")}</dd></div>
      <div><dt>Scale</dt><dd>${settings.scale.join(" · ")}</dd></div>
      <div><dt>Default theme</dt><dd>${settings.defaults.theme}</dd></div>
    </dl>
    <p class="names">Languages: ${languages}. Limits: ${settings.limits.maxCharacters} characters, ${settings.limits.maxLines} lines, ${settings.limits.maxColumns} columns, ${settings.limits.maxPixels.toLocaleString("en-US")} pixels.</p>
  </div>
</section>
</main>
<div class="wrap">
<footer>
  <span>Public endpoint. No authentication.</span>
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
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = previous;
    }, 1200);
  });
});
</script>
</body>
</html>`;
