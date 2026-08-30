import { createFileRoute } from "@tanstack/react-router";

import { montarPayload } from "@/server/openclaw/payload";

/**
 * Checagem rápida de saúde e de modo. É o primeiro comando do roteiro de
 * instalação: `curl localhost:3021/api/health` diz na hora se a Torre achou o
 * OpenClaw ou se caiu em demo, e por quê.
 */
export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => {
        const payload = await montarPayload();
        return Response.json(
          {
            status: "healthy",
            name: "Torre de Controle · LifeOS",
            mode: payload.modo,
            generatedAt: payload.geradoEm,
            openclawConfigFound: payload.diagnostico.configEncontrada,
            stateDir: payload.diagnostico.stateDir,
            configPath: payload.diagnostico.configPath,
            agents: payload.diagnostico.agentesMapeados,
            hiddenEntries: payload.diagnostico.entradasOcultas,
            sectionsLive: payload.diagnostico.secoesReais,
            sectionsDemo: payload.diagnostico.secoesEmDemo,
          },
          { headers: { "cache-control": "no-store" } },
        );
      },
    },
  },
});
