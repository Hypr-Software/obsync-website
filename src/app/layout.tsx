import "./globals.css";

import { Noto_Sans, Playfair_Display } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { metadataBase } from "@/lib/metadata";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";

const playfairDisplayHeading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase,
  applicationName: site.name,
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "obsidian sync android",
    "obsidian git android",
    "sync obsidian vault",
    "obsidian github sync",
    "obsidian sync alternative",
  ],
  openGraph: { siteName: site.name, type: "website", description: site.description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark font-sans",
        notoSans.variable,
        playfairDisplayHeading.variable,
        "min-h-screen bg-background font-sans text-foreground antialiased",
      )}
    >
      <body className="bg-black">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
