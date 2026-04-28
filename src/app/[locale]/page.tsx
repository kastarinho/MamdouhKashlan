import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Quote } from "@/components/Quote";
import { Reveal } from "@/components/Reveal";
import { CollectionCard } from "@/components/CollectionCard";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n";
import { getCollection, getTimeline } from "@/lib/db";

export default async function HomePage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const collection = await getCollection();
  const timeline = await getTimeline();

  const featured = collection.filter((i) => i.featured).slice(0, 3);
  const milestones = timeline.filter((t) => t.highlight).slice(0, 4);

  return (
    <>
      <Hero locale={locale} dict={dict} />

      {/* Quote band */}
      <section className="relative bg-[var(--bg-band)] border-y border-[var(--surface-line)]">
        <div className="container-prose py-20">
          <Quote
            text={dict.home.quote}
            attribution={dict.home.quoteAttribution}
            arabic={locale === "ar"}
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="container-prose py-24">
        <Reveal>
          <span className="eyebrow">{dict.home.highlights}</span>
          <h2 className="display-serif text-4xl sm:text-5xl mt-4 max-w-2xl">
            {dict.home.subtitle}
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((m, idx) => (
            <Reveal key={m.id} delay={idx * 0.08}>
              <div className="relative pl-6 border-l border-gold/40">
                <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 bg-gold rounded-full" />
                <div className="text-[12px] uppercase tracking-widest2 text-gold-deep">
                  {m.year}
                </div>
                <div className="display-serif text-2xl mt-2 text-app leading-snug">
                  {m.title[locale]}
                </div>
                <p className="mt-3 text-[18px] text-app-muted leading-relaxed">
                  {m.body[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href={`/${locale}/timeline`}
            className="text-[13px] uppercase tracking-widest2 text-gold-deep hover:text-burgundy"
          >
            {dict.timeline.title} →
          </Link>
        </div>
      </section>

      {/* Featured collection */}
      <section className="bg-[var(--bg-soft)] border-t border-[var(--surface-line)]">
        <div className="container-prose py-24">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-6">
              <div>
                <span className="eyebrow">{dict.home.featuredCollection}</span>
                <h2 className="display-serif text-4xl sm:text-5xl mt-4 max-w-2xl text-balance">
                  {dict.home.featuredCollectionNote}
                </h2>
              </div>
              <Link
                href={`/${locale}/collection`}
                className="btn-ghost"
              >
                {dict.home.viewAll}
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <CollectionCard item={item} locale={locale} dict={dict} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="container-prose py-24">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="eyebrow">{dict.site.memorialOf}</span>
              <h3 className="display-serif text-3xl sm:text-4xl mt-4 leading-tight">
                Damascus, in colour and memory
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[18px] leading-[1.85] text-app-muted">
                {dict.bio.philosophy}
              </p>
              <div className="mt-8">
                <Link href={`/${locale}/biography`} className="btn-primary">
                  {dict.home.exploreLife}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
