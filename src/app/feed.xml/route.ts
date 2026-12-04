import { site, writing } from "@/content/site";
import { allPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

export const dynamic = "force-static";

/** RSS 2.0 feed of published posts. Built once at build time. */
export function GET() {
  const posts = allPosts.filter((post) => !post.draft);

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.slug}`);
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.summary)}</description>
      <pubDate>${rfc822(post.date)}</pubDate>${post.tags.map((tag) => `\n      <category>${escape(tag)}</category>`).join("")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} · ${writing.title}`)}</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>${escape(writing.lede)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>${posts.length ? `\n    <lastBuildDate>${rfc822(posts[0].updated ?? posts[0].date)}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
