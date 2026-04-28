"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reduce = useReducedMotion();
  const transition = reduce
    ? { duration: 0 }
    : { duration: 1.4, ease: [0.22, 0.61, 0.36, 1] as const };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--bg) 0%, var(--bg-band) 60%, var(--bg-soft) 100%)"
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-multiply dark:mix-blend-screen dark:opacity-[0.28]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(168,132,62,0.5), transparent 45%), radial-gradient(circle at 70% 80%, rgba(110,42,42,0.35), transparent 45%)"
          }}
        />
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(31,27,22,0.04) 0 1px, transparent 1px 6px)"
          }}
        />
      </div>

      <div className="container-prose pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-40 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="lg:col-span-7"
        >
          <span className="eyebrow">{dict.home.eyebrow}</span>
          <h1 className="display-serif mt-6 text-balance text-[48px] sm:text-[68px] lg:text-[84px] leading-[1.02] text-app">
            Mamdouh Kashlan
          </h1>
          <h2 className="font-arabic mt-3 text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.1] text-burgundy">
            ممدوح قشلان
          </h2>
          <p className="mt-7 text-xl sm:text-2xl text-app-soft max-w-2xl text-balance leading-snug">
            {dict.home.subtitle}
          </p>
          <p className="mt-6 text-[18px] sm:text-[19px] leading-[1.85] text-app-muted max-w-2xl">
            {dict.home.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={`/${locale}/biography`} className="btn-primary">
              {dict.home.exploreLife}
            </Link>
            <Link href={`/${locale}/collection`} className="btn-ghost">
              {dict.home.viewCollection}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...transition, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <PortraitFrame />
        </motion.div>
      </div>

      <div className="container-prose pb-12">
        <div className="gold-rule" />
      </div>
    </section>
  );
}

function PortraitFrame() {
  return (
    <figure className="relative mx-auto max-w-md">
      <div
        className="absolute -inset-3 border"
        style={{ borderColor: "var(--surface-line)" }}
        aria-hidden
      />
      <div
        className="absolute -inset-6 border opacity-60"
        style={{ borderColor: "var(--surface-line)" }}
        aria-hidden
      />
      <div
        className="relative aspect-[3/4] overflow-hidden grain"
        style={{
          background:
            "linear-gradient(180deg, #efe3cb 0%, #e5d2ad 35%, #c9a977 70%, #8a6a2e 100%)",
          boxShadow:
            "0 1px 0 rgba(168,132,62,0.25), 0 30px 60px -30px rgba(0,0,0,0.55)"
        }}
      >
        <svg
          viewBox="0 0 320 420"
          className="absolute inset-0 w-full h-full opacity-90"
          aria-hidden
        >
          <defs>
            <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#F6EFE0" />
              <stop offset="1" stopColor="#D8BD8A" />
            </linearGradient>
            <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#C9A977" />
              <stop offset="1" stopColor="#8A6A2E" />
            </linearGradient>
            <linearGradient id="dome" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2F4F3A" />
              <stop offset="1" stopColor="#1F3527" />
            </linearGradient>
          </defs>
          <rect width="320" height="260" fill="url(#sky)" />
          <rect y="260" width="320" height="160" fill="url(#wall)" />
          <rect x="60" y="120" width="14" height="160" fill="#6E2A2A" opacity="0.85" />
          <polygon points="60,120 67,90 74,120" fill="#6E2A2A" opacity="0.85" />
          <rect x="240" y="100" width="16" height="180" fill="#4A1A1A" opacity="0.9" />
          <polygon points="240,100 248,68 256,100" fill="#4A1A1A" opacity="0.9" />
          <ellipse cx="160" cy="220" rx="74" ry="58" fill="url(#dome)" />
          <rect x="86" y="220" width="148" height="50" fill="#2F4F3A" />
          <circle cx="160" cy="120" r="46" fill="#F6EFE0" opacity="0.55" />
          <circle cx="160" cy="120" r="28" fill="#A8843E" opacity="0.55" />
          <ellipse cx="120" cy="380" rx="34" ry="22" fill="#1F1B16" opacity="0.65" />
          <ellipse cx="200" cy="385" rx="40" ry="24" fill="#1F1B16" opacity="0.7" />
          <rect x="100" y="320" width="40" height="60" fill="#6E2A2A" opacity="0.8" />
          <rect x="180" y="318" width="44" height="65" fill="#2F4F3A" opacity="0.85" />
          <circle cx="120" cy="312" r="14" fill="#1F1B16" opacity="0.85" />
          <circle cx="202" cy="308" r="15" fill="#1F1B16" opacity="0.85" />
        </svg>
      </div>
      <figcaption className="mt-4 text-center text-[13px] uppercase tracking-widest2 text-app-muted">
        Damascus · دمشق · 1929 — 2022
      </figcaption>
    </figure>
  );
}
