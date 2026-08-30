import type { CustosTorre } from "@/lib/torre";

import { CAMINHOS } from "./caminhos";
import { lerJson, lerJsonlFinal } from "./fs";

/** Uma linha do `llm-usage.jsonl`. Todos os campos são opcionais e variam por provider. */
type LinhaUso = {
  ts?: string;
  timestamp?: string;
  agent?: string;
  provider?: string;
  model?: string;
  prompt_tokens?: number;
  completion_tokens?: number;
  usage?: {
    input?: number;
    inputTokens?: number;
    output?: number;
    outputTokens?: number;
    cached_tokens?: number;
    cacheReadTokens?: number;
    cacheWriteTokens?: number;
    cost?: { total?: number };
  };
};

type TabelaPrecos = Record<string, { input?: number; output?: number }>;

const entrada = (l: LinhaUso) =>
  l.usage?.inputTokens ?? l.usage?.input ?? l.prompt_tokens ?? 0;
const saida = (l: LinhaUso) =>
  l.usage?.outputTokens ?? l.usage?.output ?? l.completion_tokens ?? 0;
const quando = (l: LinhaUso) => new Date(l.ts ?? l.timestamp ?? 0);

/**
 * Custo por linha: usa o valor que o provider reportou; se não houver, calcula
 * pela tabela de preços local. Sem nenhum dos dois, a chamada entra como
 * "sem preço" em vez de virar zero silencioso — o painel precisa mostrar a
 * cobertura da precificação, não fingir que tudo custou nada.
 */
function custoDaLinha(l: LinhaUso, precos: TabelaPrecos): { custo: number; precificado: boolean } {
  const reportado = l.usage?.cost?.total;
  if (typeof reportado === "number" && Number.isFinite(reportado)) {
    return { custo: reportado, precificado: true };
  }
  const preco = l.model ? precos[l.model] : undefined;
  if (preco && (preco.input !== undefined || preco.output !== undefined)) {
    const custo =
      (entrada(l) / 1_000_000) * (preco.input ?? 0) + (saida(l) / 1_000_000) * (preco.output ?? 0);
    return { custo, precificado: true };
  }
  return { custo: 0, precificado: false };
}

export async function lerCustos(): Promise<CustosTorre | null> {
  const linhas = await lerJsonlFinal<LinhaUso>(CAMINHOS.uso());
  if (linhas.length === 0) return null;

  const precos = (await lerJson<TabelaPrecos>(CAMINHOS.precos())) ?? {};

  const agora = new Date();
  const mesAtual = agora.getMonth();
  const anoAtual = agora.getFullYear();
  const anterior = new Date(anoAtual, mesAtual - 1, 1);

  let custoMes = 0;
  let custoMesAnterior = 0;
  let totalTokens = 0;
  let chamadas = 0;
  let semPreco = 0;

  const porDia = new Map<string, number>();
  const porAgente = new Map<
    string,
    { modelos: Set<string>; tokens: number; chamadas: number; custo: number }
  >();
  const porModelo = new Map<
    string,
    { entrada: number; saida: number; chamadas: number; custo: number; precificado: boolean }
  >();

  for (const l of linhas) {
    const data = quando(l);
    if (Number.isNaN(data.getTime())) continue;

    const { custo, precificado } = custoDaLinha(l, precos);
    const tokens = entrada(l) + saida(l);
    const noMes = data.getMonth() === mesAtual && data.getFullYear() === anoAtual;

    if (noMes) {
      custoMes += custo;
      totalTokens += tokens;
      chamadas += 1;
      if (!precificado) semPreco += 1;
      const dia = String(data.getDate());
      porDia.set(dia, (porDia.get(dia) ?? 0) + custo);
    } else if (
      data.getMonth() === anterior.getMonth() &&
      data.getFullYear() === anterior.getFullYear()
    ) {
      custoMesAnterior += custo;
    }

    if (!noMes) continue;

    const nomeAgente = l.agent ?? "não identificado";
    const agente = porAgente.get(nomeAgente) ?? {
      modelos: new Set<string>(),
      tokens: 0,
      chamadas: 0,
      custo: 0,
    };
    if (l.model) agente.modelos.add(l.model);
    agente.tokens += tokens;
    agente.chamadas += 1;
    agente.custo += custo;
    porAgente.set(nomeAgente, agente);

    const nomeModelo = l.model ?? "não identificado";
    const modelo = porModelo.get(nomeModelo) ?? {
      entrada: 0,
      saida: 0,
      chamadas: 0,
      custo: 0,
      precificado: true,
    };
    modelo.entrada += entrada(l);
    modelo.saida += saida(l);
    modelo.chamadas += 1;
    modelo.custo += custo;
    if (!precificado) modelo.precificado = false;
    porModelo.set(nomeModelo, modelo);
  }

  if (chamadas === 0) return null;

  const diasNoMes = new Date(anoAtual, mesAtual + 1, 0).getDate();
  const arredondar = (v: number) => Number(v.toFixed(2));

  return {
    resumo: {
      custoMes: arredondar(custoMes),
      custoMesAnterior: arredondar(custoMesAnterior),
      totalTokens,
      chamadas,
      coberturaPrecificacao: Math.round(((chamadas - semPreco) / chamadas) * 100),
      chamadasSemPreco: semPreco,
      origem: "sessões locais do OpenClaw + ledger + tabela de preços",
    },
    diario: Array.from({ length: diasNoMes }, (_, i) => ({
      dia: String(i + 1),
      custo: arredondar(porDia.get(String(i + 1)) ?? 0),
    })),
    porAgente: [...porAgente.entries()]
      .map(([agente, v]) => ({
        agente,
        modelos: [...v.modelos],
        tokens: v.tokens,
        chamadas: v.chamadas,
        custo: arredondar(v.custo),
      }))
      .sort((a, b) => b.custo - a.custo),
    porModelo: [...porModelo.entries()]
      .map(([modelo, v]) => ({
        modelo,
        entrada: v.entrada,
        saida: v.saida,
        chamadas: v.chamadas,
        custo: arredondar(v.custo),
        semPreco: !v.precificado,
      }))
      .sort((a, b) => b.custo - a.custo),
  };
}
