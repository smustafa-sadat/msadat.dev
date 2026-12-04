import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { logo, logoViewBox } from "@/lib/logo";

/**
 * Shared 1200×630 Open Graph card. Every OG route is prerendered at build time,
 * so fonts are read from disk here and nothing renders on the Worker per request.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export const colors = {
  paper: "#fdfdfc",
  ink: "#201e1a",
  faint: "#6e6a62",
  line: "#e8e6e1",
  lapis: "#2655c4",
};

function font(file: string) {
  return readFileSync(path.join(process.cwd(), "src/assets/fonts", file));
}

function fonts() {
  return [
    { name: "Archivo", data: font("Archivo-Medium.ttf"), weight: 500 as const, style: "normal" as const },
    { name: "Archivo", data: font("Archivo-Bold.ttf"), weight: 700 as const, style: "normal" as const },
  ];
}

/** The <M/> mark with fixed colors, for Satori (no CSS variables here). */
export function logoMark(width: number) {
  return (
    <svg
      width={width}
      height={(width * logo.height) / logo.width}
      viewBox={logoViewBox}
      fill="none"
      strokeWidth={logo.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke={colors.ink}>
        {logo.ink.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g stroke={colors.lapis}>
        {logo.lapis.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

const words = (text = "") => text.split(/\s+/).filter(Boolean);

type OgCardProps = {
  /** Top-right label. */
  label: string;
  title: string;
  /** Part of the title set in lapis, appended after `title`. */
  accent?: string;
  titleSize?: number;
  footer: string;
};

export function ogImage({ label, title, accent, titleSize = 104, footer }: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background: colors.paper,
          color: colors.ink,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {logoMark(104)}
          <div style={{ display: "flex", fontSize: 25, fontWeight: 500, color: colors.faint }}>
            {label}
          </div>
        </div>

        {/* One flex item per word: Satori won't wrap text that spans nested elements. */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            maxWidth: 1000,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: titleSize * -0.03,
          }}
        >
          {[
            ...words(title).map((word) => ({ word, accent: false })),
            ...words(accent).map((word) => ({ word, accent: true })),
          ].map(({ word, accent: isAccent }, index) => (
            <span
              key={index}
              style={{ marginRight: titleSize * 0.24, color: isAccent ? colors.lapis : colors.ink }}
            >
              {word}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 26,
            borderTop: `1.5px solid ${colors.line}`,
            fontSize: 25,
            fontWeight: 500,
            color: colors.faint,
          }}
        >
          <span>{footer}</span>
          <span>{site.domain}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts() },
  );
}
