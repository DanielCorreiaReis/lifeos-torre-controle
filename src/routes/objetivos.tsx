import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Check, Flag, Target } from "lucide-react";
import { useMemo, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Barra, Card, CardTitulo, Pill, type Tom } from "@/components/painel";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { type Objetivo, objetivosEstrategicos, type StatusObjetivo } from "@/data/estrategico";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/objetivos")({
  head: () => ({
    meta: [
      { title: "Objetivos · Torre de Controle" },
      {
        name: "description",
        content:
          "Objetivos de longo prazo do LifeOS, com progresso, prazo, riscos e projetos vinculados.",
      },
      { property: "og:title", content: "Objetivos · Torre de Controle" },
      {
        property: "og:description",
        content: "Objetivos de longo prazo do LifeOS, com progresso, prazo e riscos.",
      },
    ],
  }),
  component: ObjetivosPage,
});

export const tomDoStatusObjetivo: Record<StatusObjetivo, Tom> = {
  "No caminho": "success",
  Atenção: "warning",
  "Em risco": "danger",
  Pausado: "muted",
  Concluído: "neutro",
};

const TODOS = "Todos";

function ObjetivosPage() {
  const [categoria, setCategoria] = useState(TODOS);
  const [status, setStatus] = useState(TODOS);
  const [aberto, setAberto] = useState<Objetivo | null>(null);

  const categorias = useMemo(
    () => [TODOS, ...new Set(objetivosEstrategicos.map((o) => o.categoria))],
    [],
  );
  const statusDisponiveis = useMemo(
    () => [TODOS, ...new Set(objetivosEstrategicos.map((o) => o.status))],
    [],
  );

  const filtrados = objetivosEstrategicos.filter(
    (o) =>
      (categoria === TODOS || o.categoria === categoria) &&
      (status === TODOS || o.status === status),
  );

  const contar = (s: StatusObjetivo) =>
    objetivosEstrategicos.filter((o) => o.status === s).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Target className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Objetivos</h1>
          <p className="text-muted-foreground text-sm">
            O nível estratégico do LifeOS — cada objetivo puxa projetos, tarefas e agentes.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ResumoStatus label="Total de objetivos" valor={objetivosEstrategicos.length} />
        <ResumoStatus label="No caminho" valor={contar("No caminho")} tom="success" />
        <ResumoStatus label="Em atenção" valor={contar("Atenção")} tom="warning" />
        <ResumoStatus label="Em risco" valor={contar("Em risco")} tom="danger" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Filtro label="Categoria" opcoes={categorias} valor={categoria} onChange={setCategoria} />
        <Filtro label="Status" opcoes={statusDisponiveis} valor={status} onChange={setStatus} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtrados.map((o) => (
          <button key={o.id} onClick={() => setAberto(o)} className="text-left">
            <Card className="hover:border-border-strong h-full transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="text-foreground text-[15px] font-semibold">{o.nome}</h2>
                  <p className="text-muted-foreground mt-1 text-[13px]">{o.descricao}</p>
                </div>
                <Pill tom={tomDoStatusObjetivo[o.status]}>{o.status}</Pill>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Pill>{o.categoria}</Pill>
                <Pill>Prioridade {o.prioridade}</Pill>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-baseline justify-between">
                  <span className="text-foreground text-[22px] leading-none font-semibold">
                    {o.progresso}%
                  </span>
                  <span className="text-muted-foreground text-[12px]">
                    {o.prazo} · {o.falta}
                  </span>
                </div>
                <Barra valor={o.progresso} tom={tomDoStatusObjetivo[o.status]} />
              </div>

              <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                <div className="min-w-0">
                  <div className="label-xs">Próximo marco</div>
                  <div className="text-foreground truncate text-[13px]">
                    {o.proximoMarco.titulo}
                  </div>
                  <div className="text-muted-foreground text-[11px]">{o.proximoMarco.data}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {o.agentes.map((a) => (
                      <span
                        key={a}
                        title={a}
                        className="bg-elevated text-muted-foreground border-card flex size-6 items-center justify-center rounded-full border-2 text-[10px] font-semibold"
                      >
                        {a.slice(0, 1)}
                      </span>
                    ))}
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    {o.projetos.length} {o.projetos.length === 1 ? "projeto" : "projetos"}
                  </span>
                </div>
              </div>
            </Card>
          </button>
        ))}
      </div>

      {filtrados.length === 0 && (
        <Card>
          <p className="text-muted-foreground text-center text-sm">
            Nenhum objetivo com esses filtros.
          </p>
        </Card>
      )}

      <ObjetivoDetalhe objetivo={aberto} onOpenChange={(v) => !v && setAberto(null)} />
    </div>
  );
}

