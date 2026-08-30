import type { FaseProjeto, Projeto, Saude } from "@/data/estrategico";

import { CAMINHOS } from "./caminhos";
import { lerTexto } from "./fs";
import { idSlug, semAcento } from "./texto";

/**
 * `PROJETOS.md` é um quadro em markdown, não um JSON. O formato de linha vem do
 * Mission Control do curso:
 *
 *   ## Seção
 *   [STATUS] nome | owner | eta | prioridade | evidência | próximo passo | atualizado
 */

type Interpretacao = {
  fase: FaseProjeto;
  saude: Saude;
  progresso: number;
  bloqueado: boolean;
};

function interpretarStatus(status: string): Interpretacao {
  const s = semAcento(status);
  if (/(concluid|fechad)/.test(s))
    return { fase: "Concluído", saude: "Saudável", progresso: 100, bloqueado: false };
  if (/bloquead/.test(s))
    return { fase: "Em andamento", saude: "Crítico", progresso: 40, bloqueado: true };
  if (/(validac|prova)/.test(s))
    return { fase: "Revisão", saude: "Atenção", progresso: 80, bloqueado: false };
  if (/(execuc|andamento)/.test(s))
    return { fase: "Em andamento", saude: "Saudável", progresso: 55, bloqueado: false };
  if (/nova/.test(s))
    return { fase: "Planejamento", saude: "Saudável", progresso: 10, bloqueado: false };
  return { fase: "Planejamento", saude: "Saudável", progresso: 25, bloqueado: false };
}

function paraPrioridade(valor: string): Projeto["prioridade"] {
  const p = semAcento(valor);
  if (/(alta|high|p0|p1|critic)/.test(p)) return "Alta";
  if (/(baixa|low|p3|p4)/.test(p)) return "Baixa";
  return "Média";
}

export async function lerProjetos(): Promise<Projeto[] | null> {
  const texto = await lerTexto(CAMINHOS.projetos(), 120 * 1024);
  if (texto === null) return null;

  const projetos: Projeto[] = [];
  let secao = "Portfólio";

  for (const linhaBruta of texto.split("\n")) {
    const linha = linhaBruta.trim();
    if (linha === "") continue;

    const cabecalho = /^#{1,3}\s+(.*)$/.exec(linha);
    if (cabecalho?.[1]) {
      secao = cabecalho[1].replace(/[*_`]/g, "").trim();
      continue;
    }

    const comStatus = /^[-*]?\s*\[([^\]]+)\]\s*(.+)$/.exec(linha);
    if (!comStatus?.[1] || !comStatus[2]) continue;

    const campos = comStatus[2].split("|").map((c) => c.replace(/[*_`]/g, "").trim());
    // O formato exige 7 campos; linhas mais curtas são texto solto, não projeto.
    if (campos.length < 7) continue;

    const [nome, responsavel, eta, prioridade, evidencia, proximoPasso, atualizacao] = campos as [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ];
    if (nome === "") continue;

    const interpretacao = interpretarStatus(comStatus[1]);
    projetos.push({
      id: idSlug(nome),
      nome,
      objetivoId: idSlug(secao),
      objetivo: secao,
      progresso: interpretacao.progresso,
      saude: interpretacao.saude,
      fase: interpretacao.fase,
      status: comStatus[1].trim(),
      prioridade: paraPrioridade(prioridade),
      responsavel: responsavel || "Não atribuído",
      participantes: responsavel ? [responsavel] : [],
      eta: eta || "sem ETA",
      atualizacao: atualizacao || "—",
      evidencia: evidencia || "sem evidência registrada",
      proximoPasso: proximoPasso || "sem próximo passo registrado",
      ...(interpretacao.bloqueado ? { bloqueio: `Marcado como ${comStatus[1].trim()}` } : {}),
      // O quadro em markdown não tem datas de início e fim, então a timeline
      // mostra a barra cheia em vez de fingir um intervalo que não existe.
      inicioMes: 0,
      duracaoMeses: 12,
      marcos: [],
    });
  }

  return projetos.length > 0 ? projetos : null;
}
