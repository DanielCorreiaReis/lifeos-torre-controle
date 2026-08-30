import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Lightbulb } from "lucide-react";
import { useMemo, useState } from "react";

import { Card, Pill, type Tom } from "@/components/painel";
import { insightsEstrategicos } from "@/data/estrategico";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights · Torre de Controle" },
      {
        name: "description",
        content:
          "Recomendações produzidas pelos agentes do LifeOS, com justificativa, raciocínio e dados de apoio.",
      },
      { property: "og:title", content: "Insights · Torre de Controle" },
      {
        property: "og:description",
        content: "Recomendações dos agentes do LifeOS, com raciocínio e dados de apoio.",
      },
    ],
  }),
  component: InsightsPage,
});

const TODOS = "Todos";

const tomDaPrioridade: Record<string, Tom> = {
  Alta: "danger",
  Média: "warning",
  Baixa: "muted",
};

function InsightsPage() {
  const [origem, setOrigem] = useState(TODOS);
  const [impacto, setImpacto] = useState(TODOS);
  const [prioridade, setPrioridade] = useState(TODOS);
  const [expandido, setExpandido] = useState<string | null>(null);

  const origens = useMemo(() => [TODOS, ...new Set(insightsEstrategicos.map((i) => i.origem))], []);
  const impactos = useMemo(
    () => [TODOS, ...new Set(insightsEstrategicos.map((i) => i.impacto))],
    [],
  );
  const prioridades = useMemo(
    () => [TODOS, ...new Set(insightsEstrategicos.map((i) => i.prioridade))],
    [],
  );

  const filtrados = insightsEstrategicos.filter(
    (i) =>
      (origem === TODOS || i.origem === origem) &&
      (impacto === TODOS || i.impacto === impacto) &&
      (prioridade === TODOS || i.prioridade === prioridade),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Lightbulb className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Insights</h1>
          <p className="text-muted-foreground text-sm">
            O que os agentes notaram sem você precisar perguntar.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Filtro label="Agente" opcoes={origens} valor={origem} onChange={setOrigem} />
        <Filtro label="Impacto" opcoes={impactos} valor={impacto} onChange={setImpacto} />
        <Filtro
          label="Prioridade"
          opcoes={prioridades}
          valor={prioridade}
          onChange={setPrioridade}
        />
      </div>

      <div className="space-y-4">
        {filtrados.map((i) => {
          const aberto = expandido === i.id;
          return (
            <Card key={i.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="bg-accent/15 text-accent flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold">
                    {i.origem.slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-foreground text-[13px] font-medium">{i.origem}</p>
                    <p className="text-muted-foreground text-[11px]">impacto {i.impacto}</p>
                  </div>
                </div>
                <Pill tom={tomDaPrioridade[i.prioridade] ?? "muted"}>
                  Prioridade {i.prioridade}
                </Pill>
              </div>

              <p className="text-foreground mt-4 text-[15px] font-medium">{i.justificativa}</p>

              <div className="border-accent/30 bg-accent/5 mt-3 rounded-lg border px-3 py-2.5">
                <span className="label-xs text-accent">Ação sugerida</span>
                <p className="text-foreground mt-0.5 text-[13px]">{i.acao}</p>
              </div>

              <button
                onClick={() => setExpandido(aberto ? null : i.id)}
                className="text-muted-foreground hover:text-foreground mt-3 flex items-center gap-1.5 text-[12px] transition-colors"
              >
                <ChevronDown className={cn("size-3.5 transition-transform", aberto && "rotate-180")} />
                {aberto ? "Recolher" : "Aprofundar"}
              </button>

              {aberto && (
                <div className="border-border mt-4 space-y-4 border-t pt-4">
                  <div>
                    <div className="label-xs">Como o {i.origem} chegou nisso</div>
                    <p className="text-foreground mt-1.5 text-[13px]">{i.raciocinio}</p>
                  </div>
                  <div>
                    <div className="label-xs mb-2">Dados que sustentam</div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {i.dados.map((d) => (
                        <div key={d.label} className="border-border rounded-lg border p-3">
                          <div className="text-muted-foreground text-[11px]">{d.label}</div>
                          <div className="text-foreground mt-1 text-[15px] font-semibold">
                            {d.valor}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {filtrados.length === 0 && (
        <Card>
          <p className="text-muted-foreground text-center text-sm">
            Nenhum insight com esses filtros.
          </p>
        </Card>
      )}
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
      <span className="label-xs">{label}</span>
      <div className="border-border bg-card flex rounded-lg border p-0.5">
        {opcoes.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-md px-2.5 py-1 text-[12px] transition-colors",
              valor === o
                ? "bg-elevated text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
