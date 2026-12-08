import { notFound } from "next/navigation";
import { shelves } from "@/lib/reads";
import { pageMetadata } from "@/lib/metadata";
import PageShell, { Lede, PageTitle } from "@/components/PageShell";
import ShelfSections from "@/components/ShelfSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return shelves.map((shelf) => ({ shelf: shelf.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ shelf: string }> }) {
  const { shelf: slug } = await params;
  const shelf = shelves.find((s) => s.slug === slug);
  return shelf ? pageMetadata({ path: `/reads/${shelf.slug}`, description: shelf.description }) : {};
}

export default async function ShelfPage({ params }: { params: Promise<{ shelf: string }> }) {
  const { shelf: slug } = await params;
  const shelf = shelves.find((s) => s.slug === slug);
  if (!shelf) notFound();

  return (
    <PageShell back={{ href: "/reads", label: "Reads" }}>
      <PageTitle>{shelf.title}</PageTitle>
      <Lede>{shelf.lede}</Lede>
      <ShelfSections sections={shelf.sections} />
    </PageShell>
  );
}
