import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getBiography } from "@/lib/db";
import { BiographyEditor } from "@/components/admin/BiographyEditor";

export default async function AdminBiographyPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const bio = (await getBiography()) ?? {
    lead: { en: "", ar: "", fr: "" },
    sections: []
  };
  return <BiographyEditor initial={bio} dict={dict} />;
}
