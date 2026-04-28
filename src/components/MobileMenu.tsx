"use client";

import Link from "next/link";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

export function MobileMenu({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);

  const nav = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/biography`, label: dict.nav.biography },
    { href: `/${locale}/timeline`, label: dict.nav.timeline },
    { href: `/${locale}/collection`, label: dict.nav.collection },
    { href: `/${locale}/contact`, label: dict.nav.contact }
  ];

  return (
    <>
      <button
        type="button"
        className="lg:hidden p-2 -mr-2 text-app"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="block w-7 h-px bg-current mb-1.5" />
        <span className="block w-7 h-px bg-current mb-1.5" />
        <span className="block w-5 h-px bg-current ml-auto" />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 backdrop-blur"
          role="dialog"
          style={{ background: "var(--bg)", opacity: 0.98 }}
        >
          <div className="container-prose pt-6 flex items-center justify-between">
            <span className="display-serif text-2xl text-app">Mamdouh Kashlan</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-2 -mr-2 text-3xl text-app"
            >
              ×
            </button>
          </div>
          <nav className="container-prose mt-12 flex flex-col gap-7">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="display-serif text-4xl text-app hover:text-gold-deep transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-10 flex items-center justify-between gap-4">
              <LanguageSwitcher current={locale} />
              <ThemeToggle />
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
