type TechBadgesProps = {
  items: string[];
};

export function TechBadges({ items }: TechBadgesProps) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-cyan-200/15 bg-slate-900/50 px-3.5 py-1 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-300/30 hover:text-cyan-200 sm:text-base"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
