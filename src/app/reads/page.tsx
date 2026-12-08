import Link from "next/link";
import { readCategories } from "@/lib/reads";
import { pageMetadata } from "@/lib/metadata";
import PageShell, { Lede, PageTitle } from "@/components/PageShell";
import RichText from "@/components/RichText";

export const metadata = pageMetadata({
  path: "/reads",
  description: "What Kartik Angiras reads: courses, papers, books, videos and essays.",
});

const link = "font-semibold underline decoration-1 underline-offset-[3px] hover:decoration-2";

export default function ReadsPage() {
  return (
    <PageShell back={{ href: "/", label: "back" }}>
      <PageTitle>Reads</PageTitle>
      <Lede>A small library of what I&apos;ve read, and what I took from it.</Lede>
      <div className="mt-8">
        {readCategories.map((category) => (
          <p key={category.title} className="mb-3.5 text-base leading-[1.6]">
            {category.href ? (
              <Link href={category.href} className={link}>
                {category.title}
              </Link>
            ) : (
              <strong className="font-semibold">{category.title}</strong>
            )}
            : <RichText linkClassName={link}>{category.description}</RichText>
          </p>
        ))}
      </div>
    </PageShell>
  );
}
