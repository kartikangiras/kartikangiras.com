import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { literatureReviews } from "@/lib/literature";
import { pageMetadata } from "@/lib/metadata";
import PageShell, { Label, Lede, PageTitle } from "@/components/PageShell";

export const metadata = pageMetadata({
  path: "/literature-reviews",
  description: "Literature reviews of research papers by Kartik Angiras.",
});

export default function LiteratureReviewsPage() {
  return (
    <PageShell back={{ href: "/reads", label: "Reads" }}>
      <PageTitle>Literature Reviews</PageTitle>
      <Lede>
        Papers I&apos;ve read across distributed systems, applied ML and AI safety, with notes on each.
      </Lede>
      <Label>Table of contents</Label>
      <div className="border-t border-[var(--border)]">
        {literatureReviews.map((category) => {
          const count = category.papers.length;
          const row = (
            <>
              <span className="min-w-0 flex-1 text-sm underline-offset-2 group-hover:underline">
                {category.title}
              </span>
              <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                {count} {count === 1 ? "paper" : "papers"}
              </span>
              <ArrowRight
                size={14}
                className="shrink-0 self-center text-[var(--border)] transition-colors group-hover:text-[var(--foreground)]"
              />
            </>
          );
          const className = "flex items-baseline gap-4 border-b border-[var(--border)] py-3.5";
          // A topic gets its own page, and a hover state, once it has a review.
          return count > 0 ? (
            <Link
              key={category.key}
              href={`/literature-reviews/${category.key}`}
              className={`group ${className}`}
            >
              {row}
            </Link>
          ) : (
            <div key={category.key} className={className}>
              {row}
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
