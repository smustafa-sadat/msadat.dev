import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/content/site";

// Where the contact form lands when it is submitted without JavaScript.
export const metadata: Metadata = {
  title: contact.form.sentTitle,
  robots: { index: false },
};

export default function ContactThanks() {
  return (
    <section className="shell animate-rise pt-24 pb-[120px] md:pt-[140px]">
      <h1 className="mb-8 max-w-[14ch] text-[clamp(46px,8.2vw,104px)] leading-[1.02] font-[750] tracking-[-0.03em]">
        Message <em className="text-lapis not-italic">sent.</em>
      </h1>
      <p className="max-w-[52ch] text-[clamp(18px,2.4vw,22px)] leading-[1.55] text-faint">
        {contact.form.sentBody}
      </p>
      <div className="mt-11">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
      </div>
    </section>
  );
}
