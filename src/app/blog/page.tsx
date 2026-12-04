import type { Metadata } from "next";
import { site, writing } from "@/content/site";
import { allPosts } from "@/lib/posts";
import { alternates } from "@/lib/seo";
import { Lede } from "@/components/section";
import { PostList } from "@/components/post-list";

export const metadata: Metadata = {
  title: writing.title,
  description: writing.lede,
  alternates: alternates("/blog"),
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/blog",
    title: `${writing.title} · ${site.name}`,
    description: writing.lede,
  },
  twitter: {
    card: "summary_large_image",
    title: `${writing.title} · ${site.name}`,
    description: writing.lede,
  },
};

export default function BlogIndex() {
  return (
    <section aria-labelledby="blog-title" className="shell animate-rise pt-24 pb-[110px] md:pt-[120px]">
      <h1
        id="blog-title"
        className="text-[clamp(46px,8.2vw,104px)] leading-[1.02] font-[750] tracking-[-0.03em]"
      >
        {writing.title}
      </h1>
      <Lede className="mt-6">{writing.lede}</Lede>
      {allPosts.length > 0 ? (
        <PostList posts={allPosts} headingLevel={2} />
      ) : (
        <p className="mt-14 border-t border-line pt-10 text-faint">{writing.empty}</p>
      )}
    </section>
  );
}
