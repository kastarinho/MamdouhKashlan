"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/lib/dictionaries";

type InquiryType = "collector" | "gallery" | "buyer" | "press" | "family";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const params = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: "collector" as InquiryType,
    whatsapp: false
  });

  useEffect(() => {
    const subject = params?.get("subject");
    const type = params?.get("type") as InquiryType | null;
    setForm((f) => ({
      ...f,
      subject: subject ? decodeURIComponent(subject) : f.subject,
      type: type ?? f.type
    }));
  }, [params]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("ok");
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        type: "collector",
        whatsapp: false
      });
    } catch (err: unknown) {
      setStatus("err");
      setError(err instanceof Error ? err.message : "unknown_error");
    }
  }

  if (status === "ok") {
    return (
      <div className="museum-card p-10 text-center">
        <div className="ornament text-2xl mb-4">✦ ✦ ✦</div>
        <p className="display-serif text-2xl text-app">{dict.contact.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="museum-card p-8 sm:p-10 grid gap-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label={dict.contact.name}>
          <input
            required
            className="input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </Field>
        <Field label={dict.contact.email}>
          <input
            required
            type="email"
            className="input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </Field>
        <Field label={dict.contact.phone}>
          <input
            className="input"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </Field>
        <Field label={dict.contact.type}>
          <select
            className="input"
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value as InquiryType })
            }
          >
            <option value="collector">{dict.contact.types.collector}</option>
            <option value="gallery">{dict.contact.types.gallery}</option>
            <option value="buyer">{dict.contact.types.buyer}</option>
            <option value="press">{dict.contact.types.press}</option>
            <option value="family">{dict.contact.types.family}</option>
          </select>
        </Field>
      </div>

      <Field label={dict.contact.subject}>
        <input
          required
          className="input"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />
      </Field>

      <Field label={dict.contact.message}>
        <textarea
          required
          rows={7}
          className="input resize-y"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </Field>

      <label className="inline-flex items-center gap-3 text-sm text-app-muted">
        <input
          type="checkbox"
          checked={form.whatsapp}
          onChange={(e) => setForm({ ...form, whatsapp: e.target.checked })}
          className="accent-burgundy w-4 h-4"
        />
        {dict.contact.whatsapp}
      </label>

      {status === "err" && (
        <p className="text-burgundy text-sm">
          {dict.contact.error}
          {error ? ` (${error})` : ""}
        </p>
      )}

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="text-[12px] uppercase tracking-widest2 text-app-muted">
          {dict.contact.location}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "sending" ? dict.contact.sending : dict.contact.send}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}
