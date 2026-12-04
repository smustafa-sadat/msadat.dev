# msadat.dev — Portfolio Project Brief

Handoff doc for Claude Code. This captures everything decided in the design conversation (Dec 2026). A working HTML prototype exists — [`prototype.html`](./prototype.html) in this folder — treat it as the design source of truth and convert it into the Next.js project described below.

## Who

Mustafa Sadat: remote full-stack engineer. 5+ years web + mobile.
Currently at Aseel (aseelapp.com) building the storefront, AidOS, and React Native apps.
Email: smustafa.sadat8@gmail.com (CV). On the site: hi@msadat.dev (2026-12-04).

## Goal

Personal portfolio + blog at **msadat.dev**, positioned for:
1. New roles (open to work)
2. Freelance clients
3. Personal brand / future side projects (subdomains planned, e.g. platform.msadat.dev)

## Design direction (decided, don't reinvent)

Inspired by clay.global (light palette, big confident headline, short plain copy, generous spacing) plus reference portfolios: sajadevo.com, jmancheta.cloud, saddine.com.

**Design system (already implemented in the prototype):**
- Colors: paper `#fdfdfc`, ink `#201e1a`, faint `#6e6a62`, line `#e8e6e1`, accent lapis blue `#2655c4` (+ soft `#eef2fb`). Dark mode via `prefers-color-scheme` with inverted tokens. Lapis = deliberate nod to Afghanistan (not the overused terracotta).
- Type: **Archivo variable** (Google Fonts, wdth 62–125, wght 100–900). One family: name/logo set ultra-expanded (`wdth 125`, uppercase), everything else normal width. Tight letter-spacing on headlines.
- Layout: max-width 1060px, left-aligned, generous vertical space (~110px section padding), sections divided by 1px lines.
- Copy voice: short, plain, confident. Story-first, no "Hi, I'm a full-stack developer 👋" clichés.

**Signature elements (keep these):**
- Hero headline: "Software that crosses borders." (lapis on "crosses borders")
- ~~Availability status with pulsing green dot: "Open to roles and freelance work"~~ (removed 2026-12-04)
- ~~Copy-email buttons with "Copied" feedback~~ → "Let's talk" buttons that open a mail to Mustafa (2026-12-04)
- Work list = expandable rows (click to reveal description + tech tags), not cards
- Single load animation on hero only; respect `prefers-reduced-motion`

## Site structure (as built in prototype)

1. Sticky nav: "M·Sadat" logo + Work / Experience / About / Contact
2. Hero: status, headline, intro, email + "See my work" CTAs
3. What I do: 4 service blocks (Web applications, Mobile apps, APIs & backends, CMS & commerce)
4. Selected work (6 expandable rows): Aseel App, AidOS, aseelapp.com, Atalan App, EasyCar, MovieList
5. Experience: Aseel (Jan 2023–now), LastWeb (Jan 2020–Nov 2021, remote), BSc CS, Software Engineering (2018–2022)
6. About: story paragraphs + stack groups (Frontend / Backend / Platforms / Languages: English, Dari, Pashto)
7. Contact: "Let's build something that ships." + email copy + GitHub/LinkedIn buttons. In the repo: plus a contact form sent through Resend (2026-12-04)
8. Footer: © 2026 Mustafa Sadat · msadat.dev

All section copy is final-ish draft; content details came from Mustafa's CV.

## Tech stack (decided)

- **Next.js (App Router) + Tailwind CSS**, deployed to **Cloudflare Workers via OpenNext adapter** (`@opennextjs/cloudflare`)
- Scaffold: `npm create cloudflare@latest -- msadat-dev --framework=next --platform=workers`
- Blog: **MDX posts rendered at build time** (SSG) — best SEO, keeps server bundle small. Reserve server-side for things that truly need it (contact form, OG image generation).
- Why Cloudflare over Vercel: unlimited free bandwidth (no pause if a post goes viral), freelance use is fine on free tier, domain/DNS already on Cloudflare. Watch the free-plan limits: 3 MiB compressed Worker size, 10ms CPU/request, 100k requests/day — keep the server bundle lean.
- SEO: Next metadata API, sitemap, robots, OG tags, JSON-LD person schema.

## TODO / open items

- [x] Add real GitHub and LinkedIn URLs
- [ ] Contact form: Mustafa to add a Resend API key, verify msadat.dev in Resend, and set up Email Routing so hi@msadat.dev reaches his inbox (README → Contact form)
- [x] Confirm title presentation: Mustafa chose "Full-Stack Engineer" (2026-12-04)
- [ ] Phone number deliberately left OFF the public site (spam) — only add if Mustafa asks
- [ ] Buy/confirm msadat.dev domain and connect to Cloudflare
- [ ] Convert prototype `index.html` → Next.js components (Nav, Hero, Services, WorkList, Experience, About, Contact, Footer)
- [ ] MDX blog setup (`/blog`, post layout, reading time, OG images)
- [ ] Sitemap + metadata + JSON-LD
- [ ] Connect repo to Cloudflare Workers builds, deploy

## Conversation decisions log

- v1 was a narrow single column — Mustafa said too small; rebuilt at Clay scale (wide, big type, nav, more sections). Current prototype = v2.
- Mustafa explicitly wants: minimal, clean, small interactions, light palette, big headline, short copy, generous spacing.
- Blog + server-side + SEO are planned, which is why static export was rejected in favor of OpenNext on Workers.
- 2026-12-04 (in the repo): GitHub/LinkedIn links added. Light/dark toggle added (follows the system by default). Mustafa removed the "Open to roles and freelance work" status line, and asked that the email buttons read "Let's talk" and open a mail addressed to him instead of copying the address.
- 2026-12-04: Mustafa asked to remove the hiring wording and add a contact form that sends through Resend. The contact section now leads with the form; email, GitHub and LinkedIn stay as small buttons beside it.
- 2026-12-04: Mustafa chose "Full-Stack Engineer" as his title (over "Full-Stack Developer" and "Technical Lead"), and hi@msadat.dev as the public email. It replaces the Gmail address on the site and is both the sender and the recipient of contact form mail.
- 2026-12-04: GitHub and LinkedIn added to the hero as round icon buttons next to the CTAs (also still in Contact, and printed under the email on the CV printout). A GitHub activity section was tried and dropped at Mustafa's request.
- 2026-12-04: Mustafa chose a new logo, the `<M/>` mark ("a self-closing component. You, as a React component."; source in docs/logo-source.png). It replaces the ultra-expanded "M·SADAT" wordmark in the header, the browser tab icon and the share images, and is the iPhone home-screen icon. With no text logo left, the font's width axis was removed (font files 210 KB to 81 KB).
- 2026-12-04: Mustafa merged About into the hero and asked to keep the hero as small as possible: one intro paragraph that folds in a line from the old story, no stack list (the skills stay in JSON-LD only). The About section and its nav link are gone. The blog is called "Blog", not "Writing" (nav, section title, page title, share images), and its nav link always shows; before, it was hidden until a post was published, which looked like it had been removed.
- 2026-12-04: Mustafa asked to remove the city from the site and the repo, and to list work as remote. Location and both jobs read "Remote", the degree shows its field without the university name, the footer is just the domain. JSON-LD no longer has homeLocation or alumniOf.
- 2026-12-04: Mustafa removed the hero meta row (location, live clock, UTC offset) and asked for no time or time zone anywhere. The clock component is deleted.
