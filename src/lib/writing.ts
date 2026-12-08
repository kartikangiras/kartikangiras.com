import type { Section } from "./sections";
import { switchJunie } from "./posts/switch-junie";

// A long-form post hosted on this site at /writing/<slug>.
export type Post = {
  slug: string;
  title: string;
  // Shown under the title, e.g. "December 8, 2026".
  date: string;
  readingTime: string;
  // Used for search results and link previews.
  description: string;
  sections: Section[];
  // Optional line after the post, e.g. "Also published on [Medium](https://...)."
  note?: string;
};

export const posts: Post[] = [switchJunie];

// A short personal essay, listed on /essays. Set href to "/writing/<slug>" for
// one hosted here, or to a full URL for one published elsewhere.
export type Essay = {
  title: string;
  // Where it was published, shown under the title.
  venue: string;
  summary?: string;
  date: string;
  href: string;
};

export const essays: Essay[] = [];
