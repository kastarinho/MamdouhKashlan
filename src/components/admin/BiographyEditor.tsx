"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BiographyContent } from "@/lib/types";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

const LOCALES: Locale[] = ["en", "ar", "fr"];

export function BiographyEditor({
  initial,
  dict
}: {
  initial: BiographyContent;
  dict: Dictionary;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<BiographyContent>(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/biography", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft)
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

  function updateSection(idx: number, patch: Partial<BiographyContent["sections"][number]>) {
    const next = [...draft.sections];
    next[idx] = { ...next[idx], ...patch };
    setDraft({ ...draft, sections: next });
  }

  function addSection() {
    setDraft({
      ...draft,
      sections: [
        ...draft.sections,
        {
          id: `section_${Date.now().toString(36)}`,
          heading: { en: "", ar: "", fr: "" },
          body: { en: "", ar: "", fr: "" }
        }
      ]
    });
  }

  function removeSection(idx: number) {
    if (!confirm(dict.admin.confirmDelete)) return;
    const next = draft.sections.filter((_, i) => i !== idx);
    setDraft({ ...draft, sections: next });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="display-serif text-4xl text-app">
          {dict.admin.manage.biography}
        </h1>
        <div className="flex items-center gap-3">
          {msg && <span className="text-sm text-gold-deep">{msg}</span>}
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

      <div className="museum-card p-6 mb-6">
        <Localized
          label="Lead"
          value={draft.lead}
          onChange={(v) => setDraft({ ...draft, lead: v })}
        />
      </div>

      <div className="grid gap-6">
        {draft.sections.map((s, i) => (
          <div key={s.id} className="museum-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] uppercase tracking-widest2 text-app-muted">
                Section {i + 1}
              </span>
              <button
                type="button"
                onClick={() => removeSection(i)}
                className="text-[12px] uppercase tracking-widest2 text-burgundy hover:underline"
              >
                {dict.admin.delete}
              </button>
            </div>
            <div className="grid gap-5">
              <Localized
                label="Heading"
                value={s.heading}
                onChange={(v) => updateSection(i, { heading: v })}
              />
              <Localized
                label="Body"
                value={s.body}
                textarea
                onChange={(v) => updateSection(i, { body: v })}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button type="button" onClick={addSection} className="btn-ghost">
          + Add section
        </button>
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
                  rows={6}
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
