<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# This site

- Hosted on Vercel. Every page is prerendered; dynamic routes list their pages in `generateStaticParams` and set `dynamicParams = false`, so unknown slugs 404.
- When a page moves or is removed, add a redirect in `next.config.ts` so old links keep working.
- Content lives in `src/lib/`; pages in `src/app/` render it. See README.md for where each kind of edit goes.
- Run `npm run lint` and `npm run build` before committing.
