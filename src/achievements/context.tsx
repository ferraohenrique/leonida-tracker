"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { mapItemsFor, mappedRequirementIds } from "@/map/real";
import { findEgg, isMarkableEggId } from "@/easter-eggs/catalog";
import type { Requirement } from "./completion";
import { achievementKey, emptyAchievements, parseAchievements, trophyIds, validCount, type AchievementProgress } from "./progress";

interface ContextValue {
  ready: boolean;
  saved: AchievementProgress;
  setMapItem: (requirement: string, id: string, completed: boolean) => void;
  setMapCountMode: (requirement: string, enabled: boolean) => void;
  revealedEggs: ReadonlySet<string>;
  toggleEggReveal: (id: string) => void;
  setEggFound: (id: string, found: boolean) => void;
  reset: () => void;
  setTrophy: (id: string, value: boolean) => void;
  setValue: (requirement: Requirement, update: (value: number) => number) => void;
}

const Context = createContext<ContextValue | null>(null);

export function AchievementProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<AchievementProgress | null>(null);
  const [revealedEggs, setRevealedEggs] = useState<ReadonlySet<string>>(() => new Set());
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
    if (!trophyIds.has(id)) return;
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
      if (!previous || previous.mapModes?.includes(requirement.id)) return previous;
      const current = previous.values[requirement.id] ?? 0;
      const next = validCount(update(current), maximum);
      return next === null || next === current ? previous : { ...previous, values: { ...previous.values, [requirement.id]: next } };
    });
  }

  function setMapItem(requirement: string, id: string, completed: boolean) {
    if (!mapItemsFor(requirement).includes(id)) return;
    changed.current = true;
    setSaved((previous) => {
      if (!previous) return previous;
      const items = previous.items[requirement] ?? [];
      if (items.includes(id) === completed) return previous;
      return { ...previous, items: { ...previous.items, [requirement]: completed ? [...items, id] : items.filter((item) => item !== id) } };
    });
  }

  function setMapCountMode(requirement: string, enabled: boolean) {
    if (!mappedRequirementIds.includes(requirement)) return;
    changed.current = true;
    setSaved((previous) => {
      if (!previous) return previous;
      const modes = new Set(previous.mapModes);
      if (enabled) modes.add(requirement);
      else modes.delete(requirement);
      return { ...previous, mapModes: [...modes] };
    });
  }

  function toggleEggReveal(id: string) {
    if (!findEgg(id)) return;
    setRevealedEggs((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function setEggFound(id: string, found: boolean) {
    if (!isMarkableEggId(id)) return;
    changed.current = true;
    setSaved((previous) => {
      if (!previous) return previous;
      const current = previous.easterEggs ?? [];
      if (current.includes(id) === found) return previous;
      return { ...previous, easterEggs: found ? [...current, id] : current.filter((value) => value !== id) };
    });
  }

  function reset() {
    changed.current = true;
    setSaved((previous) => previous && { ...emptyAchievements });
  }

  return (
    <Context.Provider value={{ ready: saved !== null, saved: saved ?? emptyAchievements, setTrophy, setValue, setMapItem, setMapCountMode, revealedEggs, toggleEggReveal, setEggFound, reset }}>
      {saveFailed && <p role="status" className="bg-orange-300/10 px-4 py-2 text-sm text-orange-200">Não foi possível acessar o progresso de troféus, metas e descobertas no navegador.</p>}
      {children}
    </Context.Provider>
  );
}

export function useAchievements() {
  const context = useContext(Context);
  if (!context) throw new Error("useAchievements deve ser usado dentro de AchievementProvider.");
  return context;
}
