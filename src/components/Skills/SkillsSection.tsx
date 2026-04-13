import { SkillCard } from "@/components/Skills/SkillCard";
import { SKILL_GROUPS } from "@/components/Skills/skills-data";

export function SkillsSection() {
  return (
    <section
      id="habilidades"
      className="min-h-[calc(100svh-5rem)] border-t border-white/8 bg-[#020817] py-16 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[980px] px-6 lg:px-7">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-cyan-400 sm:text-5xl">
            Habilidades
          </h2>
          <p className="mt-3 text-base text-slate-400 sm:text-lg">
            Tecnologias e práticas que domino e utilizo no dia a dia.
          </p>
        </header>

        <div className="mt-10 grid items-start gap-4 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <SkillCard key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
