import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getInquiries } from "@/lib/db";
import { InquiriesPanel } from "@/components/admin/InquiriesPanel";

export default async function AdminInquiriesPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const inquiries = await getInquiries();
  return <InquiriesPanel initial={inquiries} dict={dict} />;
}
