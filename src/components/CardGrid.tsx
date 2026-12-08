import type { Card } from "@/lib/data";
import SmartLink from "./SmartLink";

// Thumbnail cards for the home page's Work section and the Projects page.
// `className` sets the top margin and the column count per breakpoint.
export default function CardGrid({ cards, className }: { cards: Card[]; className: string }) {
  return (
    <div className={`grid gap-x-6 gap-y-10 ${className}`}>
      {cards.map((card) => (
        <article key={card.title} className="flex min-w-0 flex-col">
          <SmartLink
            href={card.href}
            aria-label={card.title}
            className="block aspect-[16/10] overflow-hidden rounded-lg bg-[var(--card)] ring-1 ring-[var(--border)] transition-opacity hover:opacity-80"
          >
            {card.image && (
              <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
            )}
          </SmartLink>
          <h3 className="mt-3 text-sm leading-snug text-balance">
            <SmartLink href={card.href} className="font-semibold underline-offset-2 hover:underline">
              {card.title}
            </SmartLink>
          </h3>
          <p className="mt-1 text-xs leading-[1.4] text-[var(--muted)]">
            {card.date}, {card.category}
          </p>
          <p className="mt-2 text-sm leading-relaxed">{card.description}</p>
        </article>
      ))}
    </div>
  );
}
