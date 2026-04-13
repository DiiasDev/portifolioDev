import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { ProjectItem } from "@/components/Projects/projects-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProjectCardProps = {
  project: ProjectItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const fallbackPreview = project.previewImages?.[0]?.src;

  return (
    <Card className="h-full gap-3 rounded-2xl border-cyan-200/12 bg-slate-900/38 py-4 text-slate-100 shadow-none md:h-[760px]">
      <CardHeader className="space-y-2 px-5">
        <CardTitle className="text-[1.45rem] leading-tight font-semibold">
          {project.title}
        </CardTitle>
        <p className="text-[1.02rem] leading-snug font-medium text-cyan-400">
          {project.subtitle}
        </p>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col px-5 text-[0.96rem] leading-relaxed text-slate-300">
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1 [scrollbar-width:thin]">
          <p>{project.description}</p>

          <p>
            <span className="font-semibold text-slate-100">Problema:</span>{" "}
            {project.problem}
          </p>

          <div className="border-t border-white/8 pt-4">
            <p className="font-semibold text-slate-100">Principais funcionalidades:</p>
            <ul className="mt-2 space-y-1.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <p>
            <span className="font-semibold text-slate-100">Impacto:</span>{" "}
            {project.impact}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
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

          {project.previewImages && project.previewImages.length > 0 ? (
            <div className="space-y-2 border-t border-white/8 pt-4">
              <p className="font-semibold text-slate-100">Prévia do sistema:</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {project.previewImages.map((image) => (
                  <Link
                    key={image.src}
                    href={image.src}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group relative block aspect-[16/10] overflow-hidden rounded-lg border border-cyan-200/12 bg-slate-900/60"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 46vw, (max-width: 1280px) 24vw, 18vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-3">
          {project.demoUrl ? (
            <Button
              asChild
              size="lg"
              className="h-10 rounded-xl bg-cyan-400 px-4 text-[0.98rem] font-semibold text-slate-950 hover:bg-cyan-300"
            >
              <Link href={project.demoUrl} target="_blank" rel="noreferrer noopener">
                <ArrowUpRight className="size-4" />
                Ver demo
              </Link>
            </Button>
          ) : fallbackPreview ? (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-10 rounded-xl border-cyan-200/18 bg-transparent px-4 text-[0.98rem] font-semibold text-slate-100 hover:bg-white/5 hover:text-slate-100"
            >
              <Link href={fallbackPreview} target="_blank" rel="noreferrer noopener">
                <ArrowUpRight className="size-4" />
                Ver prévias
              </Link>
            </Button>
          ) : (
            <Button
              size="lg"
              variant="outline"
              disabled
              className="h-10 rounded-xl border-cyan-200/18 bg-transparent px-4 text-[0.98rem] font-semibold text-slate-300"
            >
              Demo em breve
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
