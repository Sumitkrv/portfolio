import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolio } from "@/data/portfolio";
import { homeTitle, siteRobots } from "@/lib/metadata";
import { resumeHref, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const dmMono = localFont({
  src: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-dm-mono",
  adjustFontFallback: false,
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: homeTitle,
  description: portfolio.description,
  authors: [{ name: portfolio.name }],
  robots: siteRobots,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${manrope.variable} ${dmMono.variable}`}
    >
      <body
        id="top"
        className="flex min-h-screen flex-col font-sans antialiased"
      >
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only z-[60] rounded-md bg-foreground px-4 py-2 font-bold text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Navbar resumeHref={resumeHref} />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
