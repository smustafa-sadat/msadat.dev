import { hero, site } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = `${site.name}: ${hero.headline.lead} ${hero.headline.accent}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return ogImage({
    label: "Full-stack engineer",
    title: hero.headline.lead,
    accent: hero.headline.accent,
    footer: site.location,
  });
}
