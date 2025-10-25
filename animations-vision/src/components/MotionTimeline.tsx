"use client";

import { motion } from "framer-motion";

interface TimelineEvent {
  phase: string;
  title: string;
  description: string;
  caption: string;
}

interface MotionTimelineProps {
  events: TimelineEvent[];
}

export function MotionTimeline({ events }: MotionTimelineProps) {
  return (
    <div className="relative grid gap-12 md:grid-cols-[22rem,1fr]">
      <div className="relative hidden md:block">
        <div className="sticky top-32 space-y-3">
          <h3 className="text-2xl font-semibold text-white">
            The Rhythm of Immersion
          </h3>
          <p className="text-slate-300/70">
            Each phase layers anticipation, storytelling, and feedback into a
            cohesive motion strategy that feels intuitive and alive.
          </p>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-white/60 via-white/15 to-transparent md:left-5" />
        <div className="flex flex-col gap-12">
          {events.map((event, index) => (
            <motion.article
              key={event.phase}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: [0.25, 0.8, 0.32, 1],
              }}
              className="relative ml-6 border-l border-white/5 pl-6 md:ml-10"
            >
              <div className="absolute -left-9 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/60 text-xs uppercase tracking-[0.35em] text-slate-200/70 md:-left-12">
                {event.phase}
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl backdrop-blur-xl">
                <h4 className="text-xl font-semibold text-white/90">
                  {event.title}
                </h4>
                <p className="mt-4 text-slate-300/85">{event.description}</p>
                <p className="mt-6 text-sm uppercase tracking-[0.24em] text-slate-400/80">
                  {event.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
