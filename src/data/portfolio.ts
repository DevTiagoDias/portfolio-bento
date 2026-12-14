import { ProfileData } from "@/types/portfolio";

export const portfolioData: ProfileData = {
  name: "Tiago Dias",
  role: "Ciência da Computação | Automação, Dados & Agentes de IA",
  bio: "Desenvolvo automações em Python, sistemas web em TypeScript e soluções orientadas a dados. Atualmente focado em Engenharia de Agentes de IA, integração de LLMs e arquiteturas com RAG.",
  location: "Porto Alegre, RS",
  email: "tiago68dias@gmail.com",
  githubUsername: "DevTiagoDias",
  linkedinUrl: "https://www.linkedin.com/in/tiago-costa-3767b6326?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  currentFocus:
    "Python aplicado à IA e integração com APIs de LLMs (OpenAI e Gemini)",
  stack: [
    {
      category: "Linguagens",
      items: ["Python", "TypeScript", "JavaScript", "C", "SQL"],
    },
    {
      category: "Web & Back-end",
      items: ["Next.js", "React", "Node.js", "Tailwind CSS", "Supabase", "MySQL"],
    },
    {
      category: "IA, Dados & Ferramentas",
      items: [
        "Pandas",
        "OpenAI / Groq APIs",
        "Ollama",
        "Power BI",
        "Power Query",
        "Git & GitHub",
      ],
    },
  ],
  projects: [
    {
      title: "Trading Bot com Machine Learning",
      description:
        "Bot algorítmico em Python integrado ao MetaTrader 5 com meta-labeling via Random Forest, engenharia de indicadores técnicos, gestão de risco e alertas automáticos no Telegram.",
      tags: ["Python", "MetaTrader 5", "Random Forest", "Pandas", "Telegram API"],
      repoUrl: "https://github.com/DevTiagoDias/Trading-Bot",
      featured: true,
    },
    {
      title: "Pipeline de Automação e Dados",
      description:
        "Fluxo automatizado em produção para extração de relatórios no SAP GUI, limpeza e transformação de dados em Python (Pandas), pipelines em Power Query e dashboards no Power BI.",
      tags: ["Python", "Pandas", "SAP GUI", "Power Query", "Power BI"],
      repoUrl: "https://github.com/DevTiagoDias/SAP-QA32-Automation",
      featured: true,
    },
    {
      title: "Jogo de Exploração em C & Raylib",
      description:
        "Jogo 2D em grade com arquitetura modular em múltiplos arquivos, algoritmo recursivo de Flood Fill, leitura de mapas customizados por arquivo texto e ranking persistente.",
      tags: ["C", "Raylib", "Estruturas de Dados", "Flood Fill"],
      repoUrl: "https://github.com/DevTiagoDias/Dashing",
    },
  ],
  roadmap: [
    {
      level: "Base",
      title: "Programação para IA",
      topics: [
        "Pensamento computacional (100%)",
        "Python & IA Aplicada (25%)",
        "Automações e APIs de LLMs",
      ],
      progress: 62,
      status: "in_progress",
    },
    {
      level: "Nível 1",
      title: "Agentes com RAG",
      topics: [
        "Orquestração de agentes autônomos",
        "Tool calling e memória",
        "Busca semântica e bases vetoriais",
      ],
      progress: 0,
      status: "upcoming",
    },
    {
      level: "Nível 2",
      title: "ML, Deep Learning & Fine-Tuning",
      topics: [
        "Modelagem preditiva e redes neurais",
        "Avaliação de modelos",
        "Fine-tuning de LLMs",
      ],
      progress: 0,
      status: "upcoming",
    },
    {
      level: "Nível 3",
      title: "MLOps em Produção",
      topics: [
        "Deploy escalável de agentes",
        "Monitoramento e observabilidade",
        "Controle de custo e latência",
      ],
      progress: 0,
      status: "upcoming",
    },
  ],
  timeline: [
    {
      title: "Automação de Processos e Análise de Dados",
      organization: "TK Elevator",
      period: "2025 - 2026",
      description:
        "Iniciei como jovem aprendiz e passei a atuar em suporte a sistemas, automação de extrações SAP, scripts em Python (Pandas), Power Query e dashboards no Power BI.",
      type: "work",
    },
    {
      title: "Bacharelado em Ciência da Computação",
      organization: "UFRGS",
      period: "2026 - Atual",
      description:
        "Formação em algoritmos, programação em C, circuitos digitais, lógica e desenvolvimento de software.",
      type: "education",
    },
  ],
};