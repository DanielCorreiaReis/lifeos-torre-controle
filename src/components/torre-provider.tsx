import { createContext, useContext, useMemo, type ReactNode } from "react";

import { todosAgentes, projetosEstrategicos, tarefas as tarefasDemo } from "@/data/estrategico";
import {
  custoDiario,
  custoPorAgente,
  custoPorModelo,
  documentos as documentosDemo,
  estagiosConteudo,
  memorias as memoriasDemo,
  resumoConteudo,
  resumoCustos,
  rotinas as rotinasDemo,
} from "@/data/operacao";
import { payloadDemo, type TorrePayload } from "@/lib/torre";

/**
 * Mescla o que veio do OpenClaw com os dados de demonstração, seção por seção.
 *
 * Cada tela consome daqui em vez de importar as constantes direto. Quando o
 * payload traz a seção, é dado real; quando vem `null`, cai no demo — e
 * `ehDemo()` permite avisar o usuário disso na interface, para o painel nunca
 * apresentar exemplo como se fosse a vida dele.
 */

type Torre = {
  modo: TorrePayload["modo"];
  diagnostico: TorrePayload["diagnostico"];
  agentes: typeof todosAgentes;
  tarefas: typeof tarefasDemo;
  projetos: typeof projetosEstrategicos;
  rotinas: typeof rotinasDemo;
  memorias: typeof memoriasDemo;
  documentos: typeof documentosDemo;
  conteudo: { resumo: typeof resumoConteudo; estagios: typeof estagiosConteudo };
  custos: {
    resumo: typeof resumoCustos;
    diario: typeof custoDiario;
    porAgente: typeof custoPorAgente;
    porModelo: typeof custoPorModelo;
  };
  ehDemo: (secao: SecaoTorre) => boolean;
};

export type SecaoTorre =
  | "agentes"
  | "tarefas"
  | "projetos"
  | "rotinas"
  | "memorias"
  | "documentos"
  | "conteudo"
  | "custos";

const montar = (payload: TorrePayload): Torre => ({
  modo: payload.modo,
  diagnostico: payload.diagnostico,
  agentes: payload.agentes ?? todosAgentes,
  tarefas: payload.tarefas ?? tarefasDemo,
  projetos: payload.projetos ?? projetosEstrategicos,
  rotinas: payload.rotinas ?? rotinasDemo,
  memorias: payload.memorias ?? memoriasDemo,
  documentos: payload.documentos ?? documentosDemo,
  conteudo: payload.conteudo ?? { resumo: resumoConteudo, estagios: estagiosConteudo },
  custos: payload.custos ?? {
    resumo: resumoCustos,
    diario: custoDiario,
    porAgente: custoPorAgente,
    porModelo: custoPorModelo,
  },
  ehDemo: (secao) => payload[secao] === null,
});

const TorreContext = createContext<Torre>(montar(payloadDemo()));

export function TorreProvider({
  payload,
  children,
}: {
  payload: TorrePayload;
  children: ReactNode;
}) {
  const valor = useMemo(() => montar(payload), [payload]);
  return <TorreContext.Provider value={valor}>{children}</TorreContext.Provider>;
}

export const useTorre = () => useContext(TorreContext);
