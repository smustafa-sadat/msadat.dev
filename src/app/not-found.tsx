import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell animate-rise pt-24 pb-[120px] md:pt-[140px]">
      <p className="text-[15px] text-faint tabular-nums">404</p>
      <h1 className="mt-6 mb-8 max-w-[14ch] text-[clamp(46px,8.2vw,104px)] leading-[1.02] font-[750] tracking-[-0.03em]">
        This page didn&apos;t <em className="text-lapis not-italic">make it across.</em>
      </h1>
      <p className="max-w-[52ch] text-[clamp(18px,2.4vw,22px)] leading-[1.55] text-faint">
        The link may be old, or the page may have moved.
      </p>
      <div className="mt-11 flex flex-wrap gap-3.5">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/#work" className="btn">
          See my work
        </Link>
      </div>
    </section>
  );
}
