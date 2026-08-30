import { createFileRoute } from "@tanstack/react-router";
import { ListChecks, UserCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { Card, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";
import { colunasTarefas } from "@/data/estrategico";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tarefas")({
  head: () => ({
    meta: [
      { title: "Quadro de Tarefas · Torre de Controle" },
      {
        name: "description",
        content:
          "Kanban das tarefas dos agentes do LifeOS, sempre em contexto de projeto e objetivo.",
      },
      { property: "og:title", content: "Quadro de Tarefas · Torre de Controle" },
      {
        property: "og:description",
        content: "Kanban das tarefas dos agentes do LifeOS, em contexto de projeto e objetivo.",
      },
    ],
  }),
  component: TarefasPage,
});

const TODOS = "Todos";

function TarefasPage() {
  const { tarefas, ehDemo } = useTorre();
  const [agente, setAgente] = useState(TODOS);
  const [projeto, setProjeto] = useState(TODOS);
  const [objetivo, setObjetivo] = useState(TODOS);

  const agentes = useMemo(() => [TODOS, ...new Set(tarefas.map((t) => t.agente))], [tarefas]);
  const projetos = useMemo(() => [TODOS, ...new Set(tarefas.map((t) => t.projeto))], [tarefas]);
  const objetivos = useMemo(() => [TODOS, ...new Set(tarefas.map((t) => t.objetivo))], [tarefas]);

  const filtradas = tarefas.filter(
    (t) =>
      (agente === TODOS || t.agente === agente) &&
      (projeto === TODOS || t.projeto === projeto) &&
      (objetivo === TODOS || t.objetivo === objetivo),
  );

  const aguardandoDaniel = filtradas.filter((t) => t.coluna === "Aguardando Daniel").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <ListChecks className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">
            Quadro de Tarefas
          </h1>
          <p className="text-muted-foreground text-sm">
            O que os agentes estão executando — sempre ligado a um projeto e a um objetivo.
          </p>
        </div>
      </div>

      {/* Card de origem, como no painel do curso: de onde vêm os dados. */}
      <Card className="flex flex-wrap items-center justify-between gap-4 py-4">
        <div>
          <div className="label-xs">Origem</div>
          <p className="text-foreground mt-1 text-[13px]">
            {ehDemo("tarefas") ? "Dados de exemplo" : "Sessões locais do OpenClaw"} ·{" "}
            {tarefas.length} tarefas mapeadas
          </p>
        </div>
        {aguardandoDaniel > 0 && (
          <div className="border-accent/35 text-accent flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px]">
            <UserCheck className="size-3.5" />
            {aguardandoDaniel} {aguardandoDaniel === 1 ? "tarefa depende" : "tarefas dependem"} de
            você
          </div>
        )}
      </Card>

      <div className="flex flex-wrap items-center gap-4">
        <Filtro label="Agente" opcoes={agentes} valor={agente} onChange={setAgente} />
        <Filtro label="Projeto" opcoes={projetos} valor={projeto} onChange={setProjeto} />
        <Filtro label="Objetivo" opcoes={objetivos} valor={objetivo} onChange={setObjetivo} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3 2xl:grid-cols-5">
        {colunasTarefas.map((coluna) => {
          const daColuna = filtradas.filter((t) => t.coluna === coluna.titulo);
          const decisao = coluna.titulo === "Aguardando Daniel";
          return (
            <div key={coluna.titulo} className="flex flex-col gap-3">
              <div
                className={cn(
                  "rounded-lg border px-3 py-2.5",
                  decisao ? "border-accent/40 bg-accent/5" : "border-border bg-card",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2
                    className={cn(
                      "text-[13px] font-semibold",
                      decisao ? "text-accent" : "text-foreground",
                    )}
                  >
                    {coluna.titulo}
                  </h2>
                  <span
                    className={cn(
                      "shrink-0 text-[11px] font-medium",
                      decisao ? "text-accent" : "text-muted-foreground",
                    )}
                  >
                    {daColuna.length}
                  </span>
                </div>
                <p className="text-muted-foreground mt-0.5 text-[11px]">{coluna.subtitulo}</p>
              </div>

              <div className="flex flex-col gap-3">
                {daColuna.map((t) => (
                  <article
                    key={t.id}
                    className={cn(
                      "card-surface p-4",
                      decisao && "border-accent/30",
                    )}
                  >
                    <h3 className="text-foreground text-[13px] font-medium">{t.titulo}</h3>

                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="bg-elevated text-muted-foreground flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
                        {t.agente.slice(0, 1)}
                      </span>
                      <span className="text-muted-foreground text-[12px]">{t.agente}</span>
                      <Pill
                        tom={
                          t.prioridade === "alta"
                            ? "danger"
                            : t.prioridade === "média"
                              ? "warning"
                              : "muted"
                        }
                      >
                        prioridade {t.prioridade}
                      </Pill>
                    </div>

                    <p
                      className={cn(
                        "mt-2.5 text-[12px]",
                        t.proximoPasso ? "text-foreground" : "text-muted-foreground italic",
                      )}
                    >
                      {t.proximoPasso ?? "Sem próximo passo registrado"}
                    </p>

                    <div className="border-border mt-3 flex flex-wrap gap-1.5 border-t pt-3">
                      <Pill>{t.projeto}</Pill>
                      <Pill tom="neutro">{t.objetivo}</Pill>
                    </div>
                  </article>
                ))}

                {daColuna.length === 0 && (
                  <p className="text-muted-foreground border-border rounded-lg border border-dashed p-4 text-center text-[12px]">
                    Nada aqui.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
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
    <div className="flex min-w-0 items-center gap-2">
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
