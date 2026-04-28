"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Quote({
  text,
  attribution,
  arabic
}: {
  text: string;
  attribution?: string;
  arabic?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0 }}
      whileInView={reduce ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2 }}
      className="relative max-w-3xl mx-auto text-center px-6"
    >
      <span className="ornament block text-2xl mb-6">✦ ✦ ✦</span>
      <blockquote
        className={
          "display-serif text-balance text-2xl sm:text-3xl lg:text-[34px] leading-[1.4] text-app " +
          (arabic ? "font-arabic" : "italic")
        }
      >
        <span className="text-burgundy/70 mr-1">“</span>
        {text}
        <span className="text-burgundy/70 ml-1">”</span>
      </blockquote>
      {attribution && (
        <figcaption className="mt-6 text-[12px] uppercase tracking-widest2 text-app-muted">
          {attribution}
        </figcaption>
      )}
    </motion.figure>
  );
}
