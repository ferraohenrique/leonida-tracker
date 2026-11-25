import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  return {
    agentRules: false,
    ...(phase === PHASE_DEVELOPMENT_SERVER && {
      allowedDevOrigins: Object.values(networkInterfaces()).flatMap((addresses) =>
        (addresses ?? []).filter(({ family }) => family === "IPv4").map(({ address }) => address),
      ),
    }),
  };
}
