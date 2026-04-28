import Link from "next/link";
import type { CollectionItem } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

function fmtPrice(low: number, currency: string, high?: number) {
  const f = (n: number) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
  return high && high > low
    ? `${currency} ${f(low)} – ${f(high)}`
    : `${currency} ${f(low)}`;
}

export function CollectionCard({
  item,
  locale,
  dict
}: {
  item: CollectionItem;
  locale: Locale;
  dict: Dictionary;
}) {
  const statusLabel =
    item.status === "available"
      ? dict.collection.available
      : item.status === "reserved"
      ? dict.collection.reserved
      : dict.collection.sold;

  return (
    <Link
      href={`/${locale}/collection/${item.id}`}
      className="group block museum-card overflow-hidden"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-band)]">
        <img
          src={item.image}
          alt={item.title[locale]}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          {item.featured && <span className="badge">{dict.collection.featured}</span>}
          <span className="badge ml-auto">{statusLabel}</span>
        </div>
      </div>
      <div className="px-5 py-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display-serif text-xl text-app leading-snug">
            {item.title[locale]}
          </h3>
          {item.year && (
            <span className="text-[12px] uppercase tracking-widest2 text-app-muted whitespace-nowrap">
              {item.year}
            </span>
          )}
        </div>
        {item.artist?.[locale] && (
          <p className="mt-1 text-sm italic text-app-muted">{item.artist[locale]}</p>
        )}
        <div className="mt-4 gold-rule" />
        <div className="mt-4 flex items-center justify-between text-[12px] text-app-muted">
          <span className="uppercase tracking-widest2">
            {dict.collection.categories[item.category]}
          </span>
          {item.estimate && (
            <span className="font-medium text-app">
              {fmtPrice(item.estimate.low, item.estimate.currency, item.estimate.high)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
