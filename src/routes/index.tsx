import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Target,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useTorre } from "@/components/torre-provider";
import {
  atividades,
  dataPorExtenso,
  decisoes,
  insights,
  kpis,
  objetivos,
  prioridades,
  type Urgencia,
} from "@/data/lifeos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel Geral · Torre de Controle" },
      {
        name: "description",
        content:
          "O estado operacional da vida do Daniel: decisões pendentes, riscos, objetivos e a equipe de agentes do LifeOS.",
      },
      { property: "og:title", content: "Painel Geral · Torre de Controle" },
      {
        property: "og:description",
        content: "Decisões, riscos, objetivos e agentes do LifeOS em uma única visão executiva.",
      },
    ],
  }),
  component: Home,
});

/* ---------- primitivos ---------- */

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("card-surface p-6", className)}>{children}</section>;
}

function CardTitulo({ children, acao }: { children: React.ReactNode; acao?: React.ReactNode }) {
  return (
    <header className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-foreground text-[15px] font-semibold">{children}</h2>
      {acao}
    </header>
  );
}

function Pill({
  children,
  tom = "neutro",
}: {
  children: React.ReactNode;
  tom?: "neutro" | "success" | "warning" | "danger" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
        tom === "neutro" && "border-accent/35 text-accent",
        tom === "success" && "border-success/35 text-success",
        tom === "warning" && "border-warning/40 text-warning",
        tom === "danger" && "border-danger/40 text-danger",
        tom === "muted" && "border-border text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

const iconePorKpi: Record<string, LucideIcon> = {
  wallet: Wallet,
  "badge-check": BadgeCheck,
  "folder-kanban": FolderKanban,
  users: Users,
};

const iconePorPrioridade: Record<string, LucideIcon> = {
  decisao: BadgeCheck,
  prazo: CalendarClock,
  problema: AlertTriangle,
  projeto: FolderKanban,
  objetivo: Target,
};

const tomUrgencia: Record<Urgencia, "danger" | "warning" | "muted"> = {
  urgente: "danger",
  atencao: "warning",
  normal: "muted",
};

const rotuloUrgencia: Record<Urgencia, string> = {
  urgente: "Urgente",
  atencao: "Atenção",
  normal: "Normal",
};

/* ---------- página ---------- */

function Home() {
  return (
    <div className="flex flex-col gap-5">
      {/* 1 · saudação */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">
            Bom dia, Daniel
          </h1>
          <p className="text-muted-foreground mt-1 text-sm first-letter:uppercase">{dataPorExtenso}</p>
        </div>
        <OrigemDoDado />
      </div>

      {/* 2 · executive inbox */}
      <ExecutiveInbox />

      {/* 3 · KPIs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icone = iconePorKpi[kpi.icone] ?? Wallet;
          return (
            <Card key={kpi.id} className="relative">
              <Icone className="text-muted-foreground/50 absolute top-5 right-5 size-4" />
              <div className="label-xs">{kpi.label}</div>
              <div className="text-foreground mt-2 text-[26px] leading-none font-semibold">
                {kpi.valor}
              </div>
              <div
                className={cn(
                  "mt-2 text-[12px]",
                  kpi.tom === "success" && "text-success",
                  kpi.tom === "warning" && "text-warning",
                  kpi.tom === "danger" && "text-danger",
                  kpi.tom === "neutro" && "text-muted-foreground",
                )}
              >
                {kpi.contexto}
              </div>
            </Card>
          );
        })}
      </div>

      {/* 4 · duas colunas */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="flex flex-col gap-5 xl:col-span-2">
          <Prioridades />
          <Objetivos />
          <ProjetosAtivos />
        </div>
        <div className="flex flex-col gap-5">
          <Equipe />
          <Atividades />
          <Insights />
        </div>
      </div>
    </div>
  );
}

function ExecutiveInbox() {
  if (decisoes.length === 0) {
    return (
      <section className="border-border-strong bg-card rounded-xl border p-8 text-center shadow-[var(--shadow-raised)]">
        <CheckCircle2 className="text-success mx-auto size-5" />
        <p className="text-foreground mt-3 text-[15px] font-semibold">
          Nada precisa da sua decisão agora.
        </p>
        <p className="text-muted-foreground mt-1 text-sm">
          Seus agentes seguem acompanhando e avisam quando algo mudar.
        </p>
      </section>
    );
  }

  return (
    <section className="border-border-strong bg-card rounded-xl border shadow-[var(--shadow-raised)]">
      <header className="border-border flex items-center justify-between border-b px-6 py-5">
        <div>
          <div className="label-xs">Precisa da sua atenção</div>
          <p className="text-muted-foreground mt-1 text-[12px]">
            Só o que depende da sua participação
          </p>
        </div>
        <span className="bg-elevated text-foreground rounded-full px-3 py-1 text-[12px] font-medium">
          {decisoes.length}
        </span>
      </header>

      <div className="divide-border divide-y">
        {decisoes.map((d) => (
          <article key={d.id} className="flex flex-col gap-4 p-6 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Avatar className="size-6">
                  <AvatarFallback className="bg-elevated text-foreground text-[10px] font-medium">
                    {d.inicial}
                  </AvatarFallback>
                </Avatar>
                <span className="text-foreground text-[13px] font-medium">{d.agente}</span>
                <Pill tom="muted">{d.tipo}</Pill>
                <Pill tom={tomUrgencia[d.urgencia]}>{rotuloUrgencia[d.urgencia]}</Pill>
              </div>

              <h3 className="text-foreground mt-3 text-[15px] font-semibold">{d.titulo}</h3>
              <p className="text-muted-foreground mt-1.5 text-sm">{d.contexto}</p>
              <p className="text-muted-foreground text-sm">Impacto: {d.impacto}</p>
              <p className="text-foreground mt-2 text-sm">
                <span className="text-muted-foreground">Recomendação:</span> {d.recomendacao}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <Button size="sm">Aprovar</Button>
              <Button size="sm" variant="outline">
                Revisar
              </Button>
              <Button size="sm" variant="ghost">
                Adiar
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Prioridades() {
  return (
    <Card>
      <CardTitulo
        acao={
          <Link to="/tarefas" className="text-muted-foreground hover:text-foreground text-[12px]">
            Ver tudo
          </Link>
        }
      >
        Prioridades atuais
      </CardTitulo>
      <ul className="divide-border divide-y">
        {prioridades.map((p) => {
          const Icone = iconePorPrioridade[p.tipo] ?? Target;
          return (
            <li key={p.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Icone className="text-muted-foreground size-4 shrink-0" />
              <span className="text-foreground min-w-0 flex-1 truncate text-sm">{p.titulo}</span>
              <span className="text-muted-foreground text-[12px] whitespace-nowrap">{p.prazo}</span>
              <Pill tom="muted">{p.agente}</Pill>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function Objetivos() {
  return (
    <Card>
      <CardTitulo
        acao={
          <Link to="/objetivos" className="text-muted-foreground hover:text-foreground text-[12px]">
            Ver tudo
          </Link>
        }
      >
        Objetivos
      </CardTitulo>
      <div className="flex flex-col gap-5">
        {objetivos.map((o) => (
          <div key={o.id}>
            <div className="flex items-center justify-between gap-3">
              <span className="text-foreground text-sm font-medium">{o.titulo}</span>
              <div className="flex items-center gap-2">
                <Pill tom={o.status === "Atenção" ? "warning" : "success"}>{o.status}</Pill>
                <Pill tom="muted">{o.agente}</Pill>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <Progress value={o.progresso} className="h-1.5" />
              <span className="text-muted-foreground w-9 text-right text-[12px]">
                {o.progresso}%
              </span>
              <span className="text-muted-foreground w-16 text-right text-[12px]">{o.prazo}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProjetosAtivos() {
  const { projetos } = useTorre();

  return (
    <Card>
      <CardTitulo
        acao={
          <Link to="/projetos" className="text-muted-foreground hover:text-foreground text-[12px]">
            Ver tudo
          </Link>
        }
      >
        Projetos ativos
      </CardTitulo>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {projetos.slice(0, 3).map((p) => (
          <div key={p.id} className="border-border bg-elevated/40 rounded-lg border p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-foreground text-sm font-semibold">{p.nome}</h3>
              <Pill tom={p.saude === "Atenção" ? "warning" : "success"}>{p.saude}</Pill>
            </div>
            <p className="text-muted-foreground mt-1 text-[12px]">{p.objetivo}</p>
            <div className="mt-3 flex items-center gap-2">
              <Progress value={p.progresso} className="h-1.5" />
              <span className="text-muted-foreground text-[12px]">{p.progresso}%</span>
            </div>
            <p className="text-foreground mt-3 text-[12px]">{p.proximoPasso}</p>
            <p className="text-muted-foreground text-[12px]">{p.eta}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Equipe() {
  const { agentes } = useTorre();

  return (
    <Card>
      <CardTitulo
        acao={
          <Link to="/agentes" className="text-muted-foreground hover:text-foreground text-[12px]">
            Ver equipe
          </Link>
        }
      >
        Sua equipe
      </CardTitulo>
      <div className="flex flex-col gap-3">
        {agentes.map((a) => (
          <div key={a.id} className="border-border flex items-start gap-3 rounded-lg border p-3">
            <Avatar className="size-9">
              <AvatarFallback className="bg-elevated text-foreground text-[13px] font-medium">
                {a.inicial}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-foreground text-sm font-semibold">{a.nome}</span>
                <Pill tom={a.status === "Precisa de decisão" ? "warning" : "success"}>
                  {a.status}
                </Pill>
              </div>
              <p className="text-muted-foreground text-[12px]">{a.especialidade}</p>
              <p className="text-foreground mt-1.5 truncate text-[13px]">{a.atividade}</p>
              <p className="text-muted-foreground text-[11px]">{a.ha}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/** Diz de onde vem o que está na tela — real ou exemplo. */
function OrigemDoDado() {
  const { modo, diagnostico } = useTorre();
  return (
    <span className="text-muted-foreground text-[12px]">
      {modo === "openclaw-readonly"
        ? `OpenClaw · ${diagnostico.agentesMapeados} agentes lidos de ${diagnostico.stateDir}`
        : "Modo demonstração · nenhum OpenClaw conectado"}
    </span>
  );
}

function Atividades() {
  return (
    <Card>
      <CardTitulo>Atividades recentes</CardTitulo>
      <ul className="flex flex-col gap-3.5">
        {atividades.map((a) => (
          <li key={a.id} className="flex gap-3">
            <span className="bg-muted-foreground/50 mt-1.5 size-1.5 shrink-0 rounded-full" />
            <div className="min-w-0">
              <p className="text-foreground text-[13px]">{a.texto}</p>
              <p className="text-muted-foreground text-[11px]">{a.quando}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Insights() {
  return (
    <Card>
      <CardTitulo
        acao={
          <Link to="/insights" className="text-muted-foreground hover:text-foreground text-[12px]">
            Ver todos
          </Link>
        }
      >
        Recomendações e Insights
      </CardTitulo>
      <div className="flex flex-col gap-3">
        {insights.map((i) => (
          <div key={i.id} className="border-border rounded-lg border p-3">
            <div className="flex flex-wrap items-center gap-2">
              <Pill tom="muted">{i.origem}</Pill>
              <Pill tom="muted">{i.impacto}</Pill>
              <Pill tom={i.prioridade === "Alta" ? "warning" : "neutro"}>{i.prioridade}</Pill>
            </div>
            <p className="text-muted-foreground mt-2 text-[12px]">{i.justificativa}</p>
            <p className="text-foreground mt-2 text-[13px] font-medium">{i.acao}</p>
            <Link
              to="/insights"
              className="text-accent mt-2 inline-flex items-center gap-1 text-[12px]"
            >
              Aprofundar <ArrowRight className="size-3" />
            </Link>
          </div>
        ))}
      </div>
    </Card>
  );
}
