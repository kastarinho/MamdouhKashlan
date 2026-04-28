"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, localeMeta, type Locale, isLocale } from "@/lib/i18n";

export function LanguageSwitcher({
  current,
  align = "right"
}: {
  current: Locale;
  align?: "right" | "left";
}) {
  const pathname = usePathname() ?? "/";
  const segments = pathname.split("/").filter(Boolean);
  const rest = isLocale(segments[0])
    ? segments.slice(1).join("/")
    : segments.join("/");

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: MouseEvent | TouchEvent) {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const meta = localeMeta[current];

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language — ${meta.label}`}
        className={
          "inline-flex items-center gap-2 h-10 pl-2.5 pr-3 rounded-full " +
          "border border-[var(--surface-line)] text-app-muted hover:text-app " +
          "hover:border-[var(--text)] transition-colors duration-300 " +
          "text-[13px] uppercase tracking-widest2"
        }
      >
        <span className="text-[18px] leading-none" aria-hidden>
          {meta.flag}
        </span>
        <span className="hidden sm:inline">{meta.short}</span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden
          className={
            "w-3 h-3 transition-transform duration-200 " +
            (open ? "rotate-180" : "rotate-0")
          }
        >
          <path
            d="M2 4.5l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className={
            "absolute z-40 mt-2 min-w-[200px] py-2 " +
            "border border-[var(--surface-line)] " +
            "animate-fadeUp " +
            (align === "right" ? "right-0" : "left-0")
          }
          style={{
            background: "var(--bg)",
            boxShadow:
              "0 1px 0 rgba(168,132,62,0.18), 0 24px 56px -28px rgba(0,0,0,0.45)"
          }}
        >
          {locales.map((l) => {
            const m = localeMeta[l];
            const active = l === current;
            const href = `/${l}${rest ? `/${rest}` : ""}`;
            return (
              <li key={l} role="option" aria-selected={active}>
                <Link
                  href={href}
                  hrefLang={l}
                  onClick={() => setOpen(false)}
                  dir={m.dir}
                  className={
                    "flex items-center gap-3 px-4 py-2.5 text-[15px] transition-colors " +
                    (active
                      ? "text-app bg-[var(--bg-band)]"
                      : "text-app-muted hover:text-app hover:bg-[var(--bg-band)]/60")
                  }
                  style={
                    l === "ar"
                      ? { fontFamily: "var(--font-arabic)", fontSize: "17px" }
                      : undefined
                  }
                >
                  <span className="text-[20px] leading-none" aria-hidden>
                    {m.flag}
                  </span>
                  <span className="flex-1">{m.native}</span>
                  {active && (
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden
                      className="w-4 h-4 text-gold"
                    >
                      <path
                        d="M3 8.5l3.5 3.5L13 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
