# For AI coding agents — the Upsticks Removals starter

A static website for a moving company on the Service Business Engine
(`@profitstudio/service-business-engine` 1.0.0 from npm, pinned:
`service-business-engine.lock.json`). Vite 8 + React 19 + TypeScript, plain CSS.
The engine's own rules come first — read them in the installed package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Upsticks Removals and its projects are demonstration content; the bundled
   photographs are real stock photographs (Pexels licence, PHOTOS.md), never
   presented as this business's work. Never generate photographs with AI, never
   add a visible stock credit or branding, never pair unrelated photos as a
   before and after. Never present them as real work,
   never invent reviews, ratings, certifications, years in business or
   guarantees. Demo data stays fictional (`.example`, drama-range numbers).
   Removals especially: no insurance amounts or cover claims, no trade-
   association membership (BAR etc. are the owner's to add, CUSTOMIZE.md), no
   "guaranteed" dates or prices, no volumes, crew sizes or hours presented as
   a quotation — the Load Plan is a drawing, and says so.
9. **The form never collects what a remover must not ask first.** Areas and
   postcode districts only (no street address), no inventories or values of
   belongings, no alarm or key-safe codes, no dates the home stands empty, no
   ID or bank details. Do not add such questions.
10. **The Load Plan is computed.** `src/site/load-plan.ts` packs the van from
   fixed lists (no randomness: the build and the browser must draw the same
   SVG). Its home-size and item ids match the `home_size` and `special_items`
   option ids in `src/site/niche.ts`; keep them in step.
6. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
7. **Upgrading the engine** — README "Updating the engine"; always
   `npm run verify:engine` afterwards.
8. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
   uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
   form”). Never load Cloudflare's script yourself; never put the Turnstile
   secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
   `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
