"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundOrbs } from "../components/BackgroundOrbs";
import { FeatureCard } from "../components/FeatureCard";
import { Marquee } from "../components/Marquee";
import { MotionTimeline } from "../components/MotionTimeline";
import { SectionTitle } from "../components/SectionTitle";

const heroMetrics = [
  { label: "Immersive campaigns", value: "42" },
  { label: "Motion systems launched", value: "18" },
  { label: "Average dwell increase", value: "+63%" },
];

const featureHighlights = [
  {
    icon: "🌌",
    title: "Cinematic Storyboards",
    description:
      "Design narrative-driven transitions that guide users through complex journeys without friction or disorientation.",
    list: [
      "Layered motion archetypes that scale across breakpoints",
      "Story beats that choreograph anticipation, reveal, and response",
      "Accessibility-first animation tokens with graceful fallbacks",
    ],
    accent: "aurora" as const,
    delay: 0.1,
  },
  {
    icon: "🌀",
    title: "Reactive Motion Systems",
    description:
      "Build adaptive choreography that mirrors user intent, adapts to data, and feels handcrafted on every device.",
    list: [
      "Physics-informed easing and velocity-based gestures",
      "Composable primitives for shared transitions and barriers",
      "Automatic clamping for reduced motion preferences",
    ],
    accent: "ocean" as const,
    delay: 0.2,
  },
  {
    icon: "✨",
    title: "Micro-Interaction Library",
    description:
      "Elevate routine UI exchanges with tactile feedback, luminous highlights, and expressive micro-states.",
    list: [
      "Spotlight states for surfacing context without overlays",
      "Ambience layers blending gradients, particles, and light",
      "Gesture-aware responses that reward exploration",
    ],
    accent: "ember" as const,
    delay: 0.3,
  },
];

const timelineEvents = [
  {
    phase: "I",
    title: "Crafting Atmosphere",
    description:
      "We plot visual rhythm, atmospheric lighting, and diegetic sound cues to align motion language with product tone. Moodboards become kinetic sketches within hours.",
    caption: "Discovery → Creative Blueprint",
  },
  {
    phase: "II",
    title: "Systemizing Motion",
    description:
      "A modular kit of springs, splines, and triggers emerges. We codify elevation rules, responsive choreography, and asynchronous sync points for frictionless collaboration.",
    caption: "Design Ops → Motion SDK",
  },
  {
    phase: "III",
    title: "Breathing Delight",
    description:
      "Micro-interactions listen to user intent, surfaces glow with responsive light, and narrative arcs stitch flows together. Accessibility toggles fall back elegantly.",
    caption: "Delivery → Living Product",
  },
];

const showcaseItems = [
  {
    title: "Luminous Atlas",
    summary:
      "A data-activated billboard blending parallax starfields and camera-synced talents for a streaming pioneer.",
    tags: ["Parallax orchestration", "Spatial audio cues", "Generative color"],
    accent: "from-aurora-start/20 via-aurora-mid/15 to-transparent border-aurora-mid/20",
  },
  {
    title: "Pulse Bank",
    summary:
      "Motion-guided onboarding using bias-free progress indicators and heartbeat-led authentication cues.",
    tags: ["Biometric rhythms", "Reactive gradients", "Complex flow clarity"],
    accent: "from-ocean-start/20 via-ocean-mid/15 to-transparent border-ocean-mid/20",
  },
  {
    title: "Nebula Studio",
    summary:
      "Immersive configurator pairing volumetric lighting with tactile product morphing for a hardware launch.",
    tags: ["Volumetric lighting", "3D morph transitions", "Holographic overlays"],
    accent: "from-ember-start/25 via-aurora-end/10 to-transparent border-ember-end/25",
  },
];

