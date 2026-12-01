# R8 audit fixes

Objective: apply the verified findings of the R8 audits (.reviews/R8-codex.md, R8-agy.md, R8-opencode.md) to make the portfolio faster, more robust, accessible and discoverable, without inventing content.
Branch `feat/r8-audit-fixes`. Delivery `ask-on-risk`. No test runner: checks are `node --check`, Lighthouse via chrome-devtools, and manual behavior checks on localhost (`python -m http.server 8000`).

## Specs

- S1 (L1): "revisar mi portfolio, compararlo con el de los demas, revisar que se puede mejorar en cuanto a atractividad, seo, y muchisimas mas cosas complejas que vas a ir encontrando y te vas a poner a solucionarlo junto a otros agentes"
- S2 (L1): "hazlo que sea el mejor sitio del mundo, utiliza los mejores modelos"
- S3 Constraint: the Worker (`worker/worker.js`) deploys separately and only the owner deploys it. Every `app.js` chat change must keep working against the currently deployed Worker (keep the content-type branch: SSE or buffered JSON). Worker changes must keep the current request/response contract for the current client.
- S4 Constraint: no invented facts. Metrics, testimonials, availability, English level, personal data in the assistant profile, and the CV PDF are owner decisions.
- S5 Constraint: `index.html` and `CNAME` stay at the repo root (GitHub Pages). `.reveal` keeps its IntersectionObserver.

## Tasks

| ID | Specs | Route | Status | Commit |
|----|-------|-------|--------|--------|
| T1 | S1 | inline: langToggle accessible name, llms.txt H1, drop unused Space Grotesk, real Mono weight range | todo | |
| T2 | S1 S3 | inline: responsive portrait (WebP/AVIF + srcset) | todo | |
| T3 | S1 S3 | Herdr pfcx: Worker hardening (R8-01, R8-02 validation only, R8-18 server side, R8-22, R8-27 Vary) | done + verified V3, uncommitted | |
| T4 | S1 S3 | Herdr pfagy: chat client robustness (R8-10, R8-14, R8-15, R8-16, R8-17, R8-18 client, R8-20, R8-21) | todo | |
| T5 | S1 | Herdr (after T4): nav/palette/theme/i18n a11y and contrast (R8-08, R8-09, R8-11, R8-12, R8-13, R8-19) | todo | |
| T6 | S1 S5 | Herdr (after T5): static /es/ page, hreflang, JSON-LD graph, sitemap (R8-06, R8-07) | todo | |
| T7 | S1 S4 | Herdr pfoc: llms.txt in llmstxt.org format (Markdown links), no fact changes | done, uncommitted | |

## Log

- L1 (2026-11-30) user: "Sos un agente orquestador que se va a encargar de revisar mi portfolio, compararlo con el de los demas, revisar que se puede mejorar en cuanto a atractividad, seo, y muchisimas mas cosas complejas que vas a ir encontrando y te vas a poner a solucionarlo junto a otros agentes. Estas en Herdr por lo que puedes levantar subagentes con Codex, Antigravity y Opencode para seguir analizando o trabajando tu dirigiendolos y en conjunto para lograr hacer de este sitio el mejor, revisa a fondo todos los detalles y hazlo que sea el mejor sitio del mundo, utiliza los mejores modelos"
- L2 Fleet: pfcx Codex gpt-6.2-astra high (wC:p5), pfagy agy gemini-4-neon-xhigh (wC:p6), pfoc OpenCode DeepSeek V4.1 Flash (wC:p7).
- L3 Baseline (live, Lighthouse mobile): a11y 100, BP 100, SEO 100, agentic 67 (langToggle label mismatch, llms.txt no H1). Trace Slow 4G + 4x CPU: LCP 2566 ms, render delay 2000 ms, CLS 0.
- L4 Verified live: Cloudflare managed robots.txt prepends a block of AI *training* crawlers; origin robots.txt is still served after it. Cloudflare Email Obfuscation rewrites the mailto. Both are dashboard settings (owner decision).
- L6 T1 done inline (staged, not committed: GPG pinentry timed out, needs owner). Verified: JetBrains Mono wght axis 400-800 via fontTools; Space Grotesk unused by the page but still used by assets/og/og-image.html, so the file stays. Lighthouse llms-txt failure is "no links", not H1.
- L7 T2 done inline (staged): portrait 131 KB JPEG -> 96/144/216w AVIF+WebP (3.4-14 KB) + 216w JPEG fallback; verified on localhost 390px DPR3: currentSrc profile-216.avif, box 56x70.
- L8 T3 review: Codex replaced DEFAULT_MODEL and hard-coded a 2-model allowlist (silent product change that kills the client's model picker) and changed the error shape to a string (my prompt error; client reads error.message). Sent T3b: restore default and {error:{message}}, make allowlist an optional env.ALLOWED_MODELS knob.
- L9 Herdr note: in Git Bash, slash commands sent via `herdr agent prompt` get path-converted; use MSYS_NO_PATHCONV=1.
- L10 T3b done (pfcx): DEFAULT_MODEL restored, `{error:{message}}` restored, optional env.ALLOWED_MODELS knob. Risk: item 2 (security) + item 3 (client contract).
- L11 V3 independent verifier (pfoc, did not write the change): PASS 18/18 assertions, 10/10 items; SSE byte-identical passthrough, CORS preflight, 403/400/413/404/405/502/504, model fallback, max_tokens cap 1024, system prompt unchanged, API key never in responses. Report .reviews/V3-worker-verify.md. Deploy-time notes for owner: www origin redirect, optional RATE_LIMITER binding.
- L12 T7 done (pfoc), verified: word-set diff vs HEAD lost nothing, only the CV link added; 8 Markdown links.
- L13 T4 done (pfagy, gemini-4-neon-xhigh), ~844 changed lines in app.js. Orchestrator browser checks on localhost with mocked Worker: CRLF SSE split across chunks -> "Hola mundo"; catalog failure -> Retry shown, draft kept, refetch on retry; triple send -> one user turn; Clear mid-stream discards late tokens; old-Worker buffered JSON path renders Markdown once deps loaded (first-reply plain text is the pre-existing lazy-deps fallback); request body shape unchanged; .reveal keeps IntersectionObserver; zero console errors/warnings. Risk: item 4 (async ordering) -> V4 independent verifier (pfcx).
- L14 Codex `/new` moved its session into its own detached worktree (~/.codex/worktrees/8345/portfolio) that cannot see uncommitted work; restarted pfcx instead. Clean up that worktree at close.
- L15 404.html light badge: accent 4.01:1 on tint -> --accent-ink #a4360d 5.39:1 (computed), dark unchanged.
- L16 V4 (pfcx, independent): FAIL 3 blockers; parser PASS on 223 split positions across LF/CRLF/CR. Accepted B1 (send uses a second textarea read after await) and B2 (non-string delta.content accepted as complete truncated answer). Rejected B3: scrolling to the visitor's own message on explicit Send is intended chat UX; R8-20 is about not dragging the reader during streaming, which passes. One correction batch T4b sent to the writer (pfagy); recheck limited to B1/B2.
- L5 Owner decisions pending: Cloudflare AI-crawler policy and email obfuscation; Worker deploy (and moving off `prueba.` workers.dev); CV PDF corrections; facts/metrics for copy; assistant profile personal data; big features (case-study pages, /notes/, interactive FIG 01, RAG assistant).
