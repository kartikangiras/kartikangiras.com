import PageShell, { Lede, PageTitle } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell back={{ href: "/", label: "home" }}>
      <PageTitle>Page not found</PageTitle>
      <Lede>There is nothing at this address.</Lede>
    </PageShell>
  );
}
