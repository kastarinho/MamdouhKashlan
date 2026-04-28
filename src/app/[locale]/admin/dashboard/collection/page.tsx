import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getCollection } from "@/lib/db";
import { CollectionEditor } from "@/components/admin/CollectionEditor";

export default async function AdminCollectionPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const items = await getCollection();
  return <CollectionEditor initial={items} dict={dict} />;
}
