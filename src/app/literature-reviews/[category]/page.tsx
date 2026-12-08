import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { literatureReviews } from "@/lib/literature";
import { pageMetadata } from "@/lib/metadata";
import PageShell, { Label, Lede, PageTitle } from "@/components/PageShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return literatureReviews
    .filter((category) => category.papers.length > 0)
    .map((category) => ({ category: category.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: key } = await params;
  const category = literatureReviews.find((c) => c.key === key);
  return category
    ? pageMetadata({ path: `/literature-reviews/${category.key}`, description: category.description })
    : {};
}

export default async function LiteratureCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: key } = await params;
  const category = literatureReviews.find((c) => c.key === key);
  if (!category) notFound();

  return (
    <PageShell back={{ href: "/literature-reviews", label: "Literature Reviews" }}>
      <PageTitle>{category.title}</PageTitle>
      <Lede>{category.lede}</Lede>
      <Label>Table of contents</Label>
      <div className="border-t border-[var(--border)]">
        {category.papers.map((paper) => (
          <Link
            key={paper.slug}
            href={`/literature-reviews/${category.key}/${paper.slug}`}
            className="group flex items-start gap-4 border-b border-[var(--border)] py-3.5"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold underline-offset-2 group-hover:underline">
                {paper.title}
              </span>
              <span className="mt-0.5 block text-xs leading-normal text-[var(--muted)]">
                {[paper.authors, paper.venue, paper.year].join(" · ")}
              </span>
            </span>
            <ArrowRight
              size={14}
              className="mt-[3px] shrink-0 text-[var(--border)] transition-colors group-hover:text-[var(--foreground)]"
            />
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
