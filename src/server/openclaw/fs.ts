import fs from "node:fs/promises";
import path from "node:path";

/**
 * Helpers de leitura tolerantes a falha. Nada aqui lança: a Torre é somente
 * leitura e um arquivo ausente ou corrompido tem que degradar para demo em vez
 * de derrubar o painel.
 */

const MB = 1024 * 1024;

export async function existe(caminho: string): Promise<boolean> {
  try {
    await fs.access(caminho);
    return true;
  } catch {
    return false;
  }
}

export async function lerTexto(caminho: string, tetoBytes = 2 * MB): Promise<string | null> {
  try {
    const info = await fs.stat(caminho);
    if (!info.isFile()) return null;
    if (info.size > tetoBytes) {
      const fd = await fs.open(caminho, "r");
      try {
        const buffer = Buffer.alloc(tetoBytes);
        await fd.read(buffer, 0, tetoBytes, 0);
        return buffer.toString("utf8");
      } finally {
        await fd.close();
      }
    }
    return await fs.readFile(caminho, "utf8");
  } catch {
    return null;
  }
}

export async function lerJson<T>(caminho: string, tetoBytes = 8 * MB): Promise<T | null> {
  const texto = await lerTexto(caminho, tetoBytes);
  if (texto === null) return null;
  try {
    return JSON.parse(texto) as T;
  } catch {
    return null;
  }
}

/**
 * Lê as ÚLTIMAS linhas de um .jsonl. O ledger de uso cresce sem parar, então
 * ler do fim é o que mantém o custo de leitura constante.
 */
export async function lerJsonlFinal<T>(caminho: string, tetoBytes = 8 * MB): Promise<T[]> {
  try {
    const info = await fs.stat(caminho);
    if (!info.isFile()) return [];

    const inicio = Math.max(0, info.size - tetoBytes);
    const tamanho = info.size - inicio;
    const fd = await fs.open(caminho, "r");
    let texto: string;
    try {
      const buffer = Buffer.alloc(tamanho);
      await fd.read(buffer, 0, tamanho, inicio);
      texto = buffer.toString("utf8");
    } finally {
      await fd.close();
    }

    // Cortar a primeira linha quando houve truncamento: ela veio pela metade.
    const linhas = texto.split("\n");
    if (inicio > 0) linhas.shift();

    const itens: T[] = [];
    for (const linha of linhas) {
      const limpa = linha.trim();
      if (!limpa) continue;
      try {
        itens.push(JSON.parse(limpa) as T);
      } catch {
        // linha inválida no meio do ledger não invalida o resto
      }
    }
    return itens;
  } catch {
    return [];
  }
}

export type ArquivoEncontrado = {
  caminho: string;
  nome: string;
  extensao: string;
  tamanhoBytes: number;
  modificadoEm: Date;
};

/** Varredura recursiva com teto de arquivos, para não passear por um workspace enorme. */
export async function listarArquivos(
  raiz: string,
  opcoes: { extensoes?: string[]; maximo?: number; profundidade?: number } = {},
): Promise<ArquivoEncontrado[]> {
  const { extensoes, maximo = 200, profundidade = 6 } = opcoes;
  const achados: ArquivoEncontrado[] = [];

  const ignorar = new Set([".git", "node_modules", ".cache", "sessions", ".tmp"]);

  async function varrer(dir: string, nivel: number): Promise<void> {
    if (achados.length >= maximo || nivel > profundidade) return;
    let entradas;
    try {
      entradas = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entrada of entradas) {
      if (achados.length >= maximo) return;
      if (entrada.name.startsWith(".") || ignorar.has(entrada.name)) continue;
      const completo = path.join(dir, entrada.name);
      if (entrada.isDirectory()) {
        await varrer(completo, nivel + 1);
        continue;
      }
      if (!entrada.isFile()) continue;
      const extensao = path.extname(entrada.name).toLowerCase();
      if (extensoes && !extensoes.includes(extensao)) continue;
      try {
        const info = await fs.stat(completo);
        achados.push({
          caminho: completo,
          nome: entrada.name,
          extensao,
          tamanhoBytes: info.size,
          modificadoEm: info.mtime,
        });
      } catch {
        // arquivo sumiu entre o readdir e o stat
      }
    }
  }

  await varrer(raiz, 0);
  return achados;
}

export async function modificadoEm(caminho: string): Promise<Date | null> {
  try {
    return (await fs.stat(caminho)).mtime;
  } catch {
    return null;
  }
}

/** "há 6 min", "ontem", "há 3 dias" — a UI fala assim em todo lugar. */
export function tempoRelativo(data: Date | string | number | null | undefined): string {
  if (data === null || data === undefined) return "sem registro";
  const quando = data instanceof Date ? data : new Date(data);
  const ms = quando.getTime();
  if (Number.isNaN(ms)) return "sem registro";

  const segundos = Math.floor((Date.now() - ms) / 1000);
  if (segundos < 60) return "agora";
  const minutos = Math.floor(segundos / 60);
  if (minutos < 60) return `há ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `há ${horas} h`;
  const dias = Math.floor(horas / 24);
  if (dias === 1) return "ontem";
  if (dias < 30) return `há ${dias} dias`;
  const meses = Math.floor(dias / 30);
  if (meses < 12) return `há ${meses} ${meses === 1 ? "mês" : "meses"}`;
  return quando.toLocaleDateString("pt-BR");
}

export const dataBR = (data: Date | string | number | null | undefined): string => {
  if (data === null || data === undefined) return "—";
  const quando = data instanceof Date ? data : new Date(data);
  return Number.isNaN(quando.getTime()) ? "—" : quando.toLocaleDateString("pt-BR");
};
