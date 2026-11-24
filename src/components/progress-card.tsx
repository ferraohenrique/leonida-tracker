import type { LucideIcon } from "lucide-react";
import { ProgressBar } from "./progress-bar";

type ProgressCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
};

export function ProgressCard({ title, value, icon: Icon, color }: ProgressCardProps) {
  return (
    <article className="panel p-4 sm:p-5">
      <div className="flex flex-col items-start gap-2.5 min-[400px]:flex-row min-[400px]:items-center">
        <span className={`grid size-9 shrink-0 place-items-center rounded-lg bg-current/10 ${color}`}>
          <Icon size={18} aria-hidden="true" />
        </span>
        <h3 className="text-sm leading-snug font-semibold text-zinc-200">{title}</h3>
      </div>
      <p className="mt-4 mb-3 text-3xl leading-none font-bold tabular-nums">{value}<span className="ml-0.5 text-lg text-zinc-400">%</span></p>
      <ProgressBar label={`${title} (demonstrativo)`} value={value} color={color} />
    </article>
  );
}
