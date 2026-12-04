import { logo, logoViewBox } from "@/lib/logo";

/**
 * The <M/> mark. The M takes the text color (ink, or light ink in dark mode);
 * the brackets are lapis. Size it with a height class, e.g. "h-6 w-auto".
 * Decorative by default: label the link or button that wraps it.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={logoViewBox}
      aria-hidden
      className={className}
      fill="none"
      strokeWidth={logo.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke="currentColor">
        {logo.ink.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g className="stroke-lapis">
        {logo.lapis.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
