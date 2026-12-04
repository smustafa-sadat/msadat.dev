import Link from "next/link";
import { writing } from "@/content/site";
import type { PostMeta } from "@/lib/post-meta";
import { Lede, Section, SectionTitle } from "@/components/section";
import { PostList } from "@/components/post-list";

/** Latest posts on the homepage. Hidden until there is at least one published post. */
export function Writing({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <Section id="writing" className="print:hidden">
      <div className="flex items-baseline justify-between gap-6">
        <SectionTitle id="writing">{writing.title}</SectionTitle>
        <Link
          href="/blog"
          className="shrink-0 text-[15px] text-faint transition-colors hover:text-lapis"
        >
          All posts →
        </Link>
      </div>
      <Lede>{writing.lede}</Lede>
      <PostList posts={posts.slice(0, 3)} />
    </Section>
  );
}
