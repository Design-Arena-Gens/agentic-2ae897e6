const phrases = [
  "Physics-based easing",
  "Micro-interactions",
  "Narrative transitions",
  "3D parallax realms",
  "Composable motion systems",
  "Responsive choreography",
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden rounded-full border border-white/10 bg-white/[0.05] py-3">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      <div className="flex animate-shimmer whitespace-nowrap bg-gradient-to-r from-white/10 via-white/80 to-white/10 bg-[length:200%_100%] bg-clip-text text-sm uppercase tracking-[0.55em] text-transparent">
        {[...phrases, ...phrases].map((phrase, index) => (
          <span key={`${phrase}-${index}`} className="mx-8">
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}
