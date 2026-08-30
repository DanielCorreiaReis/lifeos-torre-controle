import type { ColunaTarefa, Tarefa } from "@/data/estrategico";

import { CAMINHOS } from "./caminhos";
import { lerJson } from "./fs";
import { idSlug, semAcento } from "./texto";

type TarefaBruta = {
  id?: string;
  title?: string;
  status?: string;
  ownerAgent?: string;
  agent?: string;
  source?: string;
  project?: string;
  priority?: string;
  nextStep?: string;
  lastEvidence?: string;
  lastEvidenceAt?: string;
  updatedAt?: string;
  createdAt?: string;
};

/** Mapeia o status livre do OpenClaw para as colunas do quadro da Torre. */
export function paraColuna(status: string | undefined): ColunaTarefa {
  const s = semAcento(status ?? "");
  if (/(concluid|fechad|done|complete)/.test(s)) return "Concluído";
  if (/(revis|validac|review|prova)/.test(s)) return "Revisão";
  if (/(bloquead|aguardando|blocked|waiting|aprovac)/.test(s)) return "Aguardando Daniel";
  if (/(execuc|andamento|doing|progress|ativo)/.test(s)) return "Em execução";
  return "Projetos Planejados";
}

function paraPrioridade(valor: string | undefined): Tarefa["prioridade"] {
  const p = semAcento(valor ?? "");
  if (/(alta|high|p0|p1|urgente|critic)/.test(p)) return "alta";
  if (/(baixa|low|p3|p4)/.test(p)) return "baixa";
  return "média";
}

export async function lerTarefas(): Promise<Tarefa[] | null> {
  const dados = await lerJson<{ tasks?: TarefaBruta[] } | TarefaBruta[]>(CAMINHOS.tarefas());
  if (dados === null) return null;

  const lista = Array.isArray(dados) ? dados : (dados.tasks ?? []);
  if (!Array.isArray(lista) || lista.length === 0) return null;

  return lista
    .filter((t) => (t.title ?? "").trim() !== "")
    .map((t, i) => {
      const projeto = t.source ?? t.project ?? "Sem projeto";
      return {
        id: t.id ?? `tarefa-${i}`,
        titulo: t.title ?? "",
        agente: t.ownerAgent ?? t.agent ?? "Não atribuído",
        coluna: paraColuna(t.status),
        prioridade: paraPrioridade(t.priority),
        // `proximoPasso` é opcional no tipo e o tsconfig usa
        // exactOptionalPropertyTypes: só incluir a chave quando houver valor.
        ...(t.nextStep ?? t.lastEvidence
          ? { proximoPasso: (t.nextStep ?? t.lastEvidence) as string }
          : {}),
        projeto,
        projetoId: idSlug(projeto),
        objetivo: "Operação do LifeOS",
        objetivoId: "lifeos",
      } satisfies Tarefa;
    });
}
