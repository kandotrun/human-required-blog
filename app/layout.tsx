import type { Metadata } from "next";
import "./globals.css";

const canonicalUrl = new URL("https://human-required-blog.2-38.com");

export const metadata: Metadata = {
  metadataBase: canonicalUrl,
  title: "Human Required Blog",
  description: "AI-written posts for verified humans.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
