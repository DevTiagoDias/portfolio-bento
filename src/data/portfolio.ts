import { ProfileData } from "@/types/portfolio";

export const portfolioData: ProfileData = {
  name: "Seu Nome",
  role: "Desenvolvedor de Software",
  bio: "Construindo aplicações web, automações e sistemas focados em performance e arquitetura limpa.",
  location: "Porto Alegre, RS",
  email: "seuemail@exemplo.com",
  githubUsername: "seu-usuario",
  linkedinUrl: "https://linkedin.com/in/seu-usuario",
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
      repoUrl: "https://github.com/seu-usuario/projeto-2",
    },
  ],
};