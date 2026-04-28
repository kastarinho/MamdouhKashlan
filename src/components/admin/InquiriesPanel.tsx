"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Inquiry } from "@/lib/types";
import type { Dictionary } from "@/lib/dictionaries";

export function InquiriesPanel({
  initial,
  dict
}: {
  initial: Inquiry[];
  dict: Dictionary;
}) {
  const router = useRouter();
  const [items, setItems] = useState<Inquiry[]>(initial);

  async function toggle(id: string, read: boolean) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, read } : i)));
    await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read })
    });
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm(dict.admin.confirmDelete)) return;
    await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    router.refresh();
  }

  return (
    <div>
      <h1 className="display-serif text-4xl text-app mb-6">
        {dict.admin.manage.inquiries}
      </h1>

      {items.length === 0 ? (
        <p className="text-app-muted">No inquiries yet.</p>
      ) : (
        <div className="grid gap-4">
          {items.map((i) => (
            <div
              key={i.id}
              className={
                "museum-card p-6 " + (i.read ? "opacity-70" : "")
              }
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="display-serif text-xl text-app">
                      {i.subject}
                    </span>
                    <span className="badge">{i.type}</span>
                    {!i.read && (
                      <span className="text-[11px] uppercase tracking-widest2 text-burgundy border border-burgundy/40 px-2 py-0.5">
                        new
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-app-muted mt-1">
                    {i.name} · {i.email}
                    {i.phone ? ` · ${i.phone}` : ""}
                    {i.whatsapp ? " · WhatsApp" : ""}
                  </div>
                  <div className="text-xs text-app-muted mt-1">
                    {new Date(i.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggle(i.id, !i.read)}
                    className="text-[12px] uppercase tracking-widest2 px-3 py-2 border border-[var(--surface-line)] hover:border-[var(--text)]"
                  >
                    {i.read ? "Mark unread" : "Mark read"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(i.id)}
                    className="text-[12px] uppercase tracking-widest2 px-3 py-2 border border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-[var(--bg)] transition-colors"
                  >
                    {dict.admin.delete}
                  </button>
                </div>
              </div>
              <p className="mt-4 text-[18px] leading-relaxed text-app-soft whitespace-pre-wrap">
                {i.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
