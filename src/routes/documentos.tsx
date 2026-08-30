import { createFileRoute } from "@tanstack/react-router";
import { Download, Eye, File, FileSpreadsheet, FileText, Image, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";
import type { Documento } from "@/data/operacao";

export const Route = createFileRoute("/documentos")({
  head: () => ({
    meta: [
      { title: "Documentos · Torre de Controle" },
      {
        name: "description",
        content: "Biblioteca de documentos e artefatos do LifeOS, organizada por tipo e projeto.",
      },
      { property: "og:title", content: "Documentos · Torre de Controle" },
      {
        property: "og:description",
        content: "Biblioteca de documentos e artefatos do LifeOS por tipo e projeto.",
      },
    ],
  }),
  component: DocumentosPage,
});

const TODOS = "Todos";

const iconeDoTipo = (tipo: Documento["tipo"]) =>
  tipo === "PDF"
    ? FileText
    : tipo === "Planilha"
      ? FileSpreadsheet
      : tipo === "Imagem"
        ? Image
        : File;

function DocumentosPage() {
  const { documentos } = useTorre();
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState(TODOS);
  const [projeto, setProjeto] = useState(TODOS);

  const tipos = useMemo(() => [TODOS, ...new Set(documentos.map((d) => d.tipo))], [documentos]);
  const projetos = useMemo(
    () => [TODOS, ...new Set(documentos.map((d) => d.projeto))],
    [documentos],
  );

  const termo = busca.trim().toLowerCase();
  const filtrados = documentos.filter(
    (d) =>
      (tipo === TODOS || d.tipo === tipo) &&
      (projeto === TODOS || d.projeto === projeto) &&
      (termo === "" ||
        d.titulo.toLowerCase().includes(termo) ||
        d.caminho.toLowerCase().includes(termo)),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <File className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Documentos</h1>
          <p className="text-muted-foreground text-sm">
            Biblioteca de documentos e artefatos vinculados aos projetos.
          </p>
        </div>
      </div>

      <Card className="p-0">
        <div className="border-border border-b p-6">
          <CardTitulo acao={<Pill>{filtrados.length} de {documentos.length}</Pill>}>
            Biblioteca
          </CardTitulo>

          <div className="relative">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Filtrar documentos..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full rounded-lg border py-2 pr-3 pl-9 text-[13px] focus:ring-2 focus:outline-none"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <Filtro label="Tipo" opcoes={tipos} valor={tipo} onChange={setTipo} />
            <Filtro label="Projeto" opcoes={projetos} valor={projeto} onChange={setProjeto} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="border-border border-b">
                {["Documento", "Tipo", "Projeto", "Tamanho", "Criado por", "Modificado", ""].map(
                  (h) => (
                    <th key={h} className="label-xs px-5 py-3 font-medium">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {filtrados.map((d) => {
                const Icone = iconeDoTipo(d.tipo);
                return (
                  <tr key={d.id} className="hover:bg-elevated/60 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Icone className="text-muted-foreground size-4 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-foreground truncate text-[13px] font-medium">
                            {d.titulo}
                          </div>
                          <code className="text-muted-foreground truncate font-mono text-[11px]">
                            {d.caminho}
                          </code>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Pill>{d.tipo}</Pill>
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{d.projeto}</td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {d.tamanhoKb >= 1024
                        ? `${(d.tamanhoKb / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`
                        : `${d.tamanhoKb} KB`}
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{d.agente}</td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{d.modificado}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          aria-label={`Visualizar ${d.titulo}`}
                          className="text-muted-foreground hover:text-foreground hover:bg-elevated rounded-md p-1.5 transition-colors"
                        >
                          <Eye className="size-3.5" />
                        </button>
                        <button
                          aria-label={`Baixar ${d.titulo}`}
                          className="text-muted-foreground hover:text-foreground hover:bg-elevated rounded-md p-1.5 transition-colors"
                        >
                          <Download className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtrados.length === 0 && (
          <p className="text-muted-foreground py-10 text-center text-sm">
            Nenhum documento com esses filtros.
          </p>
        )}
      </Card>
    </div>
  );
}

function Filtro({
  label,
  opcoes,
  valor,
  onChange,
}: {
  label: string;
  opcoes: string[];
  valor: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="label-xs shrink-0">{label}</span>
      <select
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className="border-border bg-card text-foreground focus:ring-ring rounded-lg border px-2.5 py-1.5 text-[12px] focus:ring-2 focus:outline-none"
      >
        {opcoes.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
