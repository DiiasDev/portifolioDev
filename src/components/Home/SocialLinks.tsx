import type { ComponentType, SVGProps } from "react";

type SocialLink = {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type SocialLinksProps = {
  links: SocialLink[];
};

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <ul className="flex items-center gap-3">
      {links.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-cyan-300/20 hover:bg-slate-900/60 hover:text-cyan-300"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
