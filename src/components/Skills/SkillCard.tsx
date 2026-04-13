import { Code2, Database, Server, Sparkles, Wrench } from "lucide-react";

import type { SkillGroup } from "@/components/Skills/skills-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SkillCardProps = {
  group: SkillGroup;
};

function CardIcon({ icon }: { icon: SkillGroup["icon"] }) {
  if (icon === "frontend") return <Code2 className="size-4 text-cyan-400" />;
  if (icon === "backend") return <Server className="size-4 text-cyan-400" />;
  if (icon === "database") return <Database className="size-4 text-cyan-400" />;
  if (icon === "tools") return <Wrench className="size-4 text-cyan-400" />;

  return <Sparkles className="size-4 text-cyan-400" />;
}

export function SkillCard({ group }: SkillCardProps) {
  return (
    <Card className="h-fit gap-2 rounded-xl border-cyan-200/12 bg-slate-900/38 py-3 text-slate-100 shadow-none">
      <CardHeader className="px-3.5">
        <CardTitle className="flex items-center gap-2 text-[1rem] leading-tight font-semibold sm:text-[1.1rem]">
          <CardIcon icon={group.icon} />
          {group.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-3.5">
        <ul className="flex flex-wrap gap-1.5">
          {group.items.map((item) => (
            <li key={item}>
              <Badge
                variant="outline"
                className="rounded-full border-cyan-200/14 bg-slate-800/70 px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-slate-100"
              >
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
