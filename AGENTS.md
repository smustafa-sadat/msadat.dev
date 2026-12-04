# msadat.dev

Mustafa Sadat's portfolio and blog. Next.js 16 (App Router, classic SSG) + Tailwind v4, deployed to Cloudflare Workers through OpenNext.

**Read first:** [docs/BRIEF.md](docs/BRIEF.md) (decisions, design system, open items) and [docs/prototype.html](docs/prototype.html) (the original design; the site should still match it).

This Next.js version is newer than most training data. Check `node_modules/next/dist/docs/` or nextjs.org before relying on remembered APIs.

## Commands

| | |
| --- | --- |
| `npm run dev` | Dev server on :3000. Drafts visible, posts manifest watched. |
| `npm run build` | Production Next build (drafts excluded). |
| `npm run preview` | Build for Workers and run it locally in workerd. Use before deploying. |
| `npm run deploy` | Build and deploy to Cloudflare. |
| `npm run check` | Lint + typecheck. |
| `npm run posts` | Regenerate `src/generated/posts.ts` by hand. |

## Where things live

- `src/content/site.ts`: **all copy** (hero, services, work, experience, about, contact, links). Change words here, not in components.
- `src/components/`: one file per section. Only `contact-form`, `theme-toggle`, `work-list` are client components.
- `src/app/`: routes. `blog/` (index + `[slug]`), `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `feed.xml/route.ts`, `contact/thanks` (no-JS form success page), `api/contact/route.ts` (dev only, see below).
- Contact form: `src/components/contact-form.tsx` (UI), `src/lib/contact.ts` (validation shared by browser and server), `src/lib/contact-handler.ts` (the API: checks, rate limit, Resend). `worker.ts` is the Worker entry and calls the handler for `/api/contact`.
- `content/blog/*.mdx`: posts. Frontmatter `title`, `date`, `summary` required; `tags`, `updated`, `draft` optional. Start from `post-template.mdx`.
- `scripts/posts.mjs` → `src/generated/posts.ts` (gitignored). Workers has no filesystem at request time, so post metadata is compiled in. `next.config.ts` runs it for dev and build.
- `src/assets/fonts/`: static Archivo TTFs (Medium, Bold), only for build-time OG images.

## Design rules (from the brief, don't reinvent)

- Tokens in `src/app/globals.css`: `paper`, `ink`, `faint`, `line`, `lapis`, `lapis-soft`, plus `danger` for form errors only. Use them as Tailwind colors (`text-faint`, `border-line`). No new colors without a reason.
- Light/dark: every token is `light-dark(light, dark)`, so components never need theme logic. Default follows the system; the nav toggle (`theme-toggle.tsx`) stores an override in `localStorage.theme` and sets `<html data-theme>`, applied before paint by the inline script in `layout.tsx` (`src/lib/theme.ts`). For one-off differences use the `dark:` variant, which respects both. Text on lapis uses `--on-lapis` (white on light, near-black on dark) for contrast.
- Logo: the `<M/>` mark (lapis brackets, ink M). Paths live in `src/lib/logo.ts`; `<Logo>` (`src/components/logo.tsx`) draws it in the header, `logoMark()` in `src/lib/og.tsx` in the OG and apple icons. `src/app/icon.svg` copies the paths with a heavier stroke for 16px tabs and switches colors with `prefers-color-scheme`. Source file: `docs/logo-source.png`. Don't set the name as a text logo.
- One font: Archivo variable, weight axis only (the width axis was dropped with the old wordmark). Tight tracking on headlines.
- `.shell` = 1060px max width, 28px gutters. Sections are `<Section>`: 1px top line, ~110px vertical padding.
- Minimal, small interactions. Only the hero animates on load. Everything respects `prefers-reduced-motion`.
- Work is expandable rows, never cards.
- Email CTAs are `<EmailLink>`: a "Let's talk" mailto link, not the address and not a copy button. No availability status line. (Both changed at Mustafa's request, 2026-12-04; see the brief's decisions log.)
- Contact form fields are underlines with floating labels, not boxes. The label sits inside the empty field and floats up on focus or input; it's pure CSS (`peer` + `:placeholder-shown`, so inputs need `placeholder=" "`), and works before hydration. It works without JavaScript (plain POST, then `/contact/thanks`); with JavaScript it validates inline and shows the sent state in place. Copy lives in `contact.form` in `site.ts`.

## Copy rules

- Short, plain, confident. No "Hi, I'm a developer 👋".
- No em dashes or double hyphens in site copy (Aseel writing standard). Use a colon, comma or full stop. En dashes are fine in date ranges.
- Facts (titles, dates, employers, projects) come from the CV via the brief. Don't invent new ones; ask.
- Phone number stays off the site. So does the city: location is "Remote" and work places are "Remote". No clock, time zone or UTC offset either.

## Platform constraints (Cloudflare Workers free plan)

- 3 MiB compressed Worker (currently ~1.8 MiB), 10 ms CPU per request. Keep the server bundle lean.
- Everything is prerendered and served from static assets (`open-next.config.ts`), so no ISR/revalidation. The root layout sets `dynamic = "error"`: the build fails if a page uses request-time APIs.
- Cache Components is **off** on purpose. OpenNext doesn't fully support it on Workers yet (unknown `/blog/*` slugs returned 500 in `npm run preview`). Revisit when opennextjs-cloudflare PR #1318 lands.
- No `runtime = "edge"`. No filesystem reads at request time.
- OG images are prerendered at build. Don't add per-request image generation.
- Check `npm run preview` after structural changes: `next dev` doesn't run the Workers runtime.
- `/api/contact` is the only code that runs per request. On Cloudflare, `worker.ts` answers it **before** Next.js: Next 16.5's server crashes on Workers with OpenNext 1.20.x ("Dynamic require of .../functions-config-manifest.json is not supported"), so any route that renders through Next at request time returns 500 there. Keep new runtime endpoints in `worker.ts` + plain `Request → Response` handlers until that is fixed upstream. `src/app/api/contact/route.ts` only exists so `next dev` can use the same handler.
- Contact form config: `RESEND_API_KEY` (secret, required), `CONTACT_FROM`, `CONTACT_TO` (optional). Locally in `.dev.vars` (copy `.dev.vars.example`), in production with `npx wrangler secret put`. Never commit keys. Rate limit binding `CONTACT_RATE_LIMITER` in `wrangler.jsonc` (3 sends per minute per IP).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
