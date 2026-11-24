"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Requirement } from "./completion";
import { achievementKey, emptyAchievements, parseAchievements, validCount, type AchievementProgress } from "./progress";

interface ContextValue {
  ready: boolean;
  saved: AchievementProgress;
  setTrophy: (id: string, value: boolean) => void;
  setValue: (requirement: Requirement, update: (value: number) => number) => void;
}

const Context = createContext<ContextValue | null>(null);

export function AchievementProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<AchievementProgress | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const changed = useRef(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        setSaved(parseAchievements(localStorage.getItem(achievementKey)));
      } catch {
        setSaved(emptyAchievements);
        setSaveFailed(true);
      }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!saved || !changed.current) return;
    let failed = false;
    try {
      localStorage.setItem(achievementKey, JSON.stringify({ version: 1, ...saved }));
    } catch {
      failed = true;
    }
    queueMicrotask(() => setSaveFailed(failed));
  }, [saved]);

  function setTrophy(id: string, value: boolean) {
    changed.current = true;
    setSaved((previous) => {
      if (!previous || previous.obtained.includes(id) === value) return previous;
      return {
        ...previous,
        obtained: value ? [...previous.obtained, id] : previous.obtained.filter((candidate) => candidate !== id),
      };
    });
  }

  function setValue(requirement: Requirement, update: (value: number) => number) {
    if (requirement.kind === "related" || (requirement.kind === "distinct" && requirement.itemIds)) return;

    const maximum = requirement.kind === "boolean" ? 1 : requirement.available;
    changed.current = true;
    setSaved((previous) => {
      if (!previous) return previous;
      const current = previous.values[requirement.id] ?? 0;
      const next = validCount(update(current), maximum);
      return next === null || next === current ? previous : { ...previous, values: { ...previous.values, [requirement.id]: next } };
    });
  }

  return (
    <Context.Provider value={{ ready: saved !== null, saved: saved ?? emptyAchievements, setTrophy, setValue }}>
      {saveFailed && <p role="status" className="bg-orange-300/10 px-4 py-2 text-sm text-orange-200">Não foi possível acessar o progresso de troféus e 100% no navegador.</p>}
      {children}
    </Context.Provider>
  );
}

export function useAchievements() {
  const context = useContext(Context);
  if (!context) throw new Error("useAchievements deve ser usado dentro de AchievementProvider.");
  return context;
}
