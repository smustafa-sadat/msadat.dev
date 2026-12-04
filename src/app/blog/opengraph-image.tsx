import { site, writing } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = `${writing.title} by ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function BlogOpenGraphImage() {
  return ogImage({
    label: writing.title,
    title: writing.lede,
    titleSize: 88,
    footer: site.name,
  });
}
