import { MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { BentoCard } from "@/components/bento/BentoCard";
import { ProfileCard } from "@/components/bento/ProfileCard";
import { GithubCard } from "@/components/bento/GithubCard";
import { ProjectCard } from "@/components/bento/ProjectCard";
import { RoadmapCard } from "@/components/bento/RoadmapCard";
import { TimelineCard } from "@/components/bento/TimelineCard";
import { StackCard } from "@/components/bento/StackCard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050505] px-4 py-12 text-neutral-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ProfileCard profile={portfolioData} />

        <GithubCard username={portfolioData.githubUsername} />

        <BentoCard className="flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>Foco atual</span>
          </div>
          <p className="mt-4 text-sm font-medium text-neutral-200">
            {portfolioData.currentFocus}
          </p>
        </BentoCard>

        <BentoCard className="flex flex-col justify-between">
          <MapPin className="h-5 w-5 text-neutral-400" />
          <div className="mt-4">
            <p className="text-xs text-neutral-500">Localização</p>
            <p className="text-sm font-medium text-neutral-200">
              {portfolioData.location}
            </p>
          </div>
        </BentoCard>

        {portfolioData.projects.map((project, index) => (
          <ProjectCard
          key={project.title}
          project={project}
          fullWidth={index === 0 && portfolioData.projects.length % 2 !== 0}
        />
        ))}

        <RoadmapCard steps={portfolioData.roadmap} />

        <TimelineCard items={portfolioData.timeline} />

        <StackCard stack={portfolioData.stack} />
      </div>
    </main>
  );
}