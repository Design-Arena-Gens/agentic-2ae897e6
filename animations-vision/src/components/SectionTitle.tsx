interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-3xl space-y-3">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-1 text-xs uppercase tracking-[0.35em] text-slate-200/90 backdrop-blur">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg text-slate-300/80">{description}</p>
      ) : null}
    </div>
  );
}
