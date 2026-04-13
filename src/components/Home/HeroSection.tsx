import Link from "next/link";
import { ArrowDown, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/Home/BrandIcons";
import { SocialLinks } from "@/components/Home/SocialLinks";
import { TechBadges } from "@/components/Home/TechBadges";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#020817]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(56,189,248,0.14),transparent_36%),radial-gradient(circle_at_78%_78%,rgba(34,211,238,0.10),transparent_34%)]" />

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-[1240px] items-center px-6 pb-20 pt-16 lg:px-8 lg:pb-24">
        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <span className="inline-flex rounded-full border border-cyan-300/15 bg-slate-900/70 px-4 py-1 text-xs font-semibold tracking-[0.08em] text-slate-100 uppercase sm:text-sm">
            Disponível para novas oportunidades
          </span>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold tracking-[-0.03em] text-slate-100 sm:text-6xl lg:text-7xl">
            Olá, eu sou{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 bg-clip-text text-transparent">
              Gabriel Leonardo Dias
            </span>
          </h1>

          <h2 className="mt-4 text-2xl font-medium text-slate-400 sm:text-3xl">
            Desenvolvedor Full Stack
          </h2>

          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-slate-400 sm:text-2xl">
            Transformando ideias em experiências digitais excepcionais. Crio
            aplicações web modernas, escaláveis e com experiências de usuário que
            encantam.
          </p>

          <div className="mt-8">
            <TechBadges
              items={["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"]}
            />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#projetos"
              className="inline-flex h-12 min-w-44 items-center justify-center rounded-xl bg-cyan-400 px-6 text-lg font-semibold text-[#03232c] transition-colors hover:bg-cyan-300"
            >
              Ver projetos
            </Link>

            <Link
              href="#contato"
              className="inline-flex h-12 min-w-52 items-center justify-center rounded-xl border border-cyan-200/20 bg-transparent px-6 text-lg font-semibold text-slate-200 transition-colors hover:bg-slate-800/40"
            >
              Entrar em contato
            </Link>
          </div>

          <div className="mt-9">
            <SocialLinks
              links={[
                {
                  href: "https://github.com",
                  label: "GitHub",
                  icon: GithubIcon,
                },
                {
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                  icon: LinkedinIcon,
                },
                {
                  href: "mailto:gabriel@example.com",
                  label: "E-mail",
                  icon: Mail,
                },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 md:block">
        <ArrowDown className="size-6 animate-bounce" />
      </div>
    </section>
  );
}
