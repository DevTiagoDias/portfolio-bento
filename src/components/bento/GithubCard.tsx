import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { BentoCard } from "./BentoCard";

interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

export async function GithubCard({ username }: { username: string }) {
  let repos: GithubRepo[] = [];

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=3`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      }
    );

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        repos = data;
      }
    }
  } catch {
    repos = [];
  }

  return (
    <BentoCard className="md:col-span-2">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-300">
          <GithubIcon className="h-4 w-4 text-white" />
          <span>Atividade recente no GitHub</span>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-400 transition hover:text-white"
        >
          @{username}
        </a>
      </div>

      {repos.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3 transition hover:border-white/15 hover:bg-white/[0.05]"
            >
              <span className="truncate text-sm font-medium text-neutral-100">
                {repo.name}
              </span>
              <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                <span className="truncate">{repo.language || "Code"}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="flex items-center gap-0.5">
                    <Star className="h-3 w-3" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <GitFork className="h-3 w-3" /> {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-400">
            Repositórios indisponíveis no momento. Confira o perfil completo no
            GitHub.
          </p>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
          >
            Abrir perfil
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </BentoCard>
  );
}