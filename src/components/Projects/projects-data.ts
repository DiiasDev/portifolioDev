export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  features: string[];
  impact: string;
  stack: string[];
  demoUrl?: string;
  repositoryUrl?: string;
  previewImages?: { src: string; alt: string }[];
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "cidade-dorme",
    title: "Cidade Dorme",
    subtitle:
      "Aplicação web mobile inspirada no jogo presencial para partidas fluidas entre amigos",
    description:
      "Aplicação web criada para digitalizar a dinâmica social do jogo Cidade Dorme com uma experiência fluida no celular, interface imersiva e regras claras em cada etapa da partida.",
    problem:
      "No formato presencial, o fluxo depende de mediação manual e pode causar confusão em ordem, sigilo de papéis e resolução de ações, reduzindo o ritmo do jogo.",
    features: [
      "Configuração completa da partida (jogadores, papéis, tempo e ordem)",
      "Cadastro de jogadores com nome e avatar",
      "Definição de ordem manual ou automática",
      "Revelação de papéis em sigilo por jogador",
      "Execução de ações noturnas, votação e eliminação por rodada",
      "Condição de vitória com resultado final (cidade ou bandidos)",
      "Persistência local com localStorage para manter estado sem backend",
      "Suporte a PWA com manifest e service worker para experiência de app instalado",
    ],
    impact:
      "Transforma uma brincadeira presencial em produto digital utilizável em qualquer encontro, combinando foco em UX mobile, regras centralizadas com POO e execução local sem custo de infraestrutura.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Framer Motion",
      "shadcn/ui",
      "Radix UI",
      "Lucide React",
      "POO",
      "localStorage",
      "PWA",
    ],
    demoUrl: "https://cidade-dorme-six.vercel.app/",
  },
  {
    id: "colegio-viva",
    title: "Colégio Vivá",
    subtitle: "Site institucional com foco em captação de novos alunos",
    description:
      "Projeto freelancer desenvolvido de ponta a ponta para construir uma presença digital sólida e profissional para o Colégio Vivá, alinhando performance, experiência do usuário e objetivos de negócio.",
    problem:
      "A escola precisava de um site moderno e confiável para fortalecer autoridade institucional e transformar visitantes em contatos qualificados.",
    features: [
      "Arquitetura modular com Next.js App Router e componentização reutilizável",
      "Páginas institucionais completas: Home, Sobre, Proposta Pedagógica, Estrutura, Segmentos e Contato",
      "Estratégia de conversão com CTAs e integração direta com WhatsApp",
      "Experiência responsiva mobile-first e estrutura otimizada para SEO local",
    ],
    impact:
      "Entrega de uma plataforma rápida, escalável e orientada a resultado, atuando como canal digital de posicionamento e geração de leads para o colégio.",
    stack: [
      "Next.js",
      "App Router",
      "TypeScript",
      "Tailwind CSS",
      "SEO",
      "WhatsApp",
      "Freelancer",
    ],
    demoUrl: "https://colegioviva.net/",
    repositoryUrl: "https://github.com/DiiasDev/site-colegio-viva",
  },
  {
    id: "monitoramento-inteligente-webcam",
    title: "Sistema de Monitoramento Inteligente com Webcam",
    subtitle: "Detecção de presença e gravação inteligente de eventos em Linux",
    description:
      "Sistema fullstack para monitoramento por webcam com captura contínua, detecção de movimento/presença e gravação automática com encerramento por inatividade, armazenando metadados de cada evento.",
    problem:
      "Monitoramento tradicional gera vídeos longos e pouco úteis, com alto custo de armazenamento e baixa eficiência para localizar eventos relevantes.",
    features: [
      "Serviço modular de captura e processamento com Python 3.12+, FastAPI e OpenCV",
      "Persistência com PostgreSQL, SQLAlchemy e Alembic para modelagem e versionamento",
      "Autenticação JWT com hash seguro (bcrypt/argon2)",
      "Painel web com React, Vite e TypeScript para listar, reproduzir e baixar gravações",
      "Infraestrutura local em Linux com Docker e Docker Compose para deploy simplificado",
      "Arquitetura pronta para evolução com Redis, filas assíncronas e modelos de visão computacional (YOLO)",
    ],
    impact:
      "Projeto demonstra arquitetura de sistemas, visão computacional e engenharia fullstack com base escalável, organizada e preparada para evolução contínua.",
    stack: [
      "Python 3.12+",
      "FastAPI",
      "OpenCV",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Docker",
      "Docker Compose",
      "Linux",
    ],
  },
  {
    id: "byncode",
    title: "Byncode",
    subtitle: "Sistema de gestão empresarial modular com visão SaaS",
    description:
      "Plataforma de gestão empresarial criada para centralizar operações de uma empresa de tecnologia, cobrindo serviços, financeiro, estoque e acompanhamento estratégico em um único sistema.",
    problem:
      "Processos administrativos e operacionais estavam descentralizados, reduzindo produtividade e dificultando controle de indicadores e fluxo comercial.",
    features: [
      "Gestão de produtos e serviços com controle financeiro, estoque e permissões de usuários",
      "Tabelas totalmente editáveis, com possibilidade de exibir os campos desejados por operação",
      "Emissão de orçamento e geração de OS vinculada ao orçamento com um clique",
      "Dashboard com métricas estratégicas e relatórios operacionais/financeiros",
      "Arquitetura modular com NestJS + Next.js, preparada para evolução SaaS multi-tenant",
    ],
    impact:
      "Sistema estruturado para escalar como produto, consolidando boas práticas de engenharia (SOLID, Clean Architecture) e aumentando a eficiência operacional do negócio.",
    stack: [
      "NestJS",
      "Next.js",
      "App Router",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "JWT",
      "Tailwind CSS",
      "shadcn/ui",
      "PWA",
      "Docker",
      "Docker Compose",
    ],
    previewImages: [
      { src: "/byn1.png", alt: "Byncode - Dashboard e visão geral" },
      { src: "/byn2.png", alt: "Byncode - Gestão de clientes e registros" },
      { src: "/byn3.png", alt: "Byncode - Controle financeiro e métricas" },
      { src: "/byn4.png", alt: "Byncode - Fluxo de orçamento e operações" },
      { src: "/byn5.png", alt: "Byncode - Tela operacional com tabelas editáveis" },
      { src: "/byn6.png", alt: "Byncode - Orçamento gerado com resumo financeiro" },
    ],
  },
  {
    id: "conciliacao-financeira-interna",
    title: "Sistema Interno de Conciliação Financeira",
    subtitle: "Fechamento mensal com comparação automática entre planilhas e extrato",
    description:
      "Sistema interno criado para centralizar conferência operacional e financeira, reduzindo trabalho manual e padronizando o fechamento mensal com rastreabilidade.",
    problem:
      "A conferência era feita manualmente entre planilhas de funcionários e extratos bancários, gerando retrabalho, inconsistências e baixa velocidade no fechamento.",
    features: [
      "Criação de acerto mensal por período com consolidado por funcionário",
      "Upload de tabelas dos funcionários e extratos para processamento unificado",
      "Matching automático por cliente, valor, data e forma de recebimento",
      "Aplicação de regras de negócio (incluindo comissão padrão de 70%)",
      "Classificação de lançamentos em OK ou Divergente com visão consolidada e exportação",
    ],
    impact:
      "Aumenta a confiabilidade do fechamento, reduz erro humano e acelera a análise financeira com base auditável para operação e tomada de decisão.",
    stack: [
      "Frappe Framework",
      "React",
      "Tailwind CSS",
      "MUI",
      "Conciliação Financeira",
      "Exportação Excel",
    ],
  },
];
