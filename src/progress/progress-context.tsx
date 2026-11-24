"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { findEntry } from "./catalog";
import { activityLimit, initialProgress, readProgress, resetProgressState, saveProgress, type ProgressState } from "./storage";

interface ProgressContextValue extends ProgressState {
  ready: boolean;
  setEntryCompleted: (id: string, completed: boolean) => void;
  toggleSpoilers: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const hasChanged = useRef(false);

  useEffect(() => {
    let cancelled = false;

    // Restaura após a hidratação, mantendo o primeiro HTML igual no servidor e no navegador.
    queueMicrotask(() => {
      if (!cancelled) setProgress(readProgress());
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (progress === null || !hasChanged.current) return;

    const failed = !saveProgress(progress);
    // O aviso acompanha o resultado do armazenamento, sem modificar o progresso.
    queueMicrotask(() => setSaveFailed(failed));
  }, [progress]);

  function setEntryCompleted(id: string, completed: boolean) {
    if (!findEntry(id)) return;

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
    <ProgressContext.Provider value={{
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
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress deve ser usado dentro de ProgressProvider.");
  return context;
}
