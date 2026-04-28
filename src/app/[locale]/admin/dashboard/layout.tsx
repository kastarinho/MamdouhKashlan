import { redirect } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { AdminShell } from "@/components/AdminShell";

export default async function AdminLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const session = await getSession();
  if (!session) redirect(`/${locale}/admin/login`);

  return (
    <AdminShell locale={locale} dict={dict} email={session.email}>
      {children}
    </AdminShell>
  );
}
