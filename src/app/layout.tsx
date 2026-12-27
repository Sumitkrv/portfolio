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
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={manrope.variable}
    >
      <body
        id="top"
        className="flex min-h-screen flex-col font-sans antialiased"
      >
        <ThemeProvider>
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
