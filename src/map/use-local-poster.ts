"use client";

import { useEffect, useState } from "react";
import { calibratedPoster, posterDimensions, type Affine } from "./calibration";

export interface PosterFrame {
  url: string;
  transform: Affine;
}

type PosterState =
  | { status: "loading" | "disabled" }
  | { status: "ready"; frame: PosterFrame }
  | { status: "failed"; message: string };

export function useLocalPoster(enabled: boolean) {
  const [state, setState] = useState<PosterState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled || process.env.NODE_ENV !== "development") return;

    const controller = new AbortController();
    let url: string | undefined;

    async function load() {
      const response = await fetch("/api/mapa-local/calibracao", { signal: controller.signal });
      if (!response.ok) throw new Error("Não foi possível ler Leonida_Map_Calibration.json.");
      const calibration = calibratedPoster(await response.json());

      const imageResponse = await fetch("/api/mapa-local/poster", { signal: controller.signal });
      if (!imageResponse.ok) throw new Error("Não foi possível ler Leonida_Map_Poster.jpg.");
      const blob = await imageResponse.blob();
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(blob);

      const image = new Image();
      image.src = url;
      await image.decode().catch(() => { throw new Error("Não foi possível abrir Leonida_Map_Poster.jpg como uma imagem."); });
      if (controller.signal.aborted) return;
      if (image.naturalWidth !== posterDimensions.width || image.naturalHeight !== posterDimensions.height) {
        throw new Error("O JPG local precisa medir 2.805 × 3.840 pixels.");
      }
      setState({ status: "ready", frame: { url, transform: calibration.transform } });
    }

    void load().catch((error) => {
      if (controller.signal.aborted) return;
      if (url) URL.revokeObjectURL(url);
      setState({ status: "failed", message: error instanceof Error ? error.message : "Falha no carregamento do pôster local." });
    });

    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [attempt, enabled]);

  return {
    state: !enabled || process.env.NODE_ENV !== "development" ? { status: "disabled" } as const : state,
    retry: () => { setState({ status: "loading" }); setAttempt((current) => current + 1); },
  };
}
