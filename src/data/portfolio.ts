import { ProfileData } from "@/types/portfolio";

export const portfolioData: ProfileData = {
  name: "Tiago Dias",
  role: "Desenvolvedor de Software",
  bio: "Construindo aplicações web, automações e sistemas focados em performance e arquitetura limpa.",
  location: "Porto Alegre, RS",
  email: "tiago68dias@gmail.com",
  githubUsername: "DevTiagoDias",
  linkedinUrl: "https://linkedin.com/in/DevTiagoDias",
  currentFocus: "Arquitetura modular com Next.js e TypeScript",
  stack: [
    { category: "Linguagens", items: ["TypeScript", "Python", "C", "SQL"] },
    { category: "Web", items: ["Next.js", "React", "Node.js", "Tailwind CSS"] },
    { category: "Dados & Ferramentas", items: ["Pandas", "Git", "Linux", "Docker"] },
  ],
  projects: [
    {
      title: "Projeto Principal",
      description: "Descrição objetiva do problema resolvido e da arquitetura utilizada.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      repoUrl: "https://github.com/seu-usuario/projeto-1",
      liveUrl: "https://projeto-1.vercel.app",
      featured: true,
    },
    {
      title: "Pipeline de Automação",
      description: "Script de processamento de dados e geração automatizada de relatórios.",
      tags: ["Python", "Pandas", "SQL"],
      repoUrl: "https://github.com/DevTiagoDias/SAP-QA32-Automation",
    },
  ],
  timeline: [
    {
      title: "Análise de Dados & Automação",
      organization: "Empresa / Experiência",
      period: "2025 - 2026",
      description: "Automação de relatórios com Python, Pandas, Power Query e dashboards em Power BI.",
      type: "work",
    },
    {
      title: "Bacharelado em Ciência da Computação",
      organization: "UFRGS",
      period: "2026 - Atual",
      description: "Algoritmos, programação em C, circuitos digitais, lógica e engenharia de software.",
      type: "education",
    },
  ],
};