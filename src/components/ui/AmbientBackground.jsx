export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-70 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      {/* Top atmospheric cyan/indigo glow */}
      <div className="absolute -top-40 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-sky-500/15 via-indigo-500/10 to-transparent blur-[110px] dark:from-sky-500/18 dark:via-indigo-500/12" />

      {/* Lower ambient depth */}
      <div className="absolute -bottom-56 right-[-10%] h-[460px] w-[600px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-purple-500/8 to-transparent blur-[120px]" />

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0 opacity-[0.025] dark:opacity-[0.04]" />
    </div>
  );
}
