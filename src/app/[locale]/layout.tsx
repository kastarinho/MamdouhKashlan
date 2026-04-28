import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Amiri, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { locales, localeMeta, type Locale, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { notFound } from "next/navigation";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap"
});

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const arabic = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap"
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const dict = getDictionary(params.locale);
  return {
    title: {
      default: `${dict.site.name} — 1929–2022`,
      template: `%s · ${dict.site.name}`
    },
    description: dict.home.intro,
    alternates: {
      languages: {
        en: "/en",
        ar: "/ar",
        fr: "/fr"
      }
    },
    openGraph: {
      title: dict.site.name,
      description: dict.home.intro,
      siteName: dict.site.name,
      locale:
        params.locale === "ar"
          ? "ar_SY"
          : params.locale === "fr"
            ? "fr_FR"
            : "en_US",
      type: "website"
    }
  };
}

// Inline, blocking script that runs before paint to apply the saved theme.
// Reads localStorage("mk-theme") = "dark" | "light", or system preference.
const themeBootstrap = `
(function(){
  try {
    var saved = localStorage.getItem('mk-theme');
    var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = saved ? saved === 'dark' : systemDark;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const meta = localeMeta[locale];
  const dict = getDictionary(locale);

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${arabic.variable} ${display.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <meta name="theme-color" content="#fbf7ef" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#14110d" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="min-h-dvh flex flex-col font-sans antialiased">
        <Header locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
