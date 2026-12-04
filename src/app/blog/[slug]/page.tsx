import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { formatDate, getPost, postParams } from "@/lib/posts";
import { alternates, postJsonLd } from "@/lib/seo";
import { EmailLink } from "@/components/email-link";
import { JsonLd } from "@/components/json-ld";

export const generateStaticParams = postParams;
// Only slugs from the manifest exist. Anything else is a 404 without rendering.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: alternates(`/blog/${post.slug}`),
    robots: post.draft ? { index: false } : undefined,
    openGraph: {
      type: "article",
      siteName: site.name,
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Compiled by @next/mdx at build time. The slug is checked against the manifest first.
  const { default: Content } = await import(`../../../../content/blog/${post.slug}.mdx`);

  return (
    <article className="shell pt-16 pb-[110px] md:pt-24">
      <JsonLd data={postJsonLd(post)} />

      <Link
        href="/blog"
        className="text-[15px] text-faint transition-colors hover:text-lapis print:hidden"
      >
        ← Writing
      </Link>

      <header className="mt-10 animate-rise">
        <p className="text-[15px] text-faint tabular-nums">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden> · </span>
          {post.readingTime} min read
          {post.draft && <span className="ml-3 text-lapis">Draft</span>}
        </p>
        <h1 className="mt-4 max-w-[22ch] text-[clamp(36px,5.4vw,60px)] leading-[1.06] font-[720] tracking-[-0.025em] text-balance">
          {post.title}
        </h1>
        <p className="mt-5 max-w-[52ch] text-[clamp(18px,2.2vw,21px)] leading-[1.55] text-faint">
          {post.summary}
        </p>
      </header>

      <div className="max-w-[68ch] text-[18px]">
        <div className="post mt-12 border-t border-line pt-10">
          <Content />
        </div>

        <footer className="mt-20 border-t border-line pt-10 text-[17px] print:hidden">
          <p className="text-[clamp(22px,3vw,28px)] leading-[1.25] font-[650] tracking-[-0.015em]">
            Thanks for reading.
          </p>
          <p className="mt-2 text-faint">If this was useful, my inbox is open.</p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            <EmailLink />
            <Link href="/blog" className="btn">
              More writing
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
