import { createFileRoute } from "@tanstack/react-router";
import { Coins, PieChart as PieIcon, TrendingUp, Wallet } from "lucide-react";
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
import { ativos, brl, carteiraPorClasse, evolucaoPatrimonio, pct } from "@/data/financeiro";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/financeiro/investimentos")({
  head: () => ({
    meta: [
      { title: "Investimentos · Financeiro · LifeOS" },
      {
        name: "description",
        content: "Carteira de investimentos, rentabilidade, alocação ideal e sugestões do Bira.",
      },
      { property: "og:title", content: "Investimentos · Financeiro · LifeOS" },
      {
        property: "og:description",
        content: "Carteira de investimentos, rentabilidade e alocação ideal no LifeOS.",
      },
    ],
  }),
  component: InvestimentosPage,
});

const CORES = ["var(--color-accent)", "var(--color-muted-foreground)"];

function InvestimentosPage() {
  const saldoTotal = ativos.reduce((s, a) => s + a.saldo, 0);
  const investido = ativos.reduce((s, a) => s + a.precoMedio * a.quantidade, 0);
  const ganho = saldoTotal - investido;
  const rentabilidade = (ganho / investido) * 100;
  const paraComprar = ativos.filter((a) => a.comprar);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Patrimônio investido"
          valor={brl(saldoTotal)}
          contexto="7 ativos em carteira"
          icone={<Wallet className="size-4" />}
        />
        <Kpi
          label="Total aportado"
          valor={brl(investido)}
          contexto="Custo médio consolidado"
          icone={<Coins className="size-4" />}
        />
        <Kpi
          label="Resultado"
          valor={brl(ganho)}
          contexto={<Delta valor={rentabilidade} />}
          icone={<TrendingUp className="size-4" />}
        />
        <Kpi
          label="Concentração"
          valor={pct(carteiraPorClasse[0]!.valor)}
          contexto="em FIIs — acima do ideal"
          tom="warning"
          icone={<PieIcon className="size-4" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardTitulo acao={<Pill tom="muted">12 meses</Pill>}>Evolução do patrimônio</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={evolucaoPatrimonio}>
                <defs>
                  <linearGradient id="grad-aplicado" x1="0" y1="0" x2="0" y2="1">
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
                  width={54}
                  tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => brl(v)}
                />
                <Area
                  type="monotone"
                  dataKey="aplicado"
                  name="Aplicado"
                  stroke="var(--color-accent)"
                  fill="url(#grad-aplicado)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="ganho"
                  name="Ganho"
                  stroke="var(--color-success)"
                  fill="transparent"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitulo>Composição da carteira</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={carteiraPorClasse}
                  dataKey="valor"
                  nameKey="nome"
                  innerRadius={62}
                  outerRadius={92}
                  paddingAngle={2}
                  stroke="none"
                >
                  {carteiraPorClasse.map((_, i) => (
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
                  formatter={(v: number) => pct(v)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-0">
        <div className="p-6 pb-0">
          <CardTitulo acao={<Pill tom="neutro">Notas do Bira</Pill>}>Ativos em carteira</CardTitulo>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-[13px]">
            <thead>
              <tr className="border-border border-b">
                {[
                  "Ativo",
                  "Qtd.",
                  "Preço médio",
                  "Preço atual",
                  "Variação",
                  "Rentab.",
                  "Saldo",
                  "% carteira",
                  "% ideal",
                  "Nota",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-muted-foreground px-4 py-3 text-left text-[11px] font-medium tracking-wide uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ativos.map((a) => (
                <tr key={a.ticker} className="border-border/60 hover:bg-elevated/60 border-b">
                  <td className="px-4 py-3">
                    <div className="text-foreground font-medium">{a.ticker}</div>
                    <div className="text-muted-foreground text-[11px]">{a.tipo}</div>
                  </td>
                  <td className="text-muted-foreground px-4 py-3">{a.quantidade}</td>
                  <td className="text-muted-foreground px-4 py-3">{brl(a.precoMedio)}</td>
                  <td className="text-foreground px-4 py-3">{brl(a.precoAtual)}</td>
                  <td className="px-4 py-3">
                    <Delta valor={a.variacao} />
                  </td>
                  <td className="px-4 py-3">
                    <Delta valor={a.rentabilidade} />
                  </td>
                  <td className="text-foreground px-4 py-3 font-medium">{brl(a.saldo)}</td>
                  <td className="text-muted-foreground px-4 py-3">{pct(a.percCarteira)}</td>
                  <td className="text-muted-foreground px-4 py-3">{pct(a.percIdeal)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "text-[13px] font-medium",
                        a.nota >= 9 ? "text-success" : "text-warning",
                      )}
                    >
                      {a.nota}/10
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardTitulo acao={<Pill tom="neutro">Bira</Pill>}>Sugestão de aporte</CardTitulo>
        <p className="text-muted-foreground mb-4 text-[13px]">
          Estes ativos estão abaixo do percentual ideal. Priorize-os no próximo aporte para
          reequilibrar a carteira.
        </p>
        <ul className="space-y-2">
          {paraComprar.map((a) => (
            <li
              key={a.ticker}
              className="border-border bg-elevated/50 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3"
            >
              <div className="min-w-0">
                <div className="text-foreground text-[13px] font-medium">{a.ticker}</div>
                <div className="text-muted-foreground text-[12px]">
                  {pct(a.percCarteira)} na carteira · ideal {pct(a.percIdeal)}
                </div>
              </div>
              <Pill tom="success">Comprar</Pill>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
