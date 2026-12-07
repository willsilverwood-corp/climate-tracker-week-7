import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "London Climate Tracker",
  description: "Today's heat, air and rain in London, for families planning their day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
