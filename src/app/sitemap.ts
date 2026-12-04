import type { MetadataRoute } from "next";
import { allPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = allPosts.filter((post) => !post.draft);

  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...(posts.length
      ? [
          {
            url: absoluteUrl("/blog"),
            lastModified: posts[0].updated ?? posts[0].date,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
