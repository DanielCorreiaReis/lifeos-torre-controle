import type { AgenteDetalhe } from "@/data/estrategico";
import { payloadDemo, SECOES, type TorrePayload } from "@/lib/torre";

import { lerAgentes, paraAgenteDetalhe } from "./agentes";
import { lerConteudo, lerDocumentos, lerMemorias } from "./biblioteca";
import { configPath, modoConfigurado, stateDir } from "./caminhos";
import { lerRotinas } from "./cron";
import { lerCustos } from "./custos";
import { lerProjetos } from "./projetos";
import { lerTarefas } from "./tarefas";

/**
 * Monta o payload da Torre a partir do OpenClaw local.
 *
 * A leitura é toda somente leitura e nunca lança: qualquer falha vira `null` na
 * seção correspondente, e a tela cai no dado de demonstração. É isso que
 * permite o mesmo build rodar no VPS (com dados reais) e no preview do Lovable
 * (sem disco nenhum).
 */
export async function montarPayload(): Promise<TorrePayload> {
  if (modoConfigurado() === "demo") {
    return payloadDemo({ stateDir: stateDir(), configPath: configPath() });
  }

  let leituraAgentes;
  try {
    leituraAgentes = await lerAgentes();
  } catch {
    leituraAgentes = null;
  }

  // Sem agentes legíveis não há OpenClaw utilizável: modo demo por inteiro.
  if (!leituraAgentes?.ok) {
    return payloadDemo({ stateDir: stateDir(), configPath: configPath() });
  }

  const [tarefas, projetos, rotinas, memorias, documentos, conteudo, custos] = await Promise.all([
    seguro(lerTarefas),
    seguro(lerProjetos),
    seguro(lerRotinas),
    seguro(lerMemorias),
    seguro(lerDocumentos),
    seguro(lerConteudo),
    seguro(lerCustos),
  ]);

  const agentes = leituraAgentes.brutos.map((bruto): AgenteDetalhe => {
    const doAgente = (tarefas ?? []).filter(
      (t) => t.agente.toLowerCase() === bruto.nome.toLowerCase() || t.agente === bruto.id,
    );
    const projetosDoAgente = (projetos ?? [])
      .filter((p) => p.responsavel.toLowerCase() === bruto.nome.toLowerCase())
      .map((p) => p.nome);

    return paraAgenteDetalhe(bruto, {
      tarefas: doAgente.slice(0, 8).map((t) => ({
        id: t.id,
        titulo: t.titulo,
        status: t.coluna,
        prazo: "—",
      })),
      projetos: projetosDoAgente,
      atividades: doAgente.slice(0, 5).map((t) => ({
        id: `${t.id}-atv`,
        texto: t.proximoPasso ?? t.titulo,
        quando: bruto.ultimaSessaoEm ? "última sessão" : "sem registro",
      })),
      emAndamento: doAgente.filter((t) => t.coluna === "Em execução").length,
      bloqueios: doAgente.filter((t) => t.coluna === "Aguardando Daniel").length,
    });
  });

  const secoes = { agentes, tarefas, projetos, rotinas, memorias, documentos, conteudo, custos };
  const reais = SECOES.filter((nome) => secoes[nome] !== null);

  return {
    modo: "openclaw-readonly",
    geradoEm: new Date().toISOString(),
    diagnostico: {
      configEncontrada: true,
      stateDir: stateDir(),
      configPath: configPath(),
      agentesMapeados: agentes.length,
      entradasOcultas: leituraAgentes.ocultos,
      configAtualizadaEm: leituraAgentes.configModificadaEm?.toISOString() ?? null,
      secoesReais: [...reais],
      secoesEmDemo: SECOES.filter((nome) => secoes[nome] === null),
    },
    ...secoes,
  };
}

/** Um parser quebrado derruba só a própria seção. */
async function seguro<T>(ler: () => Promise<T | null>): Promise<T | null> {
  try {
    return await ler();
  } catch (erro) {
    console.error("[torre] falha ao ler seção do OpenClaw:", erro);
    return null;
  }
}
