export function BackgroundOrbs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-52 -left-32 h-[28rem] w-[28rem] rounded-full bg-aurora-start/40 blur-3xl animate-pulse-glow" />
      <div className="absolute top-[30%] -right-24 h-[32rem] w-[32rem] rounded-full bg-ocean-mid/40 blur-3xl animate-slow-spin" />
      <div className="absolute -bottom-36 left-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-ember-start/35 blur-3xl animate-float-y" />
    </div>
  );
}
