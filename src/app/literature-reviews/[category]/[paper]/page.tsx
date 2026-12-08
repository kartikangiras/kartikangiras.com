import { notFound } from "next/navigation";
import { literatureReviews } from "@/lib/literature";
import { pageMetadata } from "@/lib/metadata";
import ArticleSections from "@/components/ArticleSections";
import PageShell from "@/components/PageShell";

type Params = Promise<{ category: string; paper: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return literatureReviews.flatMap((category) =>
    category.papers.map((paper) => ({ category: category.key, paper: paper.slug })),
  );
}

async function find(params: Params) {
  const { category: key, paper: slug } = await params;
  const category = literatureReviews.find((c) => c.key === key);
  const paper = category?.papers.find((p) => p.slug === slug);
  return category && paper ? { category, paper } : undefined;
}

export async function generateMetadata({ params }: { params: Params }) {
  const found = await find(params);
  if (!found) return {};
  const { category, paper } = found;
  return pageMetadata({
    path: `/literature-reviews/${category.key}/${paper.slug}`,
    description: paper.description,
    type: "article",
  });
}

export default async function PaperReviewPage({ params }: { params: Params }) {
  const found = await find(params);
  if (!found) notFound();
  const { category, paper } = found;
  const sections = paper.citation
    ? [...paper.sections, { heading: "Citation", code: paper.citation }]
    : paper.sections;

  return (
    <PageShell back={{ href: `/literature-reviews/${category.key}`, label: category.title }}>
      <p className="mt-8 mb-2 font-mono text-xs text-[var(--muted)]">
        {[category.title, paper.venue, paper.year].join(" · ")}
      </p>
      <h1 className="text-3xl leading-[1.2] font-semibold tracking-tight text-balance">{paper.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
        {[paper.authors, paper.byline].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{paper.summary}</p>
      <ArticleSections sections={sections} variant="review" />
    </PageShell>
  );
}
