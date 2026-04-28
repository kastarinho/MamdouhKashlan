import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getTimeline } from "@/lib/db";
import { TimelineEditor } from "@/components/admin/TimelineEditor";

export default async function AdminTimelinePage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const entries = await getTimeline();
  return <TimelineEditor initial={entries} dict={dict} />;
}
