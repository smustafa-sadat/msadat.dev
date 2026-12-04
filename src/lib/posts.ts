import { posts } from "@/generated/posts";
import type { PostMeta } from "@/lib/post-meta";

/**
 * Post metadata comes from a manifest generated at build time from
 * content/blog/*.mdx frontmatter, so nothing here touches the filesystem
 * at request time (Cloudflare Workers has no project files to read).
 */
export const allPosts: PostMeta[] = posts;

export function getPost(slug: string): PostMeta | undefined {
  return allPosts.find((post) => post.slug === slug);
}

/** For generateStaticParams. Pair with `dynamicParams = false` so unknown slugs 404. */
export function postParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-04" → "4 Dec 2026" */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
