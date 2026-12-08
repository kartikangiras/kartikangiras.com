import { projects } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import CardGrid from "@/components/CardGrid";
import PageShell, { Lede, PageTitle } from "@/components/PageShell";

export const metadata = pageMetadata({
  path: "/projects",
  description: "Projects by Kartik Angiras: Sindarin, DeVries, Mordor and Tripwire.",
});

export default function ProjectsPage() {
  return (
    <PageShell back={{ href: "/", label: "back" }}>
      <PageTitle>Projects</PageTitle>
      <Lede>Things I&apos;ve built, mostly around AI safety and applied machine learning.</Lede>
      <CardGrid cards={projects} className="mt-10 grid-cols-1 min-[561px]:grid-cols-2" />
    </PageShell>
  );
}
