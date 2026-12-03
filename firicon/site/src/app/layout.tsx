import type { Metadata, Viewport } from "next";
import { DM_Mono, Quicksand } from "next/font/google";
import "./globals.css";
import { THEME_SCRIPT } from "@/lib/theme.script";

// Quicksand for all text; next/font adds the size-matched "Quicksand Fallback" automatically
const text = Quicksand({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code", display: "swap" });

const title = "Firicon: two-tone SVG icons";
const description = "Browse two-tone icons on one 24px grid. Pick a size and colour, then copy SVG, React, Vue, Svelte or CSS.";
const image = { url: "/og.png", width: 1200, height: 630, alt: "Firicon two-tone icons" };

export const metadata: Metadata = {
  metadataBase: new URL("https://firicon.vercel.app"),
  title,
  description,
  openGraph: { type: "website", url: "/", siteName: "Firicon", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
