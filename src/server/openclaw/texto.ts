/** Normalizações de texto compartilhadas pelos parsers. */

export const semAcento = (valor: string): string =>
  valor
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export const idSlug = (valor: string): string =>
  semAcento(valor)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "sem-id";

/** Primeira linha útil de um markdown, sem marcação, para usar como título. */
export const tituloDeMarkdown = (conteudo: string, alternativa: string): string => {
  for (const linha of conteudo.split("\n")) {
    const limpa = linha.replace(/^#{1,6}\s*/, "").replace(/[*_`>]/g, "").trim();
    if (limpa !== "") return limpa.slice(0, 120);
  }
  return alternativa;
};

/** Excerto de markdown: tira marcação e corta em 220 caracteres, como no painel do curso. */
export const excertoDeMarkdown = (conteudo: string): string | undefined => {
  const corpo = conteudo
    .split("\n")
    .slice(1)
    .join(" ")
    .replace(/[#*_`>[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return corpo === "" ? undefined : corpo.slice(0, 220);
};

/** Tags no formato `tags: a, b, c` no cabeçalho do arquivo de memória. */
export const tagsDeMarkdown = (conteudo: string): string[] => {
  const encontrado = /^\s*tags?\s*:\s*(.+)$/im.exec(conteudo);
  if (!encontrado?.[1]) return [];
  return encontrado[1]
    .split(",")
    .map((t) => t.replace(/[[\]"']/g, "").trim())
    .filter(Boolean)
    .slice(0, 8);
};
