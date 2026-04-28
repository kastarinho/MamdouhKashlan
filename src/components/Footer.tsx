import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 surface-soft">
      <div className="container-prose py-16 grid gap-12 md:grid-cols-3">
        <div>
          <div className="display-serif text-3xl text-app">Mamdouh Kashlan</div>
          <div className="font-arabic text-2xl text-gold-deep mt-1">ممدوح قشلان</div>
          <p className="mt-5 text-base text-app-muted leading-relaxed max-w-sm">
            {dict.site.footerNote}
          </p>
        </div>

        <div>
          <div className="eyebrow mb-4">{dict.nav.home}</div>
          <ul className="space-y-2 text-[18px] text-app-soft">
            <li>
              <Link href={`/${locale}/biography`} className="hover:text-gold-deep">
                {dict.nav.biography}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/timeline`} className="hover:text-gold-deep">
                {dict.nav.timeline}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/collection`} className="hover:text-gold-deep">
                {dict.nav.collection}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="hover:text-gold-deep">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-4">{dict.contact.location}</div>
          <p className="text-[18px] text-app-soft leading-relaxed">
            Damascus, Syria
            <br />
            دمشق، سوريا
          </p>
          <div className="mt-6">
            <Link
              href={`/${locale}/admin/login`}
              className="text-[13px] uppercase tracking-widest2 text-app-muted hover:text-gold-deep"
            >
              {dict.nav.admin}
            </Link>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--hairline)" }}>
        <div className="container-prose py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] uppercase tracking-widest2 text-app-muted">
          <span>
            © {year} {dict.site.name} · {dict.site.rights}
          </span>
          <span className="ornament">✦ ✦ ✦</span>
        </div>
      </div>
    </footer>
  );
}
