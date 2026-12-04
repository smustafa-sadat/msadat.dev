import Link from "next/link";
import type { PostMeta } from "@/lib/post-meta";
import { formatDate } from "@/lib/posts";

/** Date column + title, same rhythm as the Experience rows. */
export function PostList({ posts, headingLevel = 3 }: { posts: PostMeta[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <ol className="mt-10 border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link
            href={`/blog/${post.slug}`}
            className="group grid grid-cols-[170px_1fr] gap-x-10 gap-y-1 py-[30px] max-[620px]:grid-cols-1"
          >
            <time dateTime={post.date} className="pt-1 text-[15px] text-faint tabular-nums">
              {formatDate(post.date)}
            </time>
            <div>
              <Heading className="text-[21px] font-[650] tracking-[-0.01em] transition-colors duration-200 group-hover:text-lapis">
                {post.title}
                {post.draft && (
                  <span className="ml-3 rounded-full bg-lapis-soft px-2.5 py-0.5 align-middle text-[12px] font-medium text-lapis">
                    Draft
                  </span>
                )}
              </Heading>
              <p className="mt-1.5 max-w-[58ch] text-[16px] text-faint">{post.summary}</p>
              <p className="mt-2 text-[14px] text-faint">{post.readingTime} min read</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
