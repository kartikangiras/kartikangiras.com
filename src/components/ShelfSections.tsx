import type { ShelfSection } from "@/lib/reads";

// The grouped lists on the STEM, Books and Videos pages.
export default function ShelfSections({ sections }: { sections: ShelfSection[] }) {
  return sections.map((section) => (
    <section key={section.title}>
      <h2 className="mt-9 mb-1.5 text-lg font-semibold tracking-[-0.01em]">{section.title}</h2>
      <p className="mb-2.5 text-[15px] leading-[1.6] text-[var(--muted)]">{section.description}</p>
      <ul className="list-disc pl-5 marker:text-[var(--muted)]">
        {section.items.map((item) => (
          <li key={item.title} className="text-[15px] leading-[1.7]">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="underline decoration-1 underline-offset-2 hover:decoration-2"
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}{" "}
            <span className="text-[var(--muted)]">· {item.by}</span>
          </li>
        ))}
      </ul>
    </section>
  ));
}