const toolkitItems = [
  {
    title: "Keyframe Forge",
    detail: "A visual timeline system for authoring motion arcs and exporting them as reusable tokens.",
  },
  {
    title: "Easing Oracle",
    detail: "Physics-curated easing catalogue that translates product tone into responsive timing curves.",
  },
  {
    title: "Sensory Sandbox",
    detail: "A playground for layering light, texture, and feedback to match inclusive accessibility guidelines.",
  },
  {
    title: "Aurora CLI",
    detail: "Generate motion-ready components with TypeScript scaffolds and Framer Motion bindings in seconds.",
  },
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 pb-32 pt-24 md:gap-32 md:px-10 lg:px-16">
      <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/[0.04] p-[min(8vw,5rem)] shadow-[0_35px_120px_-45px_rgba(59,130,246,0.55)] backdrop-blur-3xl">
        <BackgroundOrbs />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.82, 0.48, 0.99] }}
          className="relative space-y-10"
        >
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-1 text-xs uppercase tracking-[0.35em] text-slate-200/80 backdrop-blur">
              Motion Architecture Studio
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-6xl">
                Animations that choreograph emotion, intuition, and delight.
              </h1>
              <p className="max-w-2xl text-lg text-slate-200/80 md:text-xl">
                We craft living interfaces powered by cinematic storytelling, tactile feedback, and
                human-centered motion design. Every pixel moves with purpose.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link
                href="#foundations"
                className="inline-flex items-center justify-center rounded-full bg-white/90 px-7 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-blue-500/20 transition hover:bg-white"
              >
                Explore the craft
              </Link>
              <Link
                href="#timeline"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-slate-100/90 transition hover:border-white/40 hover:bg-white/10"
              >
                View the journey
              </Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
            {heroMetrics.map((metric) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: [0.21, 0.82, 0.48, 0.99] }}
                className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.35em] text-slate-300/70">
                  {metric.label}
                </p>
                <p className="mt-4 text-3xl font-semibold text-white">{metric.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <div className="relative mt-12">
          <Marquee />
        </div>
      </section>

      <section id="foundations" className="space-y-12">
        <SectionTitle
          eyebrow="Foundations"
          title="A holistic methodology for timeless motion experiences."
          description="We blend film theory, interaction design, and system thinking to deliver motion that clarifies complex ideas and invites deeper engagement."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {featureHighlights.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section id="timeline" className="space-y-12">
        <SectionTitle
          eyebrow="Process"
          title="From atmosphere to amplification."
          description="Our end-to-end motion pipeline ensures consistency at scale without sacrificing handcrafted nuance."
        />
        <MotionTimeline events={timelineEvents} />
      </section>

      <section id="showcase" className="space-y-12">
        <SectionTitle
          eyebrow="Showcase"
          title="Immersive canvases that move audiences."
          description="A selection from our archive where dynamic storytelling unlocked measurable product impact."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {showcaseItems.map((item) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.21, 0.82, 0.48, 0.99] }}
              className={`relative overflow-hidden rounded-3xl border bg-white/[0.03] p-8 shadow-xl backdrop-blur-xl ${item.accent}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.04] to-white/[0.08]" />
              <div className="relative space-y-5">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-slate-300/80">{item.summary}</p>
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.35em] text-slate-100/60">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-black/30 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="toolkit" className="space-y-12 rounded-[3rem] border border-white/10 bg-white/[0.03] p-[min(7vw,4rem)] shadow-[0_40px_100px_-50px_rgba(248,113,113,0.45)] backdrop-blur-2xl">
        <SectionTitle
          eyebrow="Toolkit"
          title="Tools that empower experimentation."
          description="Our internal platforms accelerate iteration, align teams, and keep motion design accessible to everyone in the organization."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {toolkitItems.map((tool) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.23, 0.82, 0.39, 0.99] }}
              className="rounded-3xl border border-white/10 bg-black/40 p-6 shadow-lg backdrop-blur"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white/95">{tool.title}</h3>
                  <p className="mt-3 text-slate-300/80">{tool.detail}</p>
                </div>
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-sm font-semibold text-white/70">
                  {tool.title.split(" ")[0]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-8 text-center text-slate-900 shadow-inner shadow-white/10 md:flex-row md:items-center md:justify-between md:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-black/80">
              Ready to orchestrate your next story?
            </h3>
            <p className="mt-2 text-black/65">
              Book a discovery workshop and get a playable motion prototype within 72 hours.
            </p>
          </div>
          <Link
            href="mailto:hello@aurora-atelier.studio"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            hello@aurora-atelier.studio
          </Link>
        </div>
      </section>
    </main>
  );
}
