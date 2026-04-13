import { ABOUT_STATS } from "@/components/about/about-data";

export function AboutStatsGrid() {
  return (
    <div className="grid w-full max-w-[356px] grid-cols-2 gap-4">
      {ABOUT_STATS.map((stat) => (
        <article
          key={stat.label}
          className="rounded-2xl border border-cyan-200/12 bg-slate-900/45 px-6 py-5 backdrop-blur-sm"
        >
          <p className="text-5xl leading-none font-semibold tracking-[-0.02em] text-cyan-400">
            {stat.value}
          </p>
          <p className="mt-4 text-sm leading-snug text-slate-400">{stat.label}</p>
        </article>
      ))}
    </div>
  );
}
