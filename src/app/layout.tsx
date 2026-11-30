import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const head = Bricolage_Grotesque({ variable: "--font-head", subsets: ["latin"] });
const script = Caveat({ variable: "--font-script", subsets: ["latin"] });
const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://finverra.co"),
  title: { default: "FINVERRA Rwanda | Finance with Trust", template: "%s | FINVERRA Rwanda" },
  description: "FINVERRA Rwanda connects entrepreneurs, investment-ready projects and verified investors. Finance with Trust.",
};

export const viewport: Viewport = { themeColor: "#023341" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${script.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:text-teal-900">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
