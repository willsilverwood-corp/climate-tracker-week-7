import type { Metadata } from "next";
import { Inter, Source_Sans_3 } from "next/font/google";
import "./globals.css";

// Fonts from the design system (DESIGN.md): Inter for headings and big
// numbers, Source Sans 3 for body text.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

export const metadata: Metadata = {
  title: "London Climate Tracker",
  description: "Is today an outdoor day or an indoor day? Heat, air, rain and views in London, for families planning their visit.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen font-body text-base antialiased">{children}</body>
    </html>
  );
}
