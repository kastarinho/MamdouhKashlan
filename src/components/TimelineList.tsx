"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TimelineEntry } from "@/lib/types";
import type { Locale } from "@/lib/i18n";

export function TimelineList({
  entries,
  locale
}: {
  entries: TimelineEntry[];
  locale: Locale;
}) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative mx-auto max-w-3xl pl-10 sm:pl-14">
      <span
        aria-hidden
        className="absolute top-0 bottom-0 left-3 sm:left-5 w-px"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(168,132,62,0.55) 6%, rgba(168,132,62,0.55) 94%, transparent)"
        }}
      />
      {entries.map((e, idx) => (
        <motion.li
          key={e.id}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: idx * 0.04 }}
          className="relative pb-14 last:pb-0"
        >
          <span
            aria-hidden
            className={
              "absolute -left-[5px] sm:-left-[3px] top-1.5 grid place-items-center rounded-full " +
              (e.highlight
                ? "w-4 h-4 bg-burgundy ring-4 ring-ivory-50"
                : "w-3 h-3 bg-gold ring-4 ring-ivory-50")
            }
          />
          <div className="text-[13px] uppercase tracking-widest2 text-gold-deep">
            {e.year}
          </div>
          <h3 className="display-serif text-2xl sm:text-3xl mt-2 text-app leading-tight">
            {e.title[locale]}
          </h3>
          <p className="mt-3 text-[18px] leading-[1.85] text-app-muted max-w-2xl">
            {e.body[locale]}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
