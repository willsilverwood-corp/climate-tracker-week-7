import type { Metadata } from "next";
import { IBM_Plex_Mono, Oswald, Source_Sans_3 } from "next/font/google";
import { Ghosts } from "@/components/Ghosts";
import "./globals.css";

// Fonts from the design system (DESIGN.md): Oswald for headings and big
// numbers, Source Sans 3 for body text, IBM Plex Mono for small labels.
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-plex-mono", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

export const metadata: Metadata = {
  title: "London Climate Tracker",
  description: "Is today an outdoor day or an indoor day? Heat, air, rain and views in London, for families planning their visit.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${oswald.variable} ${sourceSans.variable} ${plexMono.variable}`}>
      <body className="min-h-screen font-body text-base antialiased">
        <Ghosts />
        {children}
      </body>
    </html>
  );
}
