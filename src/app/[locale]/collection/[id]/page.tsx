import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getCollection, getCollectionItem } from "@/lib/db";
import { Reveal } from "@/components/Reveal";
import { CollectionCard } from "@/components/CollectionCard";

function fmtPrice(low: number, currency: string, high?: number) {
  const f = (n: number) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
  return high && high > low
    ? `${currency} ${f(low)} – ${f(high)}`
    : `${currency} ${f(low)}`;
}

export async function generateStaticParams() {
  const items = await getCollection();
  return items.flatMap((i) =>
    ["en", "ar", "fr"].map((locale) => ({ locale, id: i.id }))
  );
}

export default async function CollectionItemPage({
  params
}: {
  params: { locale: string; id: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const item = await getCollectionItem(params.id);
  if (!item) notFound();

  const all = await getCollection();
  const related = all
    .filter((i) => i.id !== item.id && i.category === item.category)
    .slice(0, 3);

  const statusLabel =
    item.status === "available"
      ? dict.collection.available
      : item.status === "reserved"
      ? dict.collection.reserved
      : dict.collection.sold;

  const inquirySubject = encodeURIComponent(
    `Inquiry — ${item.title.en} (${item.id})`
  );

  return (
    <article>
      <div className="container-prose pt-10">
        <Link
          href={`/${locale}/collection`}
          className="text-[13px] uppercase tracking-widest2 text-app-muted hover:text-gold-deep"
        >
          ← {dict.collection.back}
        </Link>
      </div>

      <div className="container-prose pt-10 pb-24 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <figure className="relative">
            <div className="absolute -inset-3 border border-gold/30" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-band)] shadow-frame">
              <img
                src={item.image}
                alt={item.title[locale]}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="flex items-center gap-3">
            {item.featured && (
              <span className="badge">{dict.collection.featured}</span>
            )}
            <span className="badge">{statusLabel}</span>
          </div>

          <h1 className="display-serif text-4xl sm:text-5xl mt-5 leading-tight text-app">
            {item.title[locale]}
          </h1>
          {item.artist?.[locale] && (
            <p className="mt-2 text-lg italic text-app-muted">
              {item.artist[locale]}
              {item.year ? `, ${item.year}` : ""}
            </p>
          )}

          <div className="mt-8 gold-rule" />

          <dl className="mt-8 grid grid-cols-1 gap-y-4 text-[18px]">
            {item.medium?.[locale] && (
              <div className="flex gap-4">
                <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                  {dict.admin.fields.medium}
                </dt>
                <dd className="text-app-soft">{item.medium[locale]}</dd>
              </div>
            )}
            {item.dimensions && (
              <div className="flex gap-4">
                <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                  {dict.admin.fields.dimensions}
                </dt>
                <dd className="text-app-soft">{item.dimensions}</dd>
              </div>
            )}
            {item.year && (
              <div className="flex gap-4">
                <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                  {dict.common.year}
                </dt>
                <dd className="text-app-soft">{item.year}</dd>
              </div>
            )}
            <div className="flex gap-4">
              <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                {dict.admin.fields.category}
              </dt>
              <dd className="text-app-soft">
                {dict.collection.categories[item.category]}
              </dd>
            </div>
            {item.provenance?.[locale] && (
              <div className="flex gap-4">
                <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                  {dict.admin.fields.provenance}
                </dt>
                <dd className="text-app-soft">{item.provenance[locale]}</dd>
              </div>
            )}
            {item.estimate && (
              <div className="flex gap-4">
                <dt className="w-32 shrink-0 text-[12px] uppercase tracking-widest2 text-app-muted pt-1">
                  {dict.collection.estimate}
                </dt>
                <dd className="text-app font-medium">
                  {fmtPrice(
                    item.estimate.low,
                    item.estimate.currency,
                    item.estimate.high
                  )}
                </dd>
              </div>
            )}
          </dl>

          <p className="mt-10 text-[18px] leading-[1.85] text-app-soft">
            {item.description[locale]}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact?subject=${inquirySubject}&type=buyer`}
              className="btn-primary"
            >
              {dict.collection.request}
            </Link>
            <Link href={`/${locale}/collection`} className="btn-ghost">
              {dict.collection.back}
            </Link>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="bg-[var(--bg-soft)] border-t border-[var(--surface-line)]">
          <div className="container-prose py-20">
            <span className="eyebrow">{dict.home.featuredCollection}</span>
            <h2 className="display-serif text-3xl sm:text-4xl mt-4">
              {dict.collection.categories[item.category]}
            </h2>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((r) => (
                <CollectionCard
                  key={r.id}
                  item={r}
                  locale={locale}
                  dict={dict}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
