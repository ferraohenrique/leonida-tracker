import Link from "next/link";
import { AchievementDashboard } from "@/components/achievement-dashboard";
import { DashboardProgress } from "@/components/dashboard-progress";
import { navigation } from "@/components/navigation";
import { RealCampaignProgress } from "@/components/real-campaign-progress";
import { ResetProgress } from "@/components/reset-progress";
import { RecentActivities } from "@/components/recent-activities";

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

      <RealCampaignProgress />
      <AchievementDashboard />
      <ResetProgress real />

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

        <div className="space-y-5">
          <RecentActivities real />

        </div>
      </div>
      <details className="panel space-y-4 p-4">
        <summary className="cursor-pointer font-semibold">Modo demonstrativo · dados fictícios</summary>
        <DashboardProgress />
        <RecentActivities />
      </details>
    </div>
  );
}
