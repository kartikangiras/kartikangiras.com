import { notFound } from "next/navigation";
import { posts } from "@/lib/writing";
import { pageMetadata } from "@/lib/metadata";
import ArticleSections from "@/components/ArticleSections";
import PageShell, { PageTitle } from "@/components/PageShell";
import RichText from "@/components/RichText";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post
    ? pageMetadata({ path: `/writing/${post.slug}`, description: post.description, type: "article" })
    : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PageShell back={{ href: "/", label: "back" }}>
      <PageTitle>{post.title}</PageTitle>
      <p className="mt-3 text-sm text-[var(--muted)]">
        {post.date} · {post.readingTime}
      </p>
      <ArticleSections sections={post.sections} variant="post" />
      {post.note && (
        <p className="mt-8 text-sm text-[var(--muted)]">
          <RichText linkClassName="underline underline-offset-2">{post.note}</RichText>
        </p>
      )}
    </PageShell>
  );
}
