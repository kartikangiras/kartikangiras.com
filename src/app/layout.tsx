import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { profile } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

// Every page uses the same title. Pages set their own description and URL with
// pageMetadata; icons come from favicon.ico, icon*.png and apple-icon.png here.
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: profile.name,
  authors: [{ name: profile.name }],
  ...pageMetadata({ description: profile.description }),
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The @font-face rules sit in the built stylesheet, so without a preload the
  // browser finds the fonts late and paints the fallback serif first.
  for (const face of ["roman-line-figures", "bold-line-figures"])
    preload(`/fonts/et-book/et-book-${face}.woff`, {
      as: "font",
      type: "font/woff",
      crossOrigin: "anonymous",
    });
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
