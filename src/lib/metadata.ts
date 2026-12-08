import type { Metadata } from "next";
import { profile } from "./data";

// Next merges metadata from the layout and the page shallowly, so a page that
// sets its own openGraph or twitter block must repeat the whole block. Every
// page keeps the same title and link-preview image and changes the rest.
// Without a path (the layout's defaults) there is no canonical URL, so a 404
// does not claim to be the home page.
export function pageMetadata({
  path,
  description,
  type = "website",
}: {
  path?: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  return {
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: {
      type,
      siteName: profile.name,
      title: profile.name,
      description,
      url: path,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: profile.socials.twitterHandle,
      title: profile.name,
      description,
      images: ["/og.png"],
    },
  };
}
