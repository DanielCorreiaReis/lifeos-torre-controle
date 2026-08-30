import type { Rotina } from "@/data/operacao";

import { CAMINHOS } from "./caminhos";
import { lerJson } from "./fs";

type JobBruto = {
  id?: string;
  name?: string;
  description?: string;
  schedule?: { expr?: string; tz?: string };
  enabled?: boolean;
  agentId?: string;
  delivery?: { channel?: string };
  payload?: { message?: string };
};

/**
 * Traduz a expressão cron para a cadência em linguagem natural que a tela usa.
 * Os rótulos são os mesmos do painel do curso.
 */
export function cadenciaLegivel(expr: string | undefined): { cadencia: string; hora: string } {
  const e = (expr ?? "").trim();
  if (e === "" || e === "-" || e === "—") return { cadencia: "sob demanda", hora: "Manual" };

  const partes = e.split(/\s+/);
  if (partes.length < 5) return { cadencia: "sob demanda", hora: e };

  const [minuto, hora, diaMes, , diaSemana] = partes as [string, string, string, string, string];
  const horarios = hora.includes(",")
    ? hora
        .split(",")
        .map((h) => `${h.padStart(2, "0")}:${(minuto === "*" ? "00" : minuto).padStart(2, "0")}`)
        .join(", ")
    : `${hora.replace("*", "00").padStart(2, "0")}:${(minuto === "*" ? "00" : minuto).padStart(2, "0")}`;

  if (hora.includes(",")) return { cadencia: "múltiplas rodadas", hora: horarios };
  if (diaSemana !== "*") return { cadencia: "semanal", hora: horarios };
  if (diaMes !== "*") return { cadencia: "janela diária", hora: `dia ${diaMes}, ${horarios}` };
  return { cadencia: "diário", hora: horarios };
}

export async function lerRotinas(): Promise<Rotina[] | null> {
  const dados = await lerJson<{ jobs?: JobBruto[] } | JobBruto[]>(CAMINHOS.cron());
  if (dados === null) return null;

  const lista = Array.isArray(dados) ? dados : (dados.jobs ?? []);
  if (!Array.isArray(lista) || lista.length === 0) return null;

  return lista.map((j, i) => {
    const { cadencia, hora } = cadenciaLegivel(j.schedule?.expr);
    return {
      id: j.id ?? `rotina-${i}`,
      nome: j.name ?? j.id ?? `Rotina ${i + 1}`,
      descricao: j.description ?? j.payload?.message ?? "Sem descrição registrada",
      cadencia,
      hora,
      cron: j.schedule?.expr ?? "—",
      timezone: j.schedule?.tz ?? "America/Sao_Paulo",
      agente: j.agentId ?? "não atribuído",
      entrega: j.delivery?.channel ?? "não definida",
      ativa: j.enabled !== false,
      // O jobs.json não guarda histórico de execução; o cron é a fonte do
      // agendamento, não do que já rodou.
      ultimaExecucao: "não registrada",
      proximaExecucao: j.enabled === false ? "—" : "conforme agendamento",
    } satisfies Rotina;
  });
}
