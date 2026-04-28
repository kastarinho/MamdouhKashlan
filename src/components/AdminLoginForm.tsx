"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/dictionaries";

export function AdminLoginForm({
  dict,
  redirect
}: {
  dict: Dictionary;
  redirect: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) {
        setErr(dict.admin.invalid);
        setBusy(false);
        return;
      }
      router.push(redirect);
      router.refresh();
    } catch {
      setErr(dict.admin.invalid);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <label className="block">
        <span className="label">{dict.admin.email}</span>
        <input
          type="email"
          className="input"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="block">
        <span className="label">{dict.admin.password}</span>
        <input
          type="password"
          className="input"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {err && <p className="text-burgundy text-sm">{err}</p>}
      <button
        type="submit"
        disabled={busy}
        className="btn-primary mt-2 disabled:opacity-60"
      >
        {busy ? dict.common.loading : dict.admin.signIn}
      </button>
    </form>
  );
}
