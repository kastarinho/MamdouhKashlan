"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TimelineEntry } from "@/lib/types";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

const LOCALES: Locale[] = ["en", "ar", "fr"];

export function TimelineEditor({
  initial,
  dict
}: {
  initial: TimelineEntry[];
  dict: Dictionary;
}) {
  const router = useRouter();
  const [entries, setEntries] = useState<TimelineEntry[]>(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/timeline", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entries)
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg(dict.admin.saved);
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  }

  function add() {
    setEntries([
      ...entries,
      {
        id: `entry_${Date.now().toString(36)}`,
        year: "",
        title: { en: "", ar: "", fr: "" },
        body: { en: "", ar: "", fr: "" },
        highlight: false
      }
    ]);
  }

  function update(idx: number, patch: Partial<TimelineEntry>) {
    const next = [...entries];
    next[idx] = { ...next[idx], ...patch };
    setEntries(next);
  }

  function remove(idx: number) {
    if (!confirm(dict.admin.confirmDelete)) return;
    setEntries(entries.filter((_, i) => i !== idx));
  }

  function move(idx: number, dir: -1 | 1) {
    const ni = idx + dir;
    if (ni < 0 || ni >= entries.length) return;
    const next = [...entries];
    const [item] = next.splice(idx, 1);
    next.splice(ni, 0, item);
    setEntries(next);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="display-serif text-4xl text-app">
          {dict.admin.manage.timeline}
        </h1>
        <div className="flex items-center gap-3">
          {msg && <span className="text-sm text-gold-deep">{msg}</span>}
          <button type="button" onClick={add} className="btn-ghost">
            + Entry
          </button>
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="btn-primary disabled:opacity-60"
          >
            {dict.admin.save}
          </button>
        </div>
      </div>

      <div className="grid gap-5">
        {entries.map((e, i) => (
          <div key={e.id} className="museum-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] uppercase tracking-widest2 text-app-muted">
                {i + 1}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  className="text-[12px] uppercase tracking-widest2 px-2 py-1 border border-[var(--surface-line)] hover:border-[var(--text)]"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  className="text-[12px] uppercase tracking-widest2 px-2 py-1 border border-[var(--surface-line)] hover:border-[var(--text)]"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  className="text-[12px] uppercase tracking-widest2 text-burgundy hover:underline ml-2"
                >
                  {dict.admin.delete}
                </button>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="grid sm:grid-cols-3 gap-4">
                <label className="block">
                  <span className="label">{dict.common.year}</span>
                  <input
                    className="input"
                    value={e.year}
                    onChange={(ev) => update(i, { year: ev.target.value })}
                  />
                </label>
                <label className="inline-flex items-center gap-3 text-sm text-app-muted sm:col-span-2 mt-7">
                  <input
                    type="checkbox"
                    className="accent-burgundy w-4 h-4"
                    checked={!!e.highlight}
                    onChange={(ev) => update(i, { highlight: ev.target.checked })}
                  />
                  Highlight on homepage
                </label>
              </div>
              <Localized
                label="Title"
                value={e.title}
                onChange={(v) => update(i, { title: v })}
              />
              <Localized
                label="Body"
                value={e.body}
                textarea
                onChange={(v) => update(i, { body: v })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Localized({
  label,
  value,
  onChange,
  textarea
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
