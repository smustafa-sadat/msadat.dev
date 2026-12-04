import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** A full-width band divided from the one above by a 1px line. */
export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx("border-t border-line py-[88px] md:py-[110px] print:py-8", className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={`${id}-title`}
      className="mb-[18px] text-[clamp(30px,4.5vw,44px)] leading-[1.1] font-bold tracking-[-0.02em]"
    >
      {children}
    </h2>
  );
}

export function Lede({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx("max-w-[52ch] text-[18px] text-faint", className)}>{children}</p>;
}
