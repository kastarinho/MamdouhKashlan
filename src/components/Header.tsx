import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { MobileMenu } from "@/components/MobileMenu";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/biography`, label: dict.nav.biography },
    { href: `/${locale}/timeline`, label: dict.nav.timeline },
    { href: `/${locale}/collection`, label: dict.nav.collection },
    { href: `/${locale}/contact`, label: dict.nav.contact }
  ];

  return (
    <header
      className="relative z-30 backdrop-blur-sm"
      style={{
        background: "var(--bg-elev)",
        borderBottom: "1px solid var(--surface-line)"
      }}
    >
      <div className="container-prose flex items-center justify-between py-5">
        <Link
          href={`/${locale}`}
          className="flex flex-col leading-none group"
          aria-label="Mamdouh Kashlan — Home"
        >
          <span className="display-serif text-[24px] sm:text-[28px] tracking-wide text-app">
            Mamdouh Kashlan
          </span>
          <span className="font-arabic text-[18px] sm:text-[20px] mt-1 text-gold-deep">
            ممدوح قشلان
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] uppercase tracking-widest2 text-app-muted hover:text-gold-deep transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <LanguageSwitcher current={locale} />
          <ThemeToggle />
        </div>

        <MobileMenu locale={locale} dict={dict} />
      </div>
      <div className="gold-rule" />
    </header>
  );
}
