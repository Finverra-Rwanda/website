import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { PublicOnly } from "@/components/public-only";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// one web font, so the site looks the same on Mac, Windows and phones
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
// italic serif for the few words that deserve emphasis
const accent = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: "italic" });

export const metadata: Metadata = {
  metadataBase: new URL("https://finverra.co"),
  title: { default: "FINVERRA Rwanda | Finance with Trust", template: "%s | FINVERRA Rwanda" },
  description: "FINVERRA Rwanda connects entrepreneurs, investment-ready projects and verified investors. Finance with Trust.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${accent.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <PublicOnly><SiteHeader /></PublicOnly>
        <main id="main" className="flex-1">{children}</main>
        <PublicOnly><SiteFooter /></PublicOnly>
      </body>
    </html>
  );
}
