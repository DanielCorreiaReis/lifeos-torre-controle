import { createServerFn } from "@tanstack/react-start";

import { payloadDemo, type TorrePayload } from "./torre";

/**
 * Busca o payload da Torre. No servidor executa direto; no cliente vira uma
 * chamada RPC. O import do leitor é dinâmico de propósito: mantém `node:fs`
 * fora do grafo do bundle do navegador.
 */
export const obterPayloadTorre = createServerFn({ method: "GET" }).handler(
  async (): Promise<TorrePayload> => {
    try {
      const { montarPayload } = await import("@/server/openclaw/payload");
      return await montarPayload();
    } catch (erro) {
      // Ambiente sem acesso a disco (preview do Lovable, por exemplo).
      console.error("[torre] leitura do OpenClaw indisponível, usando demo:", erro);
      return payloadDemo();
    }
  },
);
