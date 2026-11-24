"use client";

import { createContext, useContext, useEffect, useRef, useState, type Context, type ReactNode } from "react";
import { findMission } from "@/missions/catalog";
import { findEntry } from "./catalog";
import { activityLimit, initialProgress, missionStorageKey, readProgress, resetProgressState, saveProgress, storageKey, type ProgressState } from "./storage";

interface ProgressContextValue extends ProgressState {
  ready: boolean;
  setEntryCompleted: (id: string, completed: boolean) => void;
  toggleSpoilers: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const MissionProgressContext = createContext<ProgressContextValue | null>(null);
const acceptsDemo = (id: string) => findEntry(id) !== undefined;
const acceptsMission = (id: string) => findMission(id) !== undefined;

function ProgressScope({ children, context, storage, acceptsId }: {
  children: ReactNode;
  context: Context<ProgressContextValue | null>;
  storage: string;
  acceptsId: (id: string) => boolean;
}) {
  const Provider = context.Provider;
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const hasChanged = useRef(false);

  useEffect(() => {
    let cancelled = false;

    // Restaura após a hidratação, mantendo o primeiro HTML igual no servidor e no navegador.
    queueMicrotask(() => {
      if (!cancelled) setProgress(readProgress(storage, acceptsId));
    });

    return () => {
      cancelled = true;
    };
  }, [storage, acceptsId]);

  useEffect(() => {
    if (progress === null || !hasChanged.current) return;

    const failed = !saveProgress(progress, storage);
    // O aviso acompanha o resultado do armazenamento, sem modificar o progresso.
    queueMicrotask(() => setSaveFailed(failed));
  }, [progress, storage]);

  function setEntryCompleted(id: string, completed: boolean) {
    if (!acceptsId(id)) return;

    hasChanged.current = true;
    setProgress((current) => {
      if (!current || current.completedIds.includes(id) === completed) return current;

      return {
        ...current,
        completedIds: completed
          ? [...current.completedIds, id]
          : current.completedIds.filter((entryId) => entryId !== id),
        activities: [{ entryId: id, completed }, ...current.activities].slice(0, activityLimit),
      };
    });
  }

  function toggleSpoilers() {
    hasChanged.current = true;
    setProgress((current) => current && { ...current, showSpoilers: !current.showSpoilers });
  }

  function resetProgress() {
    hasChanged.current = true;
    setProgress((current) => current && resetProgressState(current));
  }

  return (
    <Provider value={{
      ...(progress ?? initialProgress),
      ready: progress !== null,
      setEntryCompleted,
      toggleSpoilers,
      resetProgress,
    }}>
      {saveFailed && (
        <p role="status" className="border-b border-orange-300/20 bg-orange-300/10 px-4 py-2 text-sm text-orange-200">
          O navegador não conseguiu salvar as alterações. Elas ficarão disponíveis nesta sessão.
        </p>
      )}
      {children}
    </Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress deve ser usado dentro de ProgressProvider.");
  return context;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  return (
    <ProgressScope context={ProgressContext} storage={storageKey} acceptsId={acceptsDemo}>
      <ProgressScope context={MissionProgressContext} storage={missionStorageKey} acceptsId={acceptsMission}>
        {children}
      </ProgressScope>
    </ProgressScope>
  );
}

export function useMissionProgress() {
  const context = useContext(MissionProgressContext);
  if (!context) throw new Error("useMissionProgress deve ser usado dentro de ProgressProvider.");
  return context;
}
