import { site, writing } from "@/content/site";
import { formatDate, getPost, postParams } from "@/lib/posts";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = `Post by ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export const generateStaticParams = postParams;

export default async function PostOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  const title = post?.title ?? writing.title;

  return ogImage({
    label: writing.title,
    title,
    titleSize: title.length > 60 ? 64 : title.length > 32 ? 78 : 96,
    footer: post ? `${formatDate(post.date)} · ${post.readingTime} min read` : site.name,
  });
}
