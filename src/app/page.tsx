import { portfolioData } from "@/data/portfolio";
import { BentoCard } from "@/components/bento/BentoCard";
import { GithubCard } from "@/components/bento/GithubCard";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050505] px-4 py-12 text-neutral-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Card Principal (2x2) */}
        <BentoCard className="flex flex-col justify-between md:col-span-2 md:row-span-2">
          <div>
            <span className="inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              Disponível para projetos e oportunidades
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {portfolioData.name}
            </h1>
            <p className="mt-1 text-lg text-neutral-400">{portfolioData.role}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              {portfolioData.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${portfolioData.email}`}
              className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200"
            >
              Entrar em contato
            </a>
            <a
              href={portfolioData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </BentoCard>

        {/* GitHub ao vivo (2x1) */}
        <GithubCard username={portfolioData.githubUsername} />

        {/* Status atual (1x1) */}
        <BentoCard className="flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>Construindo agora</span>
          </div>
          <p className="mt-4 text-sm font-medium text-neutral-200">
            {portfolioData.currentFocus}
          </p>
        </BentoCard>

        {/* Localização (1x1) */}
        <BentoCard className="flex flex-col justify-between">
          <MapPin className="h-5 w-5 text-neutral-400" />
          <div>
            <p className="text-xs text-neutral-500">Localização</p>
            <p className="text-sm font-medium text-neutral-200">
              {portfolioData.location}
            </p>
          </div>
        </BentoCard>

        {/* Projetos em destaque (2 cards de 2x1) */}
        {portfolioData.projects.map((project) => (
          <BentoCard key={project.title} className="flex flex-col justify-between md:col-span-2">
            <div>
              <div className="flex items-start justify-between">
                <h2 className="text-lg font-semibold text-white">{project.title}</h2>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/10 p-1.5 text-neutral-400 transition hover:text-white"
                  aria-label={`Repositório de ${project.title}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-2 text-sm text-neutral-400">{project.description}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>
        ))}

        {/* Stack Técnica (4x1) */}
        <BentoCard className="md:col-span-2 lg:col-span-4">
          <h2 className="mb-4 text-sm font-medium text-neutral-400">Stack Técnica</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {portfolioData.stack.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {group.category}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-[#141414] px-3 py-1 text-xs text-neutral-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>
    </main>
  );
}