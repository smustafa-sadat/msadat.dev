/**
 * The <M/> mark: "a self-closing component. You, as a React component."
 * Traced from Mustafa's logo file (docs/logo-source.png): one round-capped stroke,
 * lapis brackets around an ink M (bar, V, bar). Colors are the site's lapis and ink tokens.
 *
 * Used by src/components/logo.tsx (header), src/lib/og.tsx (share images) and
 * src/app/apple-icon.tsx. src/app/icon.svg (browser tab) repeats these paths by hand,
 * with a heavier stroke so it reads at 16px; keep them in step.
 */
export const logo = {
  width: 229,
  height: 86,
  stroke: 15,
  /** The M: bar, V, bar. */
  ink: ["M54.5 7.5V78.5", "M77.3 10.5L99.5 66L121.7 10.5", "M144.5 7.5V78.5"],
  /** The brackets: "<" and "/>". */
  lapis: ["M31 13.5L7.5 43L31 72.5", "M164.9 72.5L186.6 13.5", "M198 13.5L221.5 43L198 72.5"],
} as const;

export const logoViewBox = `0 0 ${logo.width} ${logo.height}`;
