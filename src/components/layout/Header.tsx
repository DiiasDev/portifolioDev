import Link from "next/link";
import { CodeXml, Sun } from "lucide-react";

const NAV_ITEMS = [
  { label: "Início", href: "/home#inicio" },
  { label: "Sobre", href: "/home#sobre" },
  { label: "Habilidades", href: "/home#habilidades" },
  { label: "Projetos", href: "/home#projetos" },
  { label: "Experiência", href: "/home#experiencia" },
  { label: "Contato", href: "/home#contato" },
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#030817]/85 text-slate-100 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-[1240px] items-center gap-4 px-6 lg:px-8">
        <Link
          href="/home"
          className="flex shrink-0 items-center gap-2.5 text-xl font-semibold tracking-[-0.02em] text-slate-100 md:text-[1.8rem]"
        >
          <CodeXml className="size-5 text-cyan-400" strokeWidth={2.2} />
          <span className="leading-none">Portfolio</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Alternar tema"
          className="ml-auto inline-flex size-10 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-100 md:ml-0"
        >
          <Sun className="size-5" strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
