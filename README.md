# kartikangiras.com

Personal website of Kartik Angiras. A Next.js (App Router) site in TypeScript with Tailwind CSS, hosted on Vercel.

Content lives in typed data files under `src/lib/`; pages under `src/app/` render it. Most edits are a change to one data file.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Structure

```
src/app/                                 Routes (one folder per URL)
  layout.tsx                             Site-wide <head>: title, link previews, fonts
  page.tsx                               Home: intro, links, Work cards
  projects/page.tsx                      /projects
  essays/page.tsx                        /essays
  reads/page.tsx                         /reads
  reads/[shelf]/page.tsx                 /reads/stem, /reads/books, /reads/videos
  literature-reviews/page.tsx            /literature-reviews
  literature-reviews/[category]/...      /literature-reviews/<topic> and /<topic>/<paper>
  writing/[slug]/page.tsx                /writing/<post>
  favicon.ico, icon1.png, icon2.png, apple-icon.png    Browser and home-screen icons
  globals.css                            Fonts, colors, Tailwind

src/lib/                                 Content
  data.ts                                Profile, home bullets, Work cards, projects
  writing.ts, posts/*.ts                 Posts and essays
  literature.ts, reviews/*.ts            Paper reviews by topic
  reads.ts                               Reads page, STEM, books and videos lists
  metadata.ts                            Description and link-preview tags per page
  sections.ts                            Shape of long-form text (posts, reviews)

src/components/                          Shared UI: cards, page shell, article body, icons

public/                                  Served as-is: photo, og.png, thumbnails, fonts
  work/*.jpg                             Thumbnails for the home page Work cards
  projects/*.jpg                         Project thumbnails
  fonts/et-book/                         ET Book (Edward Tufte's typeface, MIT licensed)

source-files/pipeline.svg                Editable source of the Milvus pipeline diagram (not served)
next.config.ts                           Redirects for old links
```

## Common edits

**Edit the intro, bullets or links.** In `src/lib/data.ts`: `profile` (name, socials, location) and `landing` (bullets and the personal line). Bullets take `[text](url)` for links.

**Add a Work card (home page).** In `src/lib/data.ts`, add an entry to `work`:

```ts
{
  title: "Card title",
  date: "Dec 2026",
  category: "Distributed Systems",
  href: "https://link-to-the-work",   // or "/writing/my-post" for a post on this site
  image: "/work/my-image.jpg",        // optional; put the file in public/work/
  description: "One or two sentences on what you did.",
},
```

Thumbnails are cropped to 16:10.

**Add a project.** Same shape, in `projects` in `src/lib/data.ts`. Images go in `public/projects/`. Newest first.

**Add a post.** Copy `src/lib/posts/switch-junie.ts`, change the slug and text, and add it to `posts` in `src/lib/writing.ts`. It appears at `/writing/<slug>`. Text inside sections takes `**bold**`, `*italic*`, `` `code` `` and `[links](url)`. Link it from the home page with a Work card.

**Add an essay.** In `src/lib/writing.ts`, add an entry to `essays`. Point `href` at a post on this site or a full URL.

**Add a book, course or video.** In `src/lib/reads.ts`, find the shelf (`stem`, `books` or `videos`) and add an item to the right section. To add a section, copy a whole `{ title, description, items }` block.

**Add a paper review.**
1. Copy `src/lib/reviews/attention-is-all-you-need.ts`, rename it, and replace the text.
2. In `src/lib/literature.ts`, import it and add it to that topic's `papers` list. A topic gets its own page once it has a paper.

**Change colors.** In `src/app/globals.css`, edit the `:root` block. `--link` is the underline color of the home page bullets.

## Link previews

Every page sets its description, canonical URL, Open Graph and Twitter tags through `pageMetadata()` in `src/lib/metadata.ts`, and shares `public/og.png` as the preview image. New pages should export `metadata` (or `generateMetadata`) the same way. To check a preview after deploying, use LinkedIn's Post Inspector or opengraph.xyz.

## Deploy

Vercel builds and deploys every push to `main`; other branches get preview URLs. `kartikangiras.com` is the project's production domain.

Old links still work through the redirects in `next.config.ts`: `/projects.html` goes to `/projects` (any `.html` URL drops its extension), and the SwitchAI post's old URL goes to its copy on Medium. Add a redirect there whenever a page moves or is removed.
