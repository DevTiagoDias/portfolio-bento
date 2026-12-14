import { Layers } from "lucide-react";
import { ProfileData } from "@/types/portfolio";
import { BentoCard } from "./BentoCard";

interface StackCardProps {
  stack: ProfileData["stack"];
}

export function StackCard({ stack }: StackCardProps) {
  return (
    <BentoCard className="md:col-span-2 lg:col-span-4">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-neutral-300">
        <Layers className="h-4 w-4 text-neutral-400" />
        <h2>Stack Técnica</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stack.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {group.category}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-[#141414] px-3 py-1 text-xs text-neutral-200 transition hover:border-white/25 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}