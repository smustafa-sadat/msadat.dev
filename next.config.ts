import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import createMDX from "@next/mdx";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { generatePosts, watchPosts } from "./scripts/posts.mjs";

// Cache Components is deliberately off. The site is fully static, and OpenNext's Workers
// adapter doesn't fully support it yet (unknown /blog slugs returned 500 instead of 404).
// Revisit when https://github.com/opennextjs/opennextjs-cloudflare/pull/1318 ships.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

// MDX is compiled to JS at build time. Plugins are named as strings so Turbopack can load them.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-pretty-code",
        { theme: { light: "github-light", dark: "github-dark-dimmed" }, keepBackground: false },
      ],
    ],
  },
});

export default async function config(phase: string): Promise<NextConfig> {
  // Post metadata manifest: watched in dev (drafts included), built once for production.
  if (phase === PHASE_DEVELOPMENT_SERVER) await watchPosts();
  if (phase === PHASE_PRODUCTION_BUILD) {
    await generatePosts({ drafts: process.env.SHOW_DRAFTS === "1" });
  }
  return withMDX(nextConfig);
}

// Exposes Cloudflare bindings to `next dev`. `npm run preview` runs the real Workers runtime.
initOpenNextCloudflareForDev();
