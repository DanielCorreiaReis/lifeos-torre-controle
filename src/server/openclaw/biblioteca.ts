import path from "node:path";

import type { Documento, ItemConteudo, Memoria } from "@/data/operacao";
import type { ConteudoTorre } from "@/lib/torre";

import { CAMINHOS, relativoAoOpenClaw } from "./caminhos";
import { dataBR, lerTexto, listarArquivos, tempoRelativo } from "./fs";
import { excertoDeMarkdown, idSlug, tagsDeMarkdown, tituloDeMarkdown } from "./texto";

/** Memórias, documentos e conteúdo — tudo vem do workspace, então moram juntos. */

export async function lerMemorias(): Promise<Memoria[] | null> {
  const arquivos = await listarArquivos(CAMINHOS.memorias(), {
    extensoes: [".md", ".txt"],
    maximo: 30,
    profundidade: 3,
  });
  if (arquivos.length === 0) return null;

  arquivos.sort((a, b) => b.modificadoEm.getTime() - a.modificadoEm.getTime());

  const memorias = await Promise.all(
    arquivos.map(async (a) => {
      const conteudo = (await lerTexto(a.caminho, 256 * 1024)) ?? "";
      const excerto = excertoDeMarkdown(conteudo);
      return {
        id: idSlug(a.nome),
        titulo: tituloDeMarkdown(conteudo, a.nome),
        // excerto é opcional: sem corpo, a tela mostra "Sem prévia textual".
        ...(excerto !== undefined ? { excerto } : {}),
        tags: tagsDeMarkdown(conteudo),
        agente: path.basename(path.dirname(a.caminho)),
        atualizado: tempoRelativo(a.modificadoEm),
        caminho: relativoAoOpenClaw(a.caminho),
        conteudo: conteudo.slice(0, 4000),
      } satisfies Memoria;
    }),
  );
  return memorias;
}

const TIPO_POR_EXTENSAO: Record<string, Documento["tipo"]> = {
  ".pdf": "PDF",
  ".md": "Markdown",
  ".txt": "Markdown",
  ".json": "Markdown",
  ".csv": "Planilha",
  ".xlsx": "Planilha",
  ".png": "Imagem",
  ".jpg": "Imagem",
  ".jpeg": "Imagem",
  ".html": "Markdown",
};

export async function lerDocumentos(): Promise<Documento[] | null> {
  const arquivos = await listarArquivos(CAMINHOS.workspaceRaiz(), {
    extensoes: Object.keys(TIPO_POR_EXTENSAO),
    maximo: 80,
    profundidade: 5,
  });
  if (arquivos.length === 0) return null;

  arquivos.sort((a, b) => b.modificadoEm.getTime() - a.modificadoEm.getTime());

  return arquivos.map((a) => {
    const relativo = relativoAoOpenClaw(a.caminho);
    // A pasta logo abaixo de workspace/ é o agrupador natural por projeto.
    const projeto = relativo.split("/")[1] ?? "workspace";
    return {
      id: idSlug(relativo),
      titulo: a.nome,
      caminho: relativo,
      tipo: TIPO_POR_EXTENSAO[a.extensao] ?? "Markdown",
      projeto,
      projetoId: idSlug(projeto),
      tamanhoKb: Math.max(1, Math.round(a.tamanhoBytes / 1024)),
      agente: "OpenClaw",
      modificado: dataBR(a.modificadoEm),
    } satisfies Documento;
  });
}

function tipoDoArtefato(nome: string): ItemConteudo["tipo"] {
  if (nome.includes("manifest")) return "manifesto";
  if (nome.includes("report") || nome.includes("relatorio")) return "relatório";
  if (nome.includes("radar") || nome.includes("analise")) return "análise";
  return "texto";
}

/**
 * A esteira de conteúdo é inferida pela idade do artefato: o OpenClaw não
 * carimba estágio nos arquivos, e a recência é o sinal disponível.
 */
function estagioPorIdade(modificadoEm: Date): string {
  const dias = (Date.now() - modificadoEm.getTime()) / 86_400_000;
  if (dias < 1) return "Em produção";
  if (dias < 7) return "Em revisão";
  return "Publicado";
}

export async function lerConteudo(): Promise<ConteudoTorre | null> {
  const arquivos = await listarArquivos(CAMINHOS.artefatos(), {
    extensoes: [".md", ".json", ".txt"],
    maximo: 60,
    profundidade: 4,
  });
  if (arquivos.length === 0) return null;

  arquivos.sort((a, b) => b.modificadoEm.getTime() - a.modificadoEm.getTime());

  const porEstagio = new Map<string, ItemConteudo[]>([
    ["Ideia", []],
    ["Em produção", []],
    ["Em revisão", []],
    ["Publicado", []],
  ]);

  for (const a of arquivos) {
    const nome = a.nome.toLowerCase();
    const item: ItemConteudo = {
      id: idSlug(a.caminho),
      titulo: a.nome.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
      tipo: tipoDoArtefato(nome),
      agente: "OpenClaw",
      atualizado: tempoRelativo(a.modificadoEm),
      caminho: relativoAoOpenClaw(a.caminho),
    };
    porEstagio.get(estagioPorIdade(a.modificadoEm))?.push(item);
  }

  const primeiro = arquivos[0];
  return {
    resumo: {
      textosFinais: arquivos.filter((a) => a.extensao === ".md").length,
      manifests: arquivos.filter((a) => a.nome.toLowerCase().includes("manifest")).length,
      relatoriosPremium: arquivos.filter((a) =>
        /report|relatorio|premium/.test(a.nome.toLowerCase()),
      ).length,
      ultimoArtefato: primeiro ? tempoRelativo(primeiro.modificadoEm) : "sem registro",
    },
    estagios: [...porEstagio.entries()].map(([label, itens]) => ({ label, itens })),
  };
}
