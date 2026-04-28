import { Suspense } from "react";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);

  return (
    <article>
      <header className="container-prose pt-20 pb-12 text-center">
        <Reveal>
          <span className="eyebrow">{dict.contact.title}</span>
          <h1 className="display-serif mt-6 text-5xl sm:text-7xl text-app">
            {dict.contact.title}
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-[18px] text-app-muted leading-relaxed">
            {dict.contact.lead}
          </p>
        </Reveal>
      </header>

      <div className="container-prose pb-32">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <div className="museum-card p-8 sm:p-10">
              <div className="eyebrow mb-4">{dict.contact.location}</div>
              <p className="display-serif text-3xl text-app leading-tight">
                Damascus
                <br />
                <span className="font-arabic text-burgundy">دمشق</span>
              </p>
              <p className="mt-6 text-[18px] text-app-muted leading-relaxed">
                For collectors, galleries, museums, journalists and family
                inquiries — every message is answered personally by the family
                and the studio. Your trust honours the artist’s memory.
              </p>

              <div className="mt-10 gold-rule" />

              <div className="mt-8 grid gap-4 text-[15px] text-app-soft">
                <div>
                  <div className="text-[12px] uppercase tracking-widest2 text-app-muted">
                    Email
                  </div>
                  <div className="mt-1">contact@kashlan.art</div>
                </div>
                <div>
                  <div className="text-[12px] uppercase tracking-widest2 text-app-muted">
                    {dict.contact.types.gallery}
                  </div>
                  <div className="mt-1">Ebla Gallery, Damascus — by appointment</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <Suspense fallback={<div className="museum-card p-10">{dict.common.loading}</div>}>
              <ContactForm dict={dict} />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
