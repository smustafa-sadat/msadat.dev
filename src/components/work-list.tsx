"use client";

import { useState } from "react";
import type { WorkItem } from "@/content/site";
import { cx } from "@/lib/cx";

/** Expandable rows, not cards. Each row is a WAI-ARIA disclosure. */
export function WorkList({ items }: { items: WorkItem[] }) {
  return (
    <ul className="mt-10">
      {items.map((item) => (
        <WorkRow key={item.id} item={item} />
      ))}
    </ul>
  );
}

function WorkRow({ item }: { item: WorkItem }) {
  const [open, setOpen] = useState(false);
  const buttonId = `work-${item.id}`;
  const panelId = `work-${item.id}-panel`;

  return (
    <li className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full cursor-pointer items-baseline justify-between gap-5 py-[30px] text-left"
        >
          <span className="text-[clamp(24px,3.4vw,34px)] leading-[1.15] font-[650] tracking-[-0.02em] transition-colors duration-200 group-hover:text-lapis">
            {item.title}
          </span>
          <span className="flex shrink-0 items-center gap-3.5 text-right text-[15px] text-faint">
            {item.kind}
            <PlusIcon open={open} />
          </span>
        </button>
      </h3>

      {/* grid-rows 0fr → 1fr animates to the content's real height, whatever it is. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cx(
          "grid transition-[grid-template-rows] duration-[450ms] ease-out-soft print:grid-rows-[1fr]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-[58ch] text-[16.5px] text-faint">
            {item.description}
            {item.link && (
              <>
                {" "}
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lapis underline decoration-lapis/35 underline-offset-4 transition-colors hover:decoration-lapis"
                >
                  {item.link.label}
                </a>
                .
              </>
            )}
          </p>
          <ul className="flex flex-wrap gap-2 pt-4 pb-[30px]" aria-label="Built with">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-lapis-soft px-3 py-1 text-[13px] leading-normal text-lapis"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

/** A plus that turns into a cross when the row is open. */
function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={cx(
        "relative size-3 transition-transform duration-300 ease-out-soft print:hidden",
        open && "rotate-45",
      )}
    >
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
      <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current" />
    </span>
  );
}
