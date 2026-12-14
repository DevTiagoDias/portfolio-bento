import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BentoCard } from "@/components/bento/BentoCard";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-4 text-neutral-100">
      <BentoCard className="w-full max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Erro 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white">
          Página não encontrada
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o início
        </Link>
      </BentoCard>
    </main>
  );
}