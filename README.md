# constantinoferrucci.com.ar

Personal portfolio of Constantino Ferrucci — Senior GenAI Engineer
(contractor via TCS, working with Apple). Static site on GitHub Pages,
with a Cloudflare Worker backing the in-page AI assistant.

Live: <https://constantinoferrucci.com.ar/>

## Structure

```
.
├── index.html                 English page markup (must stay at the repo root)
├── es/index.html              Spanish page, generated: do not edit by hand
├── scripts/build-es.mjs       Generates es/index.html and sitemap.xml
├── projects/datagentra/       Case study (static, EN); es/projects/datagentra/ is its ES twin
├── CNAME                      Custom domain for GitHub Pages
├── 404.html                   Standalone not-found page (inline styles only)
├── sitemap.xml / robots.txt   SEO: EN + ES URLs with hreflang, sitemap pointer
├── llms.txt                   Plain-text profile for LLM consumers
├── assets/
│   ├── css/styles.css         All styles: theme tokens, layout, components
│   ├── js/app.js              i18n (ES table), theme, chat client, animations
│   ├── img/profile-*.avif|webp|jpg  Responsive hero portrait (profile.jpg: original)
│   ├── fonts/                 Self-hosted variable fonts (latin subset)
│   ├── cv/                    Downloadable CV
│   └── og/                    Social preview image + the page that renders it
├── tests/worker.test.mjs      Worker tests: node --test tests/worker.test.mjs
└── worker/worker.js           Cloudflare Worker: /models, /chat and /contact endpoints
```

`index.html` and `CNAME` live at the root because GitHub Pages serves the
site from there. `worker/` deploys separately to Cloudflare — do not touch
it for site-only changes.

## Design and content

The site uses the blueprint design: hairline strokes, mono figure labels and
schematic diagrams on a paper-like base, in both light and dark themes. The
hero carries the portrait, role and current facts next to FIG 01, a reference
agent architecture (LangGraph supervisor, retrieval/data/tool agents over A2A
and MCP, an AutoGen review loop, and an OpenTelemetry feedback loop).

Sections run in this order: hero (portrait, role, sentence, facts, CTAs,
FIG 01) → About + What I do (three pillars, each with Evidence links) →
Projects → Experience and education → Stack → Ask my assistant → Contact.
Projects are four schematics — Datagentra (flagship), SynergyX-AI,
fastapi-fastmcp-autogen and the dog breed recognition pipeline — followed by
an archive strip of other repositories.

All body copy is bilingual, and each language has its own URL: `/` (English)
and `/es/` (Spanish) with reciprocal `hreflang` links. English is in
`index.html`; every translatable node carries a `data-i18n` key, and Spanish
lives in the `ES` table in `app.js`. `scripts/build-es.mjs` pre-renders that
table into `es/index.html` (head metadata comes from the `meta.*` keys). The
EN/ES toggle stores the choice and navigates to the other URL; the English
page sends readers who chose Spanish (or whose browser is Spanish on a first
visit) to `/es/` before first paint. The in-page assistant talks to the
Cloudflare Worker (`/models`, `/chat` and `/contact`), streams responses, and falls back
to buffered JSON when streaming is unavailable.

## Local development

No build step and no dependencies — plain HTML, CSS and JS:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>. Both pages stay readable with
JavaScript disabled.

After changing `index.html` or the `ES` table in `app.js`, regenerate the
Spanish page and commit it with the change (Node 18+, no dependencies):

```bash
node scripts/build-es.mjs
```

It fails if any `data-i18n` key used in `index.html` is missing from `ES`.

## Conventions

- **Styles** live only in `assets/css/styles.css`. Light is the base layer;
  dark comes from `prefers-color-scheme` plus an explicit `[data-theme]`
  override, so both paths stay in sync. Tokens first (`--font-mono` for
  mono), no magic numbers, `prefers-reduced-motion` respected.
- **Scripts** live in `assets/js/app.js`, loaded at the end of `<body>`;
  `assets/js/analytics.js` only measures visits. Chat markdown deps (marked + DOMPurify) load lazily on first
  chat intent via `ensureChatDeps()`; rendering falls back to escaped
  plain text until they arrive.
- **Copy honesty:** contractor wording everywhere ("contractor via TCS",
  never Apple FTE); project claims limited to what the repos show.
- **Fonts are self-hosted.** One variable `.woff2` per family, no
  `unicode-range` (single local file: it saves nothing). Max 3 preloads.

## Analytics

`assets/js/analytics.js` loads a self-hosted Umami from `/stats/`, which only the
home lab server provides: on the GitHub Pages fallback nothing is measured and
the site works the same. It uses no cookies, respects "Do Not Track", and never
sends what a visitor writes (assistant conversations are stored separately, see below). It runs only on `constantinoferrucci.com.ar`.

| Event | When | Data |
|---|---|---|
| `section-view`, `section-read`, `section-long-read` | A section was at mid-screen for 1, 10 or 30 seconds in total | `section`, `lang` |
| `item-view`, `item-read`, `item-long-read` | The same for each project and job | `item`, `lang` |
| `click` | Any link or button | `target`, `section`, `lang` |
| `assistant-question` | A question was sent to the assistant | `lang` |
| `contact-sent` | A contact message was delivered | `source`, `lang` |

Open the site once with `?stats=off` to stop counting a browser, `?stats=on` to undo it.

## Stored conversations

The assistant's conversations are stored to improve it, and the notice above the
chat says so. Each turn keeps the question, the reply, the model and its usage.

- Email addresses and contact drafts are removed before storing. No IP address,
  location or account is kept, and the Worker's invocation logs stay off. A random id, held in memory until
  the page closes or the chat is cleared, groups the turns of one chat.
- The Worker stores a turn only when the page sends that id. With "Do Not Track"
  or `?stats=off` it does not.
- Turns are encrypted in the Worker with a public key; the private key is not in
  Cloudflare. A private server collects and deletes them.
- Change the notice (`chat.notice`, in both languages) before changing what is stored.

## Deployment

- **Site** — the home lab server checks `main` every two minutes and publishes
  it through a Cloudflare Tunnel. GitHub Pages still builds every push and is the
  manual fallback; keep the `CNAME` file.
- **Worker** — deployed separately to Cloudflare; the frontend reaches it
  through `WORKER_URL` in `assets/js/app.js` and tolerates pre-streaming
  Workers by branching on the response `content-type`.
  It needs two bindings: `OPENROUTER_API_KEY`, stored as a secret, and
  `RATE_LIMITER`, set to 10 chat requests per minute per IP address. Without
  `RATE_LIMITER` the chat still works but has no limit, so keep it when
  redeploying. `ALLOWED_MODELS` is optional. `CHATS` (D1) and `CHATS_KEY` (RSA
  public key) store conversations; without them nothing is stored.
- **Contact messages** — `POST /contact` emails the owner. It needs
  `CONTACT_EMAIL`, a `send_email` binding pinned to the owner's address, and
  `CONTACT_LIMITER`, set to 3 messages per minute per IP address. The assistant
  only drafts a message; the visitor reviews and sends it.
