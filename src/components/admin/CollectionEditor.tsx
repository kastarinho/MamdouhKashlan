"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type {
  CollectionItem,
  CollectionCategory,
  CollectionStatus
} from "@/lib/types";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

const CATEGORIES: CollectionCategory[] = [
  "painting",
  "object",
  "manuscript",
  "personal"
];
const STATUSES: CollectionStatus[] = ["available", "reserved", "sold"];
const LOCALES: Locale[] = ["en", "ar", "fr"];

function emptyItem(): CollectionItem {
  return {
    id: `item_${Date.now().toString(36)}`,
    title: { en: "", ar: "", fr: "" },
    artist: { en: "", ar: "", fr: "" },
    year: "",
    category: "object",
    medium: { en: "", ar: "", fr: "" },
    dimensions: "",
    provenance: { en: "", ar: "", fr: "" },
    description: { en: "", ar: "", fr: "" },
    estimate: { low: 0, currency: "USD" },
    image: "",
    status: "available",
    featured: false,
    createdAt: new Date().toISOString()
  };
}

export function CollectionEditor({
  initial,
  dict
}: {
  initial: CollectionItem[];
  dict: Dictionary;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [editing, setEditing] = useState<CollectionItem | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save(item: CollectionItem) {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/collection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      });
      if (!res.ok) throw new Error(await res.text());
      const saved = (await res.json()) as CollectionItem;
      setItems((prev) => {
        const i = prev.findIndex((p) => p.id === saved.id);
        if (i >= 0) {
          const next = [...prev];
          next[i] = saved;
          return next;
        }
        return [saved, ...prev];
      });
      setEditing(null);
      setMsg(dict.admin.saved);
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm(dict.admin.confirmDelete)) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/collection/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
      setItems((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="display-serif text-4xl text-app">
          {dict.admin.manage.collection}
        </h1>
        <button
          type="button"
          onClick={() => setEditing(emptyItem())}
          className="btn-primary"
        >
          + {dict.admin.newItem}
        </button>
      </div>

      {msg && <p className="text-sm text-gold-deep mb-4">{msg}</p>}

      <div className="museum-card divide-y divide-[var(--surface-line)]">
        {items.length === 0 && (
          <p className="p-8 text-app-muted text-sm">No pieces yet.</p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 flex items-center gap-4 hover:bg-[var(--bg-band)]/60"
          >
            <div className="w-16 h-16 bg-[var(--bg-band)] overflow-hidden shrink-0">
              {item.image && (
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3">
                <span className="display-serif text-lg text-app truncate">
                  {item.title.en || item.title.ar || item.title.fr || item.id}
                </span>
                {item.featured && (
                  <span className="badge">{dict.collection.featured}</span>
                )}
                <span className="badge">
                  {dict.collection.categories[item.category]}
                </span>
                <span className="text-[12px] uppercase tracking-widest2 text-app-muted">
                  {item.status}
                </span>
              </div>
              <div className="text-sm text-app-muted mt-1 truncate">
                {item.artist?.en} {item.year ? `· ${item.year}` : ""}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setEditing(item)}
                className="text-[12px] uppercase tracking-widest2 px-3 py-2 border border-[var(--surface-line)] hover:border-[var(--text)]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => remove(item.id)}
                disabled={busy}
                className="text-[12px] uppercase tracking-widest2 px-3 py-2 border border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-[var(--bg)] transition-colors"
              >
                {dict.admin.delete}
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ItemEditor
          item={editing}
          dict={dict}
          busy={busy}
          onCancel={() => setEditing(null)}
          onSave={save}
        />
      )}
    </div>
  );
}

function ItemEditor({
  item,
  dict,
  busy,
  onSave,
  onCancel
}: {
  item: CollectionItem;
  dict: Dictionary;
  busy: boolean;
  onSave: (item: CollectionItem) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<CollectionItem>(item);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[var(--text)]/40 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-10 w-full max-w-3xl bg-[var(--bg)] border border-[var(--surface-line)] shadow-frame"
      >
        <div className="p-6 sm:p-8 grid gap-6">
          <div className="flex items-center justify-between">
            <h2 className="display-serif text-2xl">
              {item.id.startsWith("item_") ? dict.admin.newItem : "Edit"}
            </h2>
            <button
              type="button"
              onClick={onCancel}
              className="text-2xl text-app-muted"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          <Localized
            label={dict.admin.fields.title}
            value={draft.title}
            onChange={(v) => setDraft({ ...draft, title: v })}
          />
          <Localized
            label={dict.admin.fields.artist}
            value={draft.artist ?? { en: "", ar: "", fr: "" }}
            onChange={(v) => setDraft({ ...draft, artist: v })}
          />

          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="label">{dict.admin.fields.year}</span>
              <input
                className="input"
                value={draft.year ?? ""}
                onChange={(e) => setDraft({ ...draft, year: e.target.value })}
              />
            </label>
            <label className="block">
              <span className="label">{dict.admin.fields.category}</span>
              <select
                className="input"
                value={draft.category}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    category: e.target.value as CollectionCategory
                  })
                }
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {dict.collection.categories[c]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="label">{dict.admin.fields.status}</span>
              <select
                className="input"
                value={draft.status}
                onChange={(e) =>
                  setDraft({ ...draft, status: e.target.value as CollectionStatus })
                }
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <Localized
            label={dict.admin.fields.medium}
            value={draft.medium ?? { en: "", ar: "", fr: "" }}
            onChange={(v) => setDraft({ ...draft, medium: v })}
          />
          <label className="block">
            <span className="label">{dict.admin.fields.dimensions}</span>
            <input
              className="input"
              value={draft.dimensions ?? ""}
              onChange={(e) =>
                setDraft({ ...draft, dimensions: e.target.value })
              }
            />
          </label>
          <Localized
            label={dict.admin.fields.provenance}
            value={draft.provenance ?? { en: "", ar: "", fr: "" }}
            onChange={(v) => setDraft({ ...draft, provenance: v })}
          />
          <Localized
            label={dict.admin.fields.description}
            value={draft.description}
            onChange={(v) => setDraft({ ...draft, description: v })}
            textarea
          />

          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="label">
                {dict.admin.fields.estimate} (low)
              </span>
              <input
                type="number"
                className="input"
                value={draft.estimate?.low ?? 0}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    estimate: {
                      ...(draft.estimate ?? { low: 0, currency: "USD" }),
                      low: Number(e.target.value)
                    }
                  })
                }
              />
            </label>
            <label className="block">
              <span className="label">
                {dict.admin.fields.estimate} (high)
              </span>
              <input
                type="number"
                className="input"
                value={draft.estimate?.high ?? ""}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    estimate: {
                      ...(draft.estimate ?? { low: 0, currency: "USD" }),
                      high: e.target.value ? Number(e.target.value) : undefined
                    }
                  })
                }
              />
            </label>
            <label className="block">
              <span className="label">{dict.admin.fields.currency}</span>
              <input
                className="input"
                value={draft.estimate?.currency ?? "USD"}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    estimate: {
                      ...(draft.estimate ?? { low: 0, currency: "USD" }),
                      currency: e.target.value
                    }
                  })
                }
              />
            </label>
          </div>

          <label className="block">
            <span className="label">{dict.admin.fields.image}</span>
            <input
              className="input"
              value={draft.image}
              onChange={(e) => setDraft({ ...draft, image: e.target.value })}
              placeholder="https://…"
            />
          </label>

          <label className="inline-flex items-center gap-3 text-sm text-app-muted">
            <input
              type="checkbox"
              className="accent-burgundy w-4 h-4"
              checked={!!draft.featured}
              onChange={(e) =>
                setDraft({ ...draft, featured: e.target.checked })
              }
            />
            {dict.admin.fields.featured}
          </label>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onCancel} className="btn-ghost">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onSave(draft)}
              disabled={busy}
              className="btn-primary disabled:opacity-60"
            >
              {dict.admin.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Localized({
  label,
  value,
  onChange,
  textarea = false
}: {
  label: string;
  value: { en: string; ar: string; fr: string };
  onChange: (v: { en: string; ar: string; fr: string }) => void;
  textarea?: boolean;
}) {
  return (
    <div>
      <div className="label">{label}</div>
      <div className="grid sm:grid-cols-3 gap-3">
        {LOCALES.map((l) => {
          const dir = l === "ar" ? "rtl" : "ltr";
          return (
            <div key={l}>
              <div className="text-[11px] uppercase tracking-widest2 text-app-muted mb-1">
                {l.toUpperCase()}
              </div>
              {textarea ? (
                <textarea
                  rows={4}
                  dir={dir}
                  className="input"
                  value={value[l]}
                  onChange={(e) => onChange({ ...value, [l]: e.target.value })}
                />
              ) : (
                <input
                  dir={dir}
                  className="input"
                  value={value[l]}
                  onChange={(e) => onChange({ ...value, [l]: e.target.value })}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
