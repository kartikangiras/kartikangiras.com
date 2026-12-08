import { ArrowRight } from "lucide-react";
import { essays } from "@/lib/writing";
import { pageMetadata } from "@/lib/metadata";
import PageShell, { Lede, PageTitle } from "@/components/PageShell";
import SmartLink from "@/components/SmartLink";

export const metadata = pageMetadata({
  path: "/essays",
  description: "Short personal essays by Kartik Angiras.",
});

export default function EssaysPage() {
  return (
    <PageShell back={{ href: "/", label: "back" }}>
      <PageTitle>Essays</PageTitle>
      <Lede>Short personal essays on things I&apos;m thinking about.</Lede>
      {essays.length === 0 ? (
        <p className="mt-10 border-y border-[var(--border)] py-10 text-center text-sm text-[var(--muted)]">
          Essays coming soon.
        </p>
      ) : (
        <div className="mt-10 border-t border-[var(--border)]">
          {essays.map((essay) => (
            <SmartLink
              key={essay.href}
              href={essay.href}
              className="group flex items-baseline gap-4 border-b border-[var(--border)] py-3.5"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm leading-snug font-semibold text-balance underline-offset-2 group-hover:underline">
                  {essay.title}
                </span>
                <span className="mt-0.5 block text-xs text-[var(--muted)]">{essay.venue}</span>
                {essay.summary && (
                  <span className="mt-1.5 block text-sm leading-relaxed">{essay.summary}</span>
                )}
              </span>
              <span className="shrink-0 font-mono text-xs text-[var(--muted)]">{essay.date}</span>
              <ArrowRight
                size={14}
                className="shrink-0 self-center text-[var(--border)] transition-colors group-hover:text-[var(--foreground)]"
              />
            </SmartLink>
          ))}
        </div>
      )}
    </PageShell>
  );
}
