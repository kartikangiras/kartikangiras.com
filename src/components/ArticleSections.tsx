import type { Section } from "@/lib/sections";
import RichText from "./RichText";

// Type scale for each kind of long-form page: posts read larger than reviews.
const STYLES = {
  post: {
    article: "mt-10",
    heading: "mt-10 mb-3 text-[21px] leading-[1.3] font-semibold tracking-[-0.01em] text-balance",
    text: "text-[17px] leading-[1.7]",
    paragraph: "mb-5",
    list: "mb-5",
    code: "rounded bg-[var(--card)] px-1 py-px font-mono text-[0.8em] wrap-anywhere",
  },
  review: {
    article: "mt-8",
    heading: "mt-9 mb-3 text-[17px] font-semibold tracking-[-0.01em]",
    text: "text-[15px] leading-[1.7]",
    paragraph: "mb-4",
    list: "mb-4",
    code: "rounded bg-[var(--card)] px-[5px] py-px font-mono text-[13px]",
  },
};

export default function ArticleSections({
  sections,
  variant,
}: {
  sections: Section[];
  variant: keyof typeof STYLES;
}) {
  const s = STYLES[variant];
  const rich = (text: string) => (
    <RichText linkClassName="underline underline-offset-2" codeClassName={s.code}>
      {text}
    </RichText>
  );
  return (
    <article className={s.article}>
      {sections.map((section, i) => (
        <section key={section.heading ?? i}>
          {section.heading && <h2 className={s.heading}>{section.heading}</h2>}
          {section.paragraphs?.map((p, j) => (
            <p key={j} className={`${s.paragraph} ${s.text}`}>
              {rich(p)}
            </p>
          ))}
          {section.list && (
            <ul className={`${s.list} list-disc pl-5 marker:text-[var(--muted)]`}>
              {section.list.map((item, j) => (
                <li key={j} className={`mb-1.5 ${s.text}`}>
                  {rich(item)}
                </li>
              ))}
            </ul>
          )}
          {section.code && (
            <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 font-mono text-xs leading-[1.6]">
              {section.code}
            </pre>
          )}
        </section>
      ))}
    </article>
  );
}
