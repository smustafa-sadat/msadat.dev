import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/content/site";
import { allPosts } from "@/lib/posts";
import { themeColors, themeScript } from "@/lib/theme";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import "./globals.css";

// One family. Variable weight plus the width axis, so the logo can go ultra-expanded.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// The whole site must prerender: the build fails if anything uses request-time APIs.
// This keeps every request on Workers to a static-asset read (free plan: 10 ms CPU).
export const dynamic = "error";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const hasPosts = allPosts.length > 0;

  return (
    // suppressHydrationWarning: the theme script may add data-theme before React hydrates.
    <html
      lang="en"
      className={archivo.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Nav showWriting={hasPosts} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer showFeed={hasPosts} />
      </body>
    </html>
  );
}
