import type { Metadata } from "next";
import type { PostMeta } from "@/lib/post-meta";
import { about, site } from "@/content/site";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export const socialLinks = Object.values(site.social).filter(Boolean);

/**
 * Per-page alternates. Next replaces (not merges) `alternates` between
 * layout and page, so every page sets its canonical and the RSS link together.
 */
export function alternates(path: string): Metadata["alternates"] {
  return {
    canonical: path,
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} · Writing` }],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: site.name,
        url: site.url,
        jobTitle: site.role,
        description: site.description,
        worksFor: { "@type": "Organization", name: "Aseel", url: "https://aseelapp.com" },
        homeLocation: { "@type": "Place", name: site.location },
        knowsLanguage: ["English", "Dari", "Pashto"],
        knowsAbout: about.stack
          .filter((group) => group.label !== "Languages")
          .flatMap((group) => group.items.split(", ")),
        ...(socialLinks.length ? { sameAs: socialLinks } : {}),
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: site.url,
        name: site.name,
        publisher: { "@id": absoluteUrl("/#person") },
      },
    ],
  };
}

export function postJsonLd(post: PostMeta) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
    keywords: post.tags.length ? post.tags.join(", ") : undefined,
    author: { "@type": "Person", name: site.name, url: site.url },
  };
}
