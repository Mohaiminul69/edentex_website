import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { WhatsAppCta } from "@/components/site/whatsapp-cta";
import "./globals.css";

/*
 * Gill Sans is a paid Monotype font. Confirm a web licence before going live,
 * or swap this for a free font (Instrument Sans or Cabin are close).
 * Everything reads it through --font-gill / --font-sans-brand, so it's a one-line change.
 */
const gill = localFont({
  src: [
    { path: "../fonts/GillSans-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/GillSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/GillSans-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-gill",
  display: "swap",
});

// next/font/google downloads these at build time and serves them from our own domain.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apparel buying house in Bangladesh | EdenTex Group (ETG)",
  description:
    "EdenTex Group is a buying house in Dhaka. We source knit and woven apparel from partner factories and manage sampling, quality control and export for buyers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Lets Next.js pause smooth scrolling while changing pages, so a new page opens at the very top
      data-scroll-behavior="smooth"
      className={`${gill.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
    >
      {/* Extensions such as ColorZilla add attributes to <body> before React loads;
          this ignores attribute mismatches on <body> only, not on its children. */}
      <body className="min-h-svh overflow-x-clip" suppressHydrationWarning>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppCta />
      </body>
    </html>
  );
}
