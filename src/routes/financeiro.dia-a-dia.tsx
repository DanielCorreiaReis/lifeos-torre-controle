import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownCircle, ArrowUpCircle, Percent, Receipt } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardTitulo, Kpi, Pill } from "@/components/painel";
import { brl, categoriasOrcamento, despesasCategoria, receitasDespesas, transacoes } from "@/data/financeiro";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/financeiro/dia-a-dia")({
  head: () => ({
    meta: [
      { title: "Dia a dia · Financeiro · LifeOS" },
      {
        name: "description",
        content: "Receitas, despesas, orçamento por categoria e transações recentes.",
      },
      { property: "og:title", content: "Dia a dia · Financeiro · LifeOS" },
      {
        property: "og:description",
        content: "Fluxo de caixa mensal, orçamento por categoria e transações no LifeOS.",
      },
    ],
  }),
  component: DiaADiaPage,
});

function DiaADiaPage() {
  const mes = receitasDespesas[receitasDespesas.length - 1]!;
  const saldo = mes.receitas - mes.despesas;
  const taxa = (saldo / mes.receitas) * 100;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Receitas do mês"
          valor={brl(mes.receitas, 0)}
          contexto="Salário + freelances"
          tom="success"
          icone={<ArrowUpCircle className="size-4" />}
        />
        <Kpi
          label="Despesas do mês"
          valor={brl(mes.despesas, 0)}
          contexto="Parcial até 30/08"
          icone={<ArrowDownCircle className="size-4" />}
        />
        <Kpi
          label="Saldo do mês"
          valor={brl(saldo, 0)}
          contexto="Disponível para aportes"
          tom="success"
          icone={<Receipt className="size-4" />}
        />
        <Kpi
          label="Taxa de poupança"
          valor={`${taxa.toFixed(1).replace(".", ",")}%`}
          contexto="Acima da meta de 30%"
          tom="success"
          icone={<Percent className="size-4" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitulo acao={<Pill tom="muted">6 meses</Pill>}>Receitas x despesas</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={receitasDespesas} barGap={4}>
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
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-elevated)" }}
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => brl(v, 0)}
                />
                <Legend
                  formatter={(v) => (
                    <span style={{ color: "var(--color-muted-foreground)", fontSize: 12 }}>{v}</span>
                  )}
                />
                <Bar dataKey="receitas" name="Receitas" fill="var(--color-success)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="despesas" name="Despesas" fill="var(--color-accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitulo>Despesas por categoria</CardTitulo>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={despesasCategoria} layout="vertical" margin={{ left: 12 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="nome"
                  tickLine={false}
                  axisLine={false}
                  width={92}
                  tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-elevated)" }}
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => brl(v, 0)}
                />
                <Bar dataKey="valor" name="Gasto" radius={[0, 4, 4, 0]}>
                  {despesasCategoria.map((_, i) => (
                    <Cell key={i} fill="var(--color-accent)" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <CardTitulo acao={<Pill tom="neutro">Orçamento de agosto</Pill>}>
          Gasto x orçado por categoria
        </CardTitulo>
        <ul className="space-y-4">
          {categoriasOrcamento.map((c) => {
            const perc = (c.gasto / c.orcado) * 100;
            const estourou = perc > 100;
            return (
              <li key={c.nome}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px]">
                  <span className="text-foreground truncate font-medium">{c.nome}</span>
                  <span className={cn(estourou ? "text-danger" : "text-muted-foreground")}>
                    {brl(c.gasto, 0)} / {brl(c.orcado, 0)}
                  </span>
                </div>
                <div className="bg-elevated h-1.5 w-full overflow-hidden rounded-full">
                  <div
                    className={cn("h-full rounded-full", estourou ? "bg-danger" : "bg-accent")}
                    style={{ width: `${Math.min(perc, 100)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card className="p-0">
        <div className="p-6 pb-0">
          <CardTitulo>Transações recentes</CardTitulo>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[13px]">
            <thead>
              <tr className="border-border border-b">
                {["Data", "Descrição", "Categoria", "Forma", "Valor"].map((h) => (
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
              {transacoes.map((t) => (
                <tr key={t.id} className="border-border/60 hover:bg-elevated/60 border-b">
                  <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">{t.data}</td>
                  <td className="text-foreground px-4 py-3">{t.descricao}</td>
                  <td className="text-muted-foreground px-4 py-3">{t.categoria}</td>
                  <td className="text-muted-foreground px-4 py-3">{t.forma}</td>
                  <td
                    className={cn(
                      "px-4 py-3 text-right font-medium whitespace-nowrap",
                      t.valor >= 0 ? "text-success" : "text-foreground",
                    )}
                  >
                    {brl(t.valor)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
