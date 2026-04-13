type AboutSkillBadgesProps = {
  title: string;
  items: readonly string[];
};

export function AboutSkillBadges({ title, items }: AboutSkillBadgesProps) {
  return (
    <div>
      <h4 className="text-sm font-semibold tracking-[0.08em] text-cyan-300 uppercase">
        {title}
      </h4>

      <ul className="mt-3 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-cyan-200/15 bg-slate-900/55 px-3.5 py-1 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-300/30 hover:text-cyan-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
