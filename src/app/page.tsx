import Link from "next/link";
import { BookOpen, Clock3, Gem, Target, Trophy } from "lucide-react";
import { navigation } from "@/components/navigation";
import { ProgressCard } from "@/components/progress-card";

const indicators = [
  { title: "Campanha", icon: BookOpen, color: "text-pink-300" },
  { title: "Platina", icon: Trophy, color: "text-violet-300" },
  { title: "Conclusão 100%", icon: Target, color: "text-orange-300" },
  { title: "Colecionáveis", icon: Gem, color: "text-fuchsia-300" },
];

const shortcuts = navigation.filter(({ href }) => href !== "/");

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="hero rounded-2xl border border-pink-300/20 px-5 py-8 sm:px-9 sm:py-10" aria-labelledby="welcome-title">
        <p className="mb-3 text-sm font-semibold text-pink-200">Visão geral</p>
        <h1 id="welcome-title" className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
          Leonida Tracker
        </h1>
        <p className="mt-3 max-w-md leading-relaxed text-zinc-200">
          Boas-vindas! Acompanhe seu progresso na campanha, na platina e na conclusão de GTA VI para PS5.
        </p>
      </section>

      <section aria-labelledby="progress-title">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 id="progress-title" className="text-xl font-bold">Seu progresso</h2>
          <p className="text-sm text-zinc-400">Indicadores demonstrativos</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {indicators.map((indicator) => (
            <ProgressCard key={indicator.title} {...indicator} value={0} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[3fr_2fr]">
        <section className="panel p-5" aria-labelledby="shortcuts-title">
          <h2 id="shortcuts-title" className="mb-4 text-xl font-bold">Atalhos</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {shortcuts.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-zinc-200 hover:border-pink-300/40 hover:bg-pink-300/10">
                <Icon size={17} className="shrink-0 text-pink-300" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        </section>

        <section className="panel p-5" aria-labelledby="activity-title">
          <h2 id="activity-title" className="text-xl font-bold">Atividades recentes</h2>
          <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-6 text-center">
            <Clock3 className="mx-auto mb-3 text-violet-300" aria-hidden="true" />
            <p className="font-medium">Nenhuma atividade registrada</p>
            <p className="mt-1 text-sm text-zinc-400">As atividades aparecerão aqui quando o acompanhamento estiver disponível.</p>
          </div>
        </section>
      </div>

      <footer className="border-t border-white/10 pt-5 text-sm text-zinc-400">
        Projeto não oficial, sem afiliação com a Rockstar Games.
      </footer>
    </div>
  );
}
