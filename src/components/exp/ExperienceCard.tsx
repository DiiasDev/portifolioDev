import { BriefcaseBusiness, CircleCheck } from "lucide-react";

import type { ExperienceItem } from "@/components/exp/exp-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type ExperienceCardProps = {
  item: ExperienceItem;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <Card className="rounded-2xl border-cyan-200/12 bg-slate-900/38 py-6 text-slate-100 shadow-none">
      <CardContent className="px-5 sm:px-7">
        <div className="flex items-start gap-4">
          <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10">
            <BriefcaseBusiness className="size-5 text-cyan-400" />
          </div>

          <div className="min-w-0">
            <h3 className="text-[1.42rem] leading-tight font-semibold text-slate-100">
              {item.role}
            </h3>
            <p className="mt-1 text-[1.03rem] leading-tight font-medium text-cyan-400">
              {item.company}
            </p>
            <p className="mt-1 text-sm text-slate-400">{item.period}</p>
          </div>
        </div>

        <ul className="mt-6 space-y-1.5 text-[1.01rem] leading-relaxed text-slate-300">
          {item.responsibilities.map((responsibility) => (
            <li key={responsibility} className="flex items-start gap-2">
              <span className="mt-2 block size-1.5 shrink-0 rounded-full bg-slate-500" />
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-white/8 pt-4">
          <p className="font-semibold text-slate-100">Contribuições:</p>
          <ul className="mt-2 space-y-1.5 text-[1rem] leading-relaxed text-slate-300">
            {item.contributions.map((contribution) => (
              <li key={contribution} className="flex items-start gap-2">
                <CircleCheck className="mt-1 size-4 shrink-0 text-cyan-400" />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <li key={tech}>
              <Badge
                variant="outline"
                className="rounded-full border-cyan-200/14 bg-slate-800/70 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-slate-100"
              >
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
