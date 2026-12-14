import { Bot, CheckCircle2, Circle, Sparkles } from "lucide-react";
import { RoadmapStep } from "@/types/portfolio";
import { BentoCard } from "./BentoCard";

interface RoadmapCardProps {
  steps: RoadmapStep[];
}

const statusConfig = {
  completed: {
    label: "Concluído",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    barClass: "bg-emerald-400",
    cardClass: "border-emerald-500/20 bg-emerald-500/[0.03]",
  },
  in_progress: {
    label: "Em andamento",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    barClass: "bg-emerald-400",
    cardClass: "border-emerald-500/25 bg-white/[0.03]",
  },
  upcoming: {
    label: "Próximo",
    badgeClass: "border-white/10 bg-white/5 text-neutral-400",
    barClass: "bg-neutral-600",
    cardClass: "border-white/5 bg-white/[0.015]",
  },
};

export function RoadmapCard({ steps }: RoadmapCardProps) {
  return (
    <BentoCard className="md:col-span-2 lg:col-span-4">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-200">
          <Bot className="h-4 w-4 text-emerald-400" />
          <h2>Roadmap: Engenharia de Agentes de IA</h2>
        </div>
        <span className="text-xs text-neutral-500">
          Evolução prática do conceito à produção
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => {
          const config = statusConfig[step.status];

          return (
            <div
              key={step.level}
              className={`flex flex-col justify-between rounded-xl border p-4 transition hover:border-white/20 ${config.cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                    {step.level}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${config.badgeClass}`}
                  >
                    {step.status === "completed" && (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {step.status === "in_progress" && (
                      <Sparkles className="h-3 w-3" />
                    )}
                    {step.status === "upcoming" && (
                      <Circle className="h-2.5 w-2.5" />
                    )}
                    {config.label}
                  </span>
                </div>

                <h3 className="mt-2.5 text-sm font-semibold text-white">
                  {step.title}
                </h3>

                <ul className="mt-3 space-y-1.5">
                  {step.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-neutral-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-600" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500">Progresso</span>
                  <span className="font-mono text-neutral-300">
                    {step.progress}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${config.barClass}`}
                    style={{ width: `${step.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BentoCard>
  );
}