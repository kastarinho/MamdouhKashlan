import { redirect } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export default async function AdminLoginPage({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const session = await getSession();
  if (session) redirect(`/${locale}/admin/dashboard`);

  return (
    <section className="container-narrow py-24">
      <div className="text-center">
        <span className="eyebrow">{dict.nav.admin}</span>
        <h1 className="display-serif text-5xl mt-6 text-app">
          {dict.admin.loginTitle}
        </h1>
        <p className="mt-4 text-app-muted">{dict.admin.loginLead}</p>
      </div>

      <div className="mt-12 museum-card p-8 sm:p-10">
        <AdminLoginForm dict={dict} redirect={`/${locale}/admin/dashboard`} />
      </div>
    </section>
  );
}