function ObjetivoDetalhe({
  objetivo,
  onOpenChange,
}: {
  objetivo: Objetivo | null;
  onOpenChange: (aberto: boolean) => void;
}) {
  return (
    <Sheet open={objetivo !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-0 sm:max-w-2xl"
        aria-describedby={undefined}
      >
        {objetivo && (
          <>
            <SheetHeader className="border-border bg-elevated/60 space-y-0 border-b p-6 text-left">
              <SheetTitle className="text-foreground text-[20px] font-semibold">
                {objetivo.nome}
              </SheetTitle>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Pill tom={tomDoStatusObjetivo[objetivo.status]}>{objetivo.status}</Pill>
                <Pill>{objetivo.categoria}</Pill>
                <span className="text-muted-foreground text-[12px]">
                  {objetivo.prazo} · {objetivo.falta}
                </span>
              </div>
            </SheetHeader>

            <div className="space-y-4 p-6">
              <Card>
                <CardTitulo>Descrição</CardTitulo>
                <p className="text-foreground text-sm">{objetivo.descricaoCompleta}</p>
                <div className="mt-4">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="label-xs">Progresso</span>
                    <span className="text-foreground text-[15px] font-semibold">
                      {objetivo.progresso}%
                    </span>
                  </div>
                  <Barra valor={objetivo.progresso} tom={tomDoStatusObjetivo[objetivo.status]} />
                </div>
              </Card>

              <div className="grid gap-4 sm:grid-cols-2">
                {objetivo.metricas.map((m) => (
                  <div key={m.label} className="card-surface p-4">
                    <div className="label-xs">{m.label}</div>
                    <div className="text-foreground mt-1 text-[18px] font-semibold">{m.valor}</div>
                  </div>
                ))}
              </div>

              <Card>
                <CardTitulo>Marcos</CardTitulo>
                <ol className="space-y-0">
                  {objetivo.marcos.map((m, i) => (
                    <li key={m.titulo} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border",
                            m.concluido
                              ? "border-success bg-success/15 text-success"
                              : "border-border-strong text-muted-foreground",
                          )}
                        >
                          {m.concluido ? (
                            <Check className="size-3" />
                          ) : (
                            <Flag className="size-2.5" />
                          )}
                        </span>
                        {i < objetivo.marcos.length - 1 && (
                          <span className="bg-border w-px flex-1" />
                        )}
                      </div>
                      <div className="pb-4">
                        <p
                          className={cn(
                            "text-[13px]",
                            m.concluido ? "text-muted-foreground" : "text-foreground font-medium",
                          )}
                        >
                          {m.titulo}
                        </p>
                        <p className="text-muted-foreground text-[11px]">{m.data}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>

              <Card>
                <CardTitulo>Projetos vinculados</CardTitulo>
                <div className="flex flex-wrap gap-2">
                  {objetivo.projetos.map((p) => (
                    <Pill key={p} tom="neutro">
                      {p}
                    </Pill>
                  ))}
                </div>
              </Card>

              {objetivo.riscos.length > 0 && (
                <Card>
                  <CardTitulo>Riscos identificados</CardTitulo>
                  <ul className="space-y-2">
                    {objetivo.riscos.map((r) => (
                      <li key={r} className="text-foreground flex gap-2 text-[13px]">
                        <AlertTriangle className="text-warning mt-0.5 size-3.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              <Card>
                <CardTitulo>Histórico de progresso</CardTitulo>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={objetivo.historico}>
                      <CartesianGrid stroke="var(--color-border)" vertical={false} />
                      <XAxis
                        dataKey="mes"
                        tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                        axisLine={false}
                        tickLine={false}
                        width={34}
                        unit="%"
                      />
                      <Tooltip
                        contentStyle={{
                          background: "var(--color-popover)",
                          border: "1px solid var(--color-border)",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                        formatter={(v: number) => `${v}%`}
                      />
                      <Line
                        type="monotone"
                        dataKey="progresso"
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function ResumoStatus({ label, valor, tom = "muted" }: { label: string; valor: number; tom?: Tom }) {
  return (
    <div className="card-surface p-5">
      <div className="label-xs">{label}</div>
      <div
        className={cn(
          "mt-1.5 text-[22px] leading-none font-semibold",
          tom === "success" && "text-success",
          tom === "warning" && "text-warning",
          tom === "danger" && "text-danger",
          tom === "muted" && "text-foreground",
        )}
      >
        {valor}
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
