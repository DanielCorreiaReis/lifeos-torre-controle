import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarClock,
  CircleDollarSign,
  RotateCcw,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { aprovacoes } from "@/data/estrategico";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/aprovacoes")({
  head: () => ({
    meta: [
      { title: "Aprovações · Torre de Controle" },
      {
        name: "description",
        content:
          "Decisões que dependem do Daniel: contexto, impacto, reversibilidade e recomendação de cada agente.",
      },
      { property: "og:title", content: "Aprovações · Torre de Controle" },
      {
        property: "og:description",
        content: "Decisões que dependem do Daniel, com impacto e reversibilidade explícitos.",
      },
    ],
  }),
  component: AprovacoesPage,
});

const TODOS = "Todos";

function AprovacoesPage() {
  const [tipo, setTipo] = useState(TODOS);
  const [urgencia, setUrgencia] = useState(TODOS);

  const tipos = useMemo(() => [TODOS, ...new Set(aprovacoes.map((a) => a.tipo))], []);
  const urgencias = useMemo(() => [TODOS, ...new Set(aprovacoes.map((a) => a.urgencia))], []);

  const filtradas = aprovacoes.filter(
    (a) => (tipo === TODOS || a.tipo === tipo) && (urgencia === TODOS || a.urgencia === urgencia),
  );

  const urgentes = aprovacoes.filter((a) => a.urgencia === "Urgente").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <BadgeCheck className="size-4" />
          </div>
          <div>
            <h1 className="text-foreground text-[28px] leading-tight font-semibold">Aprovações</h1>
            <p className="text-muted-foreground text-sm">
              Os agentes preparam. A decisão continua sendo sua.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Pill tom={urgentes > 0 ? "danger" : "muted"}>
            {aprovacoes.length} pendentes
            {urgentes > 0 && ` · ${urgentes} urgentes`}
          </Pill>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Filtro label="Tipo" opcoes={tipos} valor={tipo} onChange={setTipo} />
        <Filtro label="Urgência" opcoes={urgencias} valor={urgencia} onChange={setUrgencia} />
      </div>

      <div className="space-y-4">
        {filtradas.map((a) => (
          <Card
            key={a.id}
            className={cn(a.urgencia === "Urgente" && "border-danger/35")}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="bg-accent/15 text-accent flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold">
                  {a.inicial}
                </span>
                <div>
                  <p className="text-foreground text-[13px] font-medium">{a.agente}</p>
                  <p className="text-muted-foreground text-[11px]">solicitou {a.ha}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Pill>{a.tipo}</Pill>
                <Pill tom={a.urgencia === "Urgente" ? "danger" : "muted"}>{a.urgencia}</Pill>
                {/* Reversibilidade é decisiva: nunca fica escondida atrás de um "ver mais". */}
                <Pill tom={a.reversivel ? "success" : "danger"}>
                  {a.reversivel ? "Reversível" : "Irreversível"}
                </Pill>
              </div>
            </div>

            <h2 className="text-foreground mt-4 text-[16px] font-semibold">{a.acao}</h2>
            <p className="text-muted-foreground mt-1.5 text-[13px]">{a.contexto}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Impacto
                icone={<CircleDollarSign className="size-3.5" />}
                label="Impacto financeiro"
                valor={a.impactoFinanceiro}
              />
              <Impacto
                icone={<CalendarClock className="size-3.5" />}
                label="Impacto no prazo"
                valor={a.impactoPrazo}
              />
              <Impacto
                icone={<TriangleAlert className="size-3.5" />}
                label="Risco"
                valor={a.impactoRisco}
              />
            </div>

            <div className="bg-elevated mt-4 flex items-start gap-2 rounded-lg p-3">
              <RotateCcw className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
              <p className="text-muted-foreground text-[12px]">{a.reversibilidade}</p>
            </div>

            <div className="border-accent/30 bg-accent/5 mt-3 flex items-start gap-2 rounded-lg border px-3 py-2.5">
              <ShieldAlert className="text-accent mt-0.5 size-3.5 shrink-0" />
              <p className="text-foreground text-[13px]">
                <span className="text-accent font-medium">Recomendação do {a.agente}: </span>
                {a.recomendacao}
              </p>
            </div>

            {a.alternativas.length > 0 && (
              <div className="mt-4">
                <div className="label-xs mb-2">Alternativas</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {a.alternativas.map((alt) => (
                    <div key={alt.titulo} className="border-border rounded-lg border p-3">
                      <p className="text-foreground text-[13px] font-medium">{alt.titulo}</p>
                      <p className="text-muted-foreground mt-1 text-[12px]">{alt.detalhe}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <Pill tom="neutro">{a.projeto}</Pill>
              <div className="flex flex-wrap gap-2">
                <button className="bg-primary text-primary-foreground rounded-md px-3.5 py-2 text-[12px] font-medium">
                  Aprovar
                </button>
                <button className="border-border text-foreground hover:bg-elevated rounded-md border px-3.5 py-2 text-[12px] transition-colors">
                  Aprovar com ajuste
                </button>
                <button className="border-border text-foreground hover:bg-elevated rounded-md border px-3.5 py-2 text-[12px] transition-colors">
                  Recusar
                </button>
                <button className="text-muted-foreground hover:text-foreground px-3.5 py-2 text-[12px] transition-colors">
                  Pedir mais informações
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filtradas.length === 0 && (
        <Card>
          <CardTitulo>Nada aguardando você</CardTitulo>
          <p className="text-muted-foreground text-sm">
            Nenhuma aprovação com esses filtros. Os agentes seguem trabalhando dentro dos limites
            de autonomia que você definiu.
          </p>
        </Card>
      )}
    </div>
  );
}

function Impacto({
  icone,
  label,
  valor,
}: {
  icone: ReactNode;
  label: string;
  valor: string;
}) {
  return (
    <div className="border-border rounded-lg border p-3">
      <div className="text-muted-foreground flex items-center gap-1.5">
        {icone}
        <span className="label-xs">{label}</span>
      </div>
      <p className="text-foreground mt-1.5 text-[13px]">{valor}</p>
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
