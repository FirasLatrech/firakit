import type { Metadata, Viewport } from "next";
import { DM_Mono, Quicksand } from "next/font/google";
import "./globals.css";
import { THEME_SCRIPT } from "@/lib/theme.script";

// Quicksand for all text; next/font adds the size-matched "Quicksand Fallback" automatically
const text = Quicksand({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code", display: "swap" });

export const metadata: Metadata = {
  title: "Firicon: two-tone SVG icons",
  description: "Browse two-tone icons on one 24px grid. Pick a size and colour, then copy SVG, React, Vue, Svelte or CSS.",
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
