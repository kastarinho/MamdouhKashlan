"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function AdminShell({
  locale,
  dict,
  email,
  children
}: {
  locale: Locale;
  dict: Dictionary;
  email: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname() ?? "";

  const items = [
    { href: `/${locale}/admin/dashboard`, label: dict.admin.dashboard },
    {
      href: `/${locale}/admin/dashboard/collection`,
      label: dict.admin.manage.collection
    },
    {
      href: `/${locale}/admin/dashboard/biography`,
      label: dict.admin.manage.biography
    },
    {
      href: `/${locale}/admin/dashboard/timeline`,
      label: dict.admin.manage.timeline
    },
    {
      href: `/${locale}/admin/dashboard/inquiries`,
      label: dict.admin.manage.inquiries
    }
  ];

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push(`/${locale}/admin/login`);
    router.refresh();
  }

  return (
    <div className="container-prose py-12">
      <div className="grid lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-3">
          <div className="museum-card p-6">
            <div className="text-[12px] uppercase tracking-widest2 text-app-muted">
              {dict.nav.admin}
            </div>
            <div className="display-serif text-2xl mt-2 text-app">
              {dict.admin.dashboard}
            </div>
            <div className="mt-2 text-sm text-app-muted truncate">{email}</div>

            <div className="gold-rule my-6" />

            <nav className="grid gap-1.5">
              {items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== `/${locale}/admin/dashboard` &&
                    pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      "px-3 py-2 text-sm border-l-2 transition-colors " +
                      (active
                        ? "border-gold text-app bg-[var(--bg-band)]"
                        : "border-transparent text-app-muted hover:text-app hover:bg-[var(--bg-band)]/60")
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="gold-rule my-6" />

            <button
              type="button"
              onClick={logout}
              className="w-full text-left text-sm text-burgundy hover:text-burgundy-deep px-3 py-2"
            >
              {dict.admin.signOut}
            </button>
          </div>
        </aside>

        <main className="lg:col-span-9">{children}</main>
      </div>
    </div>
  );
}
