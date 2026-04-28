import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getCollection } from "@/lib/db";
import { Reveal } from "@/components/Reveal";
import { CollectionGrid } from "@/components/CollectionGrid";

export default async function CollectionPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const items = await getCollection();

  return (
    <article>
      <header className="container-prose pt-20 pb-12 text-center">
        <Reveal>
          <span className="eyebrow">{dict.home.featuredCollection}</span>
          <h1 className="display-serif mt-6 text-5xl sm:text-7xl text-app">
            {dict.collection.title}
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-[18px] text-app-muted leading-relaxed">
            {dict.collection.lead}
          </p>
        </Reveal>
      </header>

      <div className="container-prose pb-32">
        <CollectionGrid items={items} locale={locale} dict={dict} />
      </div>
    </article>
  );
}
