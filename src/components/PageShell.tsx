import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Footer from "./Footer";

// The narrow column every page except the home page uses: a back link on top,
// the page, then the footer.
export default function PageShell({
  back,
  children,
}: {
  back: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl pt-14 pr-[max(24px,env(safe-area-inset-right,0px))] pl-[max(24px,env(safe-area-inset-left,0px))]">
      <Link
        href={back.href}
        className="inline-flex items-center gap-1 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
      >
        <ArrowLeft size={12} />
        {back.label}
      </Link>
      {children}
      <Footer />
    </main>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="mt-8 text-3xl leading-[1.2] font-semibold tracking-tight">{children}</h1>;
}

export function Lede({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{children}</p>;
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mt-12 mb-4 font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
      {children}
    </p>
  );
}
