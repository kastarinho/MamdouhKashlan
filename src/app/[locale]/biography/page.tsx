import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getBiography } from "@/lib/db";
import { Reveal } from "@/components/Reveal";
import { Quote } from "@/components/Quote";

export default async function BiographyPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const bio = await getBiography();

  const sections = bio?.sections ?? [];

  return (
    <article className="relative">
      <header className="container-prose pt-20 pb-14 text-center">
        <Reveal>
          <span className="eyebrow">{dict.site.memorialOf}</span>
          <h1 className="display-serif mt-6 text-5xl sm:text-7xl text-app">
            {dict.bio.title}
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-lg italic text-app-muted">
            {bio?.lead?.[locale] ?? dict.bio.lead}
          </p>
          <div className="mt-10 ornament">✦ ✦ ✦</div>
        </Reveal>
      </header>

      <div className="container-narrow pb-20">
        <Reveal>
          <Quote
            text={dict.home.quote}
            attribution={dict.home.quoteAttribution}
            arabic={locale === "ar"}
          />
        </Reveal>
      </div>

      <div className="container-prose pb-32">
        <div className="mx-auto max-w-3xl">
          {sections.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.04}>
              <section className="relative py-12 border-t border-[var(--surface-line)] first:border-t-0">
                <div className="grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4">
                    <div className="text-[12px] uppercase tracking-widest2 text-gold-deep">
                      0{i + 1}
                    </div>
                    <h2 className="display-serif text-3xl sm:text-4xl mt-3 text-app leading-tight">
                      {s.heading[locale]}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[18px] leading-[1.95] text-app-soft text-balance">
                      {s.body[locale]}
                    </p>
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
