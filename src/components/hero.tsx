import Link from "next/link";
import { hero, site } from "@/content/site";
import { EmailLink } from "@/components/email-link";
import { LocalClock } from "@/components/local-clock";
import { SocialIconLinks, socialLinksText } from "@/components/social-links";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="top-title"
      className="shell animate-rise pt-24 pb-20 md:pt-[140px] md:pb-[120px] print:py-6"
    >
      <h1
        id="top-title"
        className="mb-[34px] max-w-[14ch] text-[clamp(46px,8.2vw,104px)] leading-[1.02] font-[750] tracking-[-0.03em]"
      >
        {hero.headline.lead} <em className="text-lapis not-italic">{hero.headline.accent}</em>
      </h1>

      <p className="max-w-[52ch] text-[clamp(18px,2.4vw,22px)] leading-[1.55] text-faint">
        {hero.intro}
      </p>

      <div className="mt-11 flex flex-wrap items-center gap-3.5 print:hidden">
        <EmailLink />
        <Link href="#work" className="btn">
          See my work
        </Link>
        <SocialIconLinks />
      </div>
      <p className="mt-6 hidden print:block">
        {site.email} · {site.domain}
        <br />
        {socialLinksText()}
      </p>

      <p className="mt-14 flex flex-wrap gap-x-[26px] gap-y-2 text-[15px] text-faint tabular-nums">
        <span>{site.location}</span>
        <LocalClock />
        <span>{site.utcOffset}</span>
      </p>
    </section>
  );
}
