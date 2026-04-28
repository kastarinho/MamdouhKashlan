"use client";

import { useMemo, useState } from "react";
import type { CollectionItem, CollectionCategory } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { CollectionCard } from "@/components/CollectionCard";

const CATEGORIES: CollectionCategory[] = [
  "painting",
  "object",
  "manuscript",
  "personal"
];

export function CollectionGrid({
  items,
  locale,
  dict
}: {
  items: CollectionItem[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [filter, setFilter] = useState<"all" | CollectionCategory | "featured">(
    "all"
  );

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    if (filter === "featured") return items.filter((i) => i.featured);
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  const Btn = ({
    value,
    label
  }: {
    value: typeof filter;
    label: string;
  }) => {
    const active = filter === value;
    return (
      <button
        type="button"
        onClick={() => setFilter(value)}
        className={
          "px-4 py-2 text-[12px] uppercase tracking-widest2 border transition-colors duration-200 " +
          (active
            ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]"
            : "text-app-muted border-[var(--surface-line)] hover:border-[var(--text)] hover:text-app")
        }
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[12px] uppercase tracking-widest2 text-app-muted mr-2">
          {dict.collection.filters}:
        </span>
        <Btn value="all" label={dict.collection.all} />
        <Btn value="featured" label={dict.collection.featured} />
        {CATEGORIES.map((c) => (
          <Btn key={c} value={c} label={dict.collection.categories[c]} />
        ))}
      </div>

      <div className="mt-12">
        {filtered.length === 0 ? (
          <p className="text-center text-app-muted py-20">{dict.collection.noItems}</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <CollectionCard
                key={item.id}
                item={item}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
