import { Briefcase, GraduationCap } from "lucide-react";
import { TimelineItem } from "@/types/portfolio";
import { BentoCard } from "./BentoCard";

interface TimelineCardProps {
  items: TimelineItem[];
}

export function TimelineCard({ items }: TimelineCardProps) {
  return (
    <BentoCard className="md:col-span-2 lg:col-span-4">
      <h2 className="mb-5 text-sm font-medium text-neutral-300">
        Trajetória
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.type === "work" ? Briefcase : GraduationCap;

          return (
            <div
              key={`${item.title}-${item.period}`}
              className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-neutral-300">
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs text-neutral-500">{item.period}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-neutral-400">
                  {item.organization}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </BentoCard>
  );
}