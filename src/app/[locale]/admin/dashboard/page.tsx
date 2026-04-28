import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import {
  getCollection,
  getInquiries,
  getTimeline
} from "@/lib/db";

export default async function AdminDashboard({
  params
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const [items, inquiries, timeline] = await Promise.all([
    getCollection(),
    getInquiries(),
    getTimeline()
  ]);
  const unread = inquiries.filter((i) => !i.read).length;

  const Card = ({
    label,
    value,
    href
  }: {
    label: string;
    value: number | string;
    href: string;
  }) => (
    <Link href={href} className="museum-card p-6 hover:bg-[var(--bg-band)] transition-colors block">
      <div className="text-[12px] uppercase tracking-widest2 text-app-muted">
        {label}
      </div>
      <div className="display-serif text-4xl mt-2 text-app">{value}</div>
    </Link>
  );

  return (
    <div>
      <h1 className="display-serif text-4xl text-app">{dict.admin.dashboard}</h1>
      <p className="mt-2 text-app-muted">
        {dict.site.name} · {dict.contact.location}
      </p>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          label={dict.admin.manage.collection}
          value={items.length}
          href={`/${locale}/admin/dashboard/collection`}
        />
        <Card
          label={dict.admin.manage.timeline}
          value={timeline.length}
          href={`/${locale}/admin/dashboard/timeline`}
        />
        <Card
          label={`${dict.admin.manage.inquiries} (${unread} unread)`}
          value={inquiries.length}
          href={`/${locale}/admin/dashboard/inquiries`}
        />
      </div>

      <div className="mt-12 museum-card p-8">
        <h2 className="display-serif text-2xl text-app">
          {dict.admin.manage.biography}
        </h2>
        <p className="mt-3 text-app-muted text-sm">
          Edit the biography content shown on the public page in all three
          languages.
        </p>
        <Link
          href={`/${locale}/admin/dashboard/biography`}
          className="btn-ghost mt-6 inline-flex"
        >
          {dict.admin.manage.biography}
        </Link>
      </div>
    </div>
  );
}
