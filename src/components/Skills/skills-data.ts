export const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: "frontend",
    items: ["React (TSX/JSX)", "Next.js", "Vue", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend",
    icon: "backend",
    items: ["Node.js", "NestJS", "Python", "REST APIs"],
  },
  {
    title: "Banco de Dados",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "Prisma"],
  },
  {
    title: "Ferramentas",
    icon: "tools",
    items: ["Git", "Linux", "Deploy (Vercel)", "Deploy (Netlify)"],
  },
  {
    title: "Prática Profissional",
    icon: "practices",
    items: [
      "Front-end e Back-end",
      "Lógica de negócio",
      "Integração com APIs",
      "Versionamento",
    ],
  },
] as const;

export type SkillGroup = (typeof SKILL_GROUPS)[number];
