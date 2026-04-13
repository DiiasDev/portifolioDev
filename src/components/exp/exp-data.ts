export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
  contributions: string[];
  stack: string[];
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "grv-software",
    role: "Desenvolvedor P&D",
    company: "GRV Software",
    period: "1 ano e 3 meses",
    responsibilities: [
      "Manutenção e evolução de projetos existentes no frontend e backend.",
      "Apoio técnico em lógica de negócio, componentização e responsividade.",
      "Consumo e criação de APIs para integração entre módulos e serviços.",
      "Participação ativa na construção de novos projetos e funcionalidades.",
    ],
    contributions: [
      "Contribuí na padronização de componentes para acelerar novas entregas.",
      "Ajudei a reduzir retrabalho com melhorias estruturais em fluxos críticos.",
      "Atuei de ponta a ponta entre interface, regras de negócio e integração.",
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "APIs REST",
      "Responsividade",
    ],
  },
  {
    id: "freelancer",
    role: "Desenvolvedor Freelancer",
    company: "Projetos sob demanda",
    period: "1 ano",
    responsibilities: [
      "Entrega de soluções conforme necessidade de cada cliente.",
      "Desenvolvimento de sites estáticos e landing pages orientadas a conversão.",
      "Criação de mini SaaS com foco em organização, performance e escalabilidade.",
      "Condução técnica do projeto do planejamento até a entrega final.",
    ],
    contributions: [
      "Mantive consistência de qualidade mesmo em contextos e escopos variados.",
      "Estruturei projetos com arquitetura clara para facilitar manutenção futura.",
      "Combinei velocidade de entrega com boa experiência de uso para o cliente.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "APIs",
      "SaaS",
    ],
  },
];
