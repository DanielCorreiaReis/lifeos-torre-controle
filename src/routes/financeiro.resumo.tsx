import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Info, Landmark, PiggyBank, TrendingUp, Wallet } from "lucide-react";
import {
  Area,
  AreaChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardTitulo, Delta, Kpi, Pill } from "@/components/painel";
import { alertasBira, alocacao, brl, patrimonio12M } from "@/data/financeiro";

export const Route = createFileRoute("/financeiro/resumo")({
  head: () => ({
    meta: [
      { title: "Resumo financeiro · LifeOS" },
      {
        name: "description",
        content: "Visão consolidada do patrimônio, alocação e alertas do agente Bira.",
      },
      { property: "og:title", content: "Resumo financeiro · LifeOS" },
      {
        property: "og:description",
        content: "Patrimônio, alocação e leitura financeira consolidada no LifeOS.",
      },
    ],
  }),
  component: ResumoPage,
});

const CORES = [
  "var(--color-accent)",
  "var(--color-success)",
  "var(--color-warning)",
  "var(--color-muted-foreground)",
];

const ICONE_ALERTA = {
  risco: AlertTriangle,
  atencao: Info,
  ok: CheckCircle2,
} as const;

const TOM_ALERTA = {
  risco: "danger",
  atencao: "warning",
  ok: "success",
} as const;

function ResumoPage() {
  const total = alocacao.reduce((s, a) => s + a.valor, 0);
  const anterior = patrimonio12M[patrimonio12M.length - 2]!.valor;
  const atual = patrimonio12M[patrimonio12M.length - 1]!.valor;
  const variacaoMes = ((atual - anterior) / anterior) * 100;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Patrimônio total"
          valor={brl(total, 0)}
          contexto={<Delta valor={variacaoMes} />}
          icone={<Landmark className="size-4" />}
        />
        <Kpi
          label="Reserva de emergência"
          valor={brl(62400, 0)}
          contexto="7,4 meses de custo de vida"
          tom="success"
          icone={<PiggyBank className="size-4" />}
        />
        <Kpi
          label="Taxa de poupança"
          valor="32,7%"
          contexto="Quarto mês acima de 30%"
          tom="success"
          icone={<TrendingUp className="size-4" />}
        />
        <Kpi
          label="Liquidez imediata"
          valor={brl(32996, 0)}
          contexto="Conta corrente + corretora"
          icone={<Wallet className="size-4" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardTitulo acao={<Pill tom="muted">12 meses</Pill>}>Patrimônio ao longo do tempo</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={patrimonio12M}>
                <defs>
                  <linearGradient id="grad-patrimonio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="mes"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={64}
                  tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => brl(v, 0)}
                />
                <Area
                  type="monotone"
                  dataKey="valor"
                  name="Patrimônio"
                  stroke="var(--color-accent)"
                  fill="url(#grad-patrimonio)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitulo>Onde está o dinheiro</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={alocacao}
                  dataKey="valor"
                  nameKey="nome"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={2}
                  stroke="none"
                >
                  {alocacao.map((_, i) => (
                    <Cell key={i} fill={CORES[i % CORES.length]} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  formatter={(v) => (
                    <span style={{ color: "var(--color-muted-foreground)", fontSize: 12 }}>{v}</span>
                  )}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => brl(v, 0)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <CardTitulo acao={<Pill tom="neutro">Bira</Pill>}>Leitura do agente financeiro</CardTitulo>
        <ul className="space-y-2">
          {alertasBira.map((a) => {
            const Icone = ICONE_ALERTA[a.severidade];
            return (
              <li
                key={a.id}
                className="border-border bg-elevated/50 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-lg border px-4 py-3 sm:flex sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <Icone
                    className={
                      a.severidade === "risco"
                        ? "text-danger size-4 shrink-0"
                        : a.severidade === "atencao"
                          ? "text-warning size-4 shrink-0"
                          : "text-success size-4 shrink-0"
                    }
                  />
                  <span className="text-foreground min-w-0 text-[13px]">{a.texto}</span>
                </div>
                <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                  <Pill tom={TOM_ALERTA[a.severidade]}>{a.acao}</Pill>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-4">
          <Link
            to="/financeiro/metas"
            className="text-accent text-[13px] font-medium hover:underline"
          >
            Ver metas financeiras →
          </Link>
        </div>
      </Card>
    </div>
  );
}
