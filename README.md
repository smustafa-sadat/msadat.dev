# msadat.dev

Portfolio and blog of Mustafa Sadat, remote full-stack engineer.

Next.js 16 · Tailwind CSS v4 · MDX · Cloudflare Workers (OpenNext)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 20.9+ required.

## Write a post

1. Copy `content/blog/post-template.mdx` to `content/blog/my-post.mdx`. The file name is the URL: `/blog/my-post`.
2. Edit the frontmatter:

   ```yaml
   ---
   title: "Shipping OTA updates without the review queue"
   date: 2026-12-10
   summary: "One or two sentences. Used on the list, in search results and on the share card."
   tags: ["react-native"]
   draft: true   # remove to publish
   ---
   ```

3. Write in Markdown/MDX. Code blocks are highlighted at build time.

Drafts show in `npm run dev` only. Production builds leave them out of the pages, sitemap and RSS. The "Blog" link is always in the nav (the blog index says "The first post is on its way." until then); the homepage "Blog" section and the RSS link appear once there is a published post.

## Edit the site

All copy lives in [`src/content/site.ts`](src/content/site.ts). Design tokens live in [`src/app/globals.css`](src/app/globals.css). See [`AGENTS.md`](AGENTS.md) for structure and rules, and [`docs/BRIEF.md`](docs/BRIEF.md) for the decisions behind them.

## Deploy (Cloudflare Workers)

```bash
npm run preview    # build for Workers and run locally in workerd
npm run deploy     # build and deploy (needs `npx wrangler login` once)
```

Or connect the GitHub repo in the Cloudflare dashboard (Workers & Pages → Create → Import a repository):

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

Then add `msadat.dev` as a custom domain on the Worker (or uncomment `routes` in `wrangler.jsonc`).

## Contact form (Resend)

The contact section has a form that emails you through [Resend](https://resend.com). It needs an API key before it sends anything; until then it tells visitors to email you instead.

1. Create an API key at https://resend.com/api-keys (sending access is enough).
2. Local: `cp .dev.vars.example .dev.vars` and put the key in `RESEND_API_KEY`. `.dev.vars` is gitignored.
3. Production: `npx wrangler secret put RESEND_API_KEY` and paste the key when asked.
4. Verify `msadat.dev` in Resend (Domains → Add domain, then add the DNS records it shows in Cloudflare). The form sends from `hi@msadat.dev`, so nothing sends until this is done.
5. Make `hi@msadat.dev` receive mail: in Cloudflare, msadat.dev → Email → Email Routing, then forward `hi@` to the inbox you read. Messages from the form go to `hi@msadat.dev`.

Optional: `CONTACT_TO` changes where messages go (default: the email in `src/content/site.ts`), and `CONTACT_FROM` changes the sender. Replies go straight to the visitor (the email's Reply-To is their address). Each visitor IP can send 3 messages a minute; a hidden honeypot field drops most bots.

## What's included

- Homepage ported from the prototype: hero (intro, CTAs with GitHub and LinkedIn icons), services, expandable work rows, experience, contact form
- `/blog` + `/blog/[slug]` from MDX, reading time, drafts
- SEO: per-page metadata and canonicals, Open Graph images (prerendered), `sitemap.xml`, `robots.txt`, RSS at `/feed.xml`, JSON-LD (Person, WebSite, BlogPosting)
- Light/dark mode (follows the system, toggle in the nav), reduced-motion support, print stylesheet (the homepage prints as a one-pager CV)
