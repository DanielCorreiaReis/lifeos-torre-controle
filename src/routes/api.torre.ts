import { createFileRoute } from "@tanstack/react-router";

import { montarPayload } from "@/server/openclaw/payload";

/**
 * Payload completo da Torre. Existe além do carregamento das telas para que o
 * Jarvis (ou um `curl` no VPS) consiga inspecionar o que a Torre está lendo do
 * OpenClaw sem abrir o navegador.
 */
export const Route = createFileRoute("/api/torre")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(await montarPayload(), {
          headers: { "cache-control": "no-store" },
        }),
    },
  },
});
