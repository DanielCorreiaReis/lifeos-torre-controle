import path from "node:path";

import type { AgenteDetalhe, StatusAgente } from "@/data/estrategico";

import { agentesOcultos, CAMINHOS, configPath } from "./caminhos";
import { lerJson, listarArquivos, modificadoEm, tempoRelativo } from "./fs";

/** Formato de `openclaw.json` — só o que a Torre precisa, tudo opcional. */
type ConfigOpenClaw = {
  agents?: {
    list?: Array<{
      id?: string;
      name?: string;
      identity?: { name?: string; theme?: string };
      model?: { primary?: string; fallbacks?: string[] };
      tools?: { profile?: string; alsoAllow?: string[] };
    }>;
  };
};

export type AgenteBruto = {
  id: string;
  nome: string;
  tema: string;
  modelo: string;
  fallbacks: number;
  perfilFerramentas: string;
  ferramentasExtras: string[];
  ultimaSessaoEm: Date | null;
  sessoes: number;
};

export type LeituraAgentes = {
  ok: boolean;
  brutos: AgenteBruto[];
  ocultos: number;
  configModificadaEm: Date | null;
};

const NAO_DECLARADO = "Não declarado no openclaw.json";

/**
 * Lê os agentes de `openclaw.json`. É esta leitura que decide o modo da Torre:
 * sem config legível ou sem agentes na lista, tudo cai para demo.
 */
export async function lerAgentes(): Promise<LeituraAgentes> {
  const cfg = await lerJson<ConfigOpenClaw>(configPath());
  const lista = cfg?.agents?.list;
  if (!Array.isArray(lista) || lista.length === 0) {
    return { ok: false, brutos: [], ocultos: 0, configModificadaEm: null };
  }

  const ocultar = agentesOcultos();
  const visiveis = lista.filter((a) => {
    const id = (a.id ?? "").toLowerCase();
    return id !== "" && !ocultar.some((padrao) => id.includes(padrao));
  });

  const brutos = await Promise.all(
    visiveis.map(async (a) => {
      const id = a.id ?? "";
      const sessoes = await estatisticaDeSessoes(id);
      return {
        id,
        nome: a.identity?.name ?? a.name ?? id,
        tema: a.identity?.theme ?? "",
        modelo: a.model?.primary ?? "não definido",
        fallbacks: a.model?.fallbacks?.length ?? 0,
        perfilFerramentas: a.tools?.profile ?? "",
        ferramentasExtras: a.tools?.alsoAllow ?? [],
        ultimaSessaoEm: sessoes.ultima,
        sessoes: sessoes.total,
      } satisfies AgenteBruto;
    }),
  );

  return {
    ok: brutos.length > 0,
    brutos,
    ocultos: lista.length - visiveis.length,
    configModificadaEm: await modificadoEm(configPath()),
  };
}

async function estatisticaDeSessoes(id: string): Promise<{ ultima: Date | null; total: number }> {
  const dir = path.join(CAMINHOS.agentes(), id, "sessions");
  const arquivos = await listarArquivos(dir, {
    extensoes: [".jsonl"],
    maximo: 500,
    profundidade: 1,
  });
  if (arquivos.length === 0) return { ultima: null, total: 0 };
  const ultima = arquivos.reduce<Date | null>(
    (maior, a) => (maior === null || a.modificadoEm > maior ? a.modificadoEm : maior),
    null,
  );
  return { ultima, total: arquivos.length };
}

/**
 * Deriva o status operacional pela recência da última sessão. O OpenClaw não
 * declara status, então a atividade recente é a melhor evidência disponível.
 */
function statusPorRecencia(ultima: Date | null): StatusAgente {
  if (ultima === null) return "Ocioso";
  const horas = (Date.now() - ultima.getTime()) / 3_600_000;
  if (horas < 1) return "Trabalhando";
  if (horas < 24) return "Monitorando";
  if (horas < 24 * 7) return "Aguardando";
  return "Ocioso";
}

/**
 * Converte o agente bruto no tipo que as telas já consomem. Campos que o
 * OpenClaw não fornece ficam explicitamente marcados como não declarados, em
 * vez de inventados — a Torre não deve fabricar informação sobre autonomia.
 */
export function paraAgenteDetalhe(
  bruto: AgenteBruto,
  extras: {
    tarefas: AgenteDetalhe["tarefas"];
    projetos: string[];
    atividades: AgenteDetalhe["atividades"];
    emAndamento: number;
    bloqueios: number;
  },
): AgenteDetalhe {
  const status = statusPorRecencia(bruto.ultimaSessaoEm);
  const faz = [
    bruto.tema || "Domínio não descrito no openclaw.json",
    bruto.perfilFerramentas ? `Perfil de ferramentas: ${bruto.perfilFerramentas}` : null,
    bruto.ferramentasExtras.length > 0
      ? `Também pode usar: ${bruto.ferramentasExtras.join(", ")}`
      : null,
  ].filter((v): v is string => v !== null);

  return {
    id: bruto.id,
    nome: bruto.nome,
    inicial: bruto.nome.slice(0, 1).toUpperCase(),
    especialidade: bruto.tema || "Especialidade não descrita",
    status,
    atividade:
      extras.atividades[0]?.texto ??
      (bruto.ultimaSessaoEm ? "Última sessão registrada" : "Nenhuma sessão registrada"),
    ha: tempoRelativo(bruto.ultimaSessaoEm),
    emAndamento: extras.emAndamento,
    bloqueios: extras.bloqueios,
    missao: bruto.tema || "Missão não descrita no openclaw.json",
    faz,
    naoFaz: [NAO_DECLARADO],
    uptime: `${bruto.sessoes} ${bruto.sessoes === 1 ? "sessão" : "sessões"}`,
    ultimaExecucao: tempoRelativo(bruto.ultimaSessaoEm),
    proximaExecucao: "definida pelo cron",
    integracoes: [
      bruto.modelo,
      ...(bruto.fallbacks > 0 ? [`${bruto.fallbacks} fallback(s)`] : []),
      ...bruto.ferramentasExtras.slice(0, 4),
    ],
    colaboracoes: [],
    podeSozinho: [NAO_DECLARADO],
    exigeAutorizacao: [NAO_DECLARADO],
    tarefas: extras.tarefas,
    projetos: extras.projetos,
    atividades: extras.atividades,
    recomendacoes: [],
  };
}
