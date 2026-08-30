import { createFileRoute } from "@tanstack/react-router";
import { Brain, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/memorias")({
  head: () => ({
    meta: [
      { title: "Memórias · Torre de Controle" },
      {
        name: "description",
        content:
          "O que o LifeOS aprendeu e guardou: preferências, regras e restrições registradas pelos agentes.",
      },
      { property: "og:title", content: "Memórias · Torre de Controle" },
      {
        property: "og:description",
        content: "Preferências, regras e restrições que os agentes do LifeOS guardaram.",
      },
    ],
  }),
  component: MemoriasPage,
});

const TODOS = "Todas";

function MemoriasPage() {
  const { memorias } = useTorre();
  const [busca, setBusca] = useState("");
  const [tag, setTag] = useState(TODOS);
  const [agente, setAgente] = useState(TODOS);
  const [expandida, setExpandida] = useState<string | null>(null);

  const tags = useMemo(() => [TODOS, ...new Set(memorias.flatMap((m) => m.tags))], [memorias]);
  const agentes = useMemo(() => [TODOS, ...new Set(memorias.map((m) => m.agente))], [memorias]);

  const termo = busca.trim().toLowerCase();
  const filtradas = memorias.filter(
    (m) =>
      (tag === TODOS || m.tags.includes(tag)) &&
      (agente === TODOS || m.agente === agente) &&
      (termo === "" ||
        m.titulo.toLowerCase().includes(termo) ||
        m.conteudo.toLowerCase().includes(termo) ||
        m.tags.some((t) => t.includes(termo))),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Brain className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Memórias</h1>
          <p className="text-muted-foreground text-sm">
            O que o sistema aprendeu sobre você e não precisa perguntar de novo.
          </p>
        </div>
      </div>

      <Card>
        <CardTitulo acao={<Pill>{filtradas.length} de {memorias.length}</Pill>}>
          Memórias registradas
        </CardTitulo>

        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Filtrar memórias..."
            className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full rounded-lg border py-2 pr-3 pl-9 text-[13px] focus:ring-2 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Filtro label="Tag" opcoes={tags} valor={tag} onChange={setTag} />
          <Filtro label="Agente" opcoes={agentes} valor={agente} onChange={setAgente} />
        </div>

        <ul className="divide-border mt-4 divide-y">
          {filtradas.map((m) => {
            const aberta = expandida === m.id;
            return (
              <li key={m.id} className="py-4 first:pt-0 last:pb-0">
                <button
                  onClick={() => setExpandida(aberta ? null : m.id)}
                  className="flex w-full items-start gap-3 text-left"
                >
                  <ChevronDown
                    className={cn(
                      "text-muted-foreground mt-1 size-3.5 shrink-0 transition-transform",
                      aberta && "rotate-180",
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-foreground text-[13px] font-medium">{m.titulo}</h3>
                    <p
                      className={cn(
                        "mt-1 text-[12px]",
                        m.excerto ? "text-muted-foreground" : "text-muted-foreground italic",
                      )}
                    >
                      {m.excerto ?? "Sem prévia textual"}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {m.tags.map((t) => (
                        <Pill key={t}>{t}</Pill>
                      ))}
                      <span className="text-muted-foreground text-[11px]">
                        {m.agente} · {m.atualizado}
                      </span>
                    </div>
                  </div>
                </button>

                {aberta && (
                  <div className="mt-3 ml-6.5 space-y-2">
                    <p className="text-foreground bg-elevated rounded-lg p-3 text-[13px]">
                      {m.conteudo}
                    </p>
                    <code className="text-muted-foreground font-mono text-[11px]">{m.caminho}</code>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {filtradas.length === 0 && (
          <p className="text-muted-foreground py-8 text-center text-sm">
            Nenhuma memória encontrada.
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
