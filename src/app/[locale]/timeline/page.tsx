import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getTimeline } from "@/lib/db";
import { Reveal } from "@/components/Reveal";
import { TimelineList } from "@/components/TimelineList";

export default async function TimelinePage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const entries = await getTimeline();

  return (
    <article>
      <header className="container-prose pt-20 pb-14 text-center">
        <Reveal>
          <span className="eyebrow">1929 — 2022</span>
          <h1 className="display-serif mt-6 text-5xl sm:text-7xl text-app">
            {dict.timeline.title}
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-lg italic text-app-muted">
            {dict.timeline.lead}
          </p>
          <div className="mt-10 ornament">✦ ✦ ✦</div>
        </Reveal>
      </header>

      <div className="container-prose pb-32">
        <TimelineList entries={entries} locale={locale} />
      </div>
    </article>
  );
}
