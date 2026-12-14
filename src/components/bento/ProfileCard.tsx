"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { ProfileData } from "@/types/portfolio";
import { BentoCard } from "./BentoCard";

interface ProfileCardProps {
  profile: Pick<
    ProfileData,
    "name" | "role" | "bio" | "email" | "githubUsername" | "linkedinUrl"
  >;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <BentoCard className="flex flex-col justify-between md:col-span-2 md:row-span-2">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Disponível para projetos e oportunidades
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-lg text-neutral-400">{profile.role}</p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
          {profile.bio}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              E-mail copiado
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copiar e-mail
            </>
          )}
        </button>

        <a
          href={`mailto:${profile.email}`}
          aria-label="Enviar e-mail"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
        >
          <Mail className="h-4 w-4" />
        </a>

        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
        >
          <LinkedinIcon className="h-4 w-4" />
          LinkedIn
        </a>

        <a
          href={`https://github.com/${profile.githubUsername}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
        </a>
      </div>
    </BentoCard>
  );
}