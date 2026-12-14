import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types/portfolio";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { BentoCard } from "./BentoCard";

interface ProjectCardProps {
  project: Project;
  fullWidth?: boolean;
}

export function ProjectCard({ project, fullWidth = false}: ProjectCardProps) {
  return (
    <BentoCard
      className={`flex flex-col justify-between md:col-span-2 ${
        fullWidth ? "lg:col-span-4" : ""
      }`}
    >
      <div>
        {project.image && (
          <div className="mb-4 overflow-hidden rounded-xl border border-white/10 bg-black/40">
            <img
              src={project.image}
              alt={`Preview do projeto ${project.title}`}
              className="h-44 w-full object-cover transition duration-300 hover:scale-[1.02]"
            />
          </div>
        )}

        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-white">
              {project.title}
            </h2>
            {project.featured && (
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-400">
                Destaque
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 p-1.5 text-neutral-400 transition hover:border-white/20 hover:text-white"
                aria-label={`Repositório de ${project.title}`}
                title="Ver código no GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 p-1.5 text-neutral-400 transition hover:border-white/20 hover:text-white"
                aria-label={`Abrir ${project.title}`}
                title="Ver projeto no ar"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
          {project.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-1 text-xs text-neutral-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </BentoCard>
  );
}