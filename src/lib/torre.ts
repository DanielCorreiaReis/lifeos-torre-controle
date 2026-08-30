import type { AgenteDetalhe, Projeto, Tarefa } from "@/data/estrategico";
import type { Documento, ItemConteudo, Memoria, Rotina } from "@/data/operacao";

/**
 * Contrato entre o servidor (que lê o OpenClaw) e as telas.
 *
 * Cada seção é anulável de propósito: `null` significa "o OpenClaw não forneceu
 * isto", e a tela cai no dado de demonstração só naquela seção. Assim um
 * arquivo ausente ou corrompido degrada um bloco, não o painel inteiro.
 */

export type ModoTorre = "demo" | "openclaw-readonly";

export type CustosTorre = {
  resumo: {
    custoMes: number;
    custoMesAnterior: number;
    totalTokens: number;
    chamadas: number;
    coberturaPrecificacao: number;
    chamadasSemPreco: number;
    origem: string;
  };
  diario: { dia: string; custo: number }[];
  porAgente: {
    agente: string;
    modelos: string[];
    tokens: number;
    chamadas: number;
    custo: number;
  }[];
  porModelo: {
    modelo: string;
    entrada: number;
    saida: number;
    chamadas: number;
    custo: number;
    semPreco: boolean;
  }[];
};

export type ConteudoTorre = {
  resumo: {
    textosFinais: number;
    manifests: number;
    relatoriosPremium: number;
    ultimoArtefato: string;
  };
  estagios: { label: string; itens: ItemConteudo[] }[];
};

export type DiagnosticoTorre = {
  configEncontrada: boolean;
  stateDir: string;
  configPath: string;
  agentesMapeados: number;
  entradasOcultas: number;
  configAtualizadaEm: string | null;
  secoesReais: string[];
  secoesEmDemo: string[];
};

export type TorrePayload = {
  modo: ModoTorre;
  geradoEm: string;
  diagnostico: DiagnosticoTorre;
  agentes: AgenteDetalhe[] | null;
  tarefas: Tarefa[] | null;
  projetos: Projeto[] | null;
  rotinas: Rotina[] | null;
  memorias: Memoria[] | null;
  documentos: Documento[] | null;
  conteudo: ConteudoTorre | null;
  custos: CustosTorre | null;
};

/** Payload usado quando não há OpenClaw legível — todas as telas ficam em demo. */
export const payloadDemo = (motivo: Partial<DiagnosticoTorre> = {}): TorrePayload => ({
  modo: "demo",
  geradoEm: new Date().toISOString(),
  diagnostico: {
    configEncontrada: false,
    stateDir: "",
    configPath: "",
    agentesMapeados: 0,
    entradasOcultas: 0,
    configAtualizadaEm: null,
    secoesReais: [],
    secoesEmDemo: [...SECOES],
    ...motivo,
  },
  agentes: null,
  tarefas: null,
  projetos: null,
  rotinas: null,
  memorias: null,
  documentos: null,
  conteudo: null,
  custos: null,
});

export const SECOES = [
  "agentes",
  "tarefas",
  "projetos",
  "rotinas",
  "memorias",
  "documentos",
  "conteudo",
  "custos",
] as const;

/** Seções que continuam em demo por decisão de escopo: o OpenClaw não as modela. */
export const SEM_EQUIVALENTE_NO_OPENCLAW = [
  "Objetivos",
  "Aprovações",
  "Insights",
  "Financeiro",
] as const;
