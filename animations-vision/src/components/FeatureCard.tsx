"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  list?: string[];
  accent?: "aurora" | "ocean" | "ember";
  delay?: number;
}

const accentToClass: Record<
  NonNullable<FeatureCardProps["accent"]>,
  string
> = {
  aurora: "from-aurora-start/25 via-aurora-mid/10 to-transparent shadow-aurora",
  ocean: "from-ocean-start/25 via-ocean-mid/10 to-transparent shadow-ocean",
  ember: "from-ember-start/30 via-ember-end/10 to-transparent shadow-aurora",
};

export function FeatureCard({
  icon,
  title,
  description,
  list,
  accent = "aurora",
  delay = 0,
}: FeatureCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, duration: 0.7, ease: [0.21, 0.82, 0.48, 0.99] }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 p-8 text-slate-200 shadow-xl backdrop-blur-xl"
    >
      <div
        className={`absolute inset-x-0 top-0 h-1/2 translate-y-[-35%] bg-gradient-to-b ${accentToClass[accent]}`}
      />
      <div className="relative space-y-4">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-black/40 p-2 text-xl">
          {icon}
        </div>
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white/95">{title}</h3>
          <p className="text-slate-300/90">{description}</p>
        </div>
        {list?.length ? (
          <ul className="space-y-2 text-sm text-slate-300/70">
            {list.map((item) => (
              <li
                className="flex items-start gap-2 leading-6"
                key={item}
              >
                <span className="relative mt-[0.35em] inline-flex h-2.5 w-2.5 flex-none rounded-full bg-white/60 before:absolute before:-inset-2 before:rounded-full before:bg-white/10" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </motion.article>
  );
}
