import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Hammer, TrendingUp, Wallet } from "lucide-react";
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardTitulo, Kpi, Pill } from "@/components/painel";
import { brl, desembolsos, fasesObra, gastosEtapa, vencimentos } from "@/data/financeiro";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/financeiro/apartamento")({
  head: () => ({
    meta: [
      { title: "Apartamento · Financeiro · LifeOS" },
      {
        name: "description",
        content: "Cronograma da obra, gastos planejados x realizados, vencimentos e desembolsos.",
      },
      { property: "og:title", content: "Apartamento · Financeiro · LifeOS" },
      {
        property: "og:description",
        content: "Acompanhamento financeiro da obra do apartamento no LifeOS.",
      },
    ],
  }),
  component: ApartamentoPage,
});

function ApartamentoPage() {
  const planejado = gastosEtapa.reduce((s, g) => s + g.planejado, 0);
  const realizado = gastosEtapa.reduce((s, g) => s + g.realizado, 0);
  const desvio = ((realizado - planejado) / planejado) * 100;
  const progresso = Math.round(
    fasesObra.reduce((s, f) => s + f.progresso, 0) / fasesObra.length,
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Orçamento total"
          valor={brl(planejado, 0)}
          contexto="5 etapas planejadas"
          icone={<Wallet className="size-4" />}
        />
        <Kpi
          label="Já desembolsado"
          valor={brl(realizado, 0)}
          contexto={`${Math.round((realizado / planejado) * 100)}% do orçamento`}
          icone={<TrendingUp className="size-4" />}
        />
        <Kpi
          label="Desvio acumulado"
          valor={`${desvio > 0 ? "+" : ""}${desvio.toFixed(1).replace(".", ",")}%`}
          contexto="Acabamento acima do previsto"
          tom={desvio > 0 ? "warning" : "success"}
          icone={<Hammer className="size-4" />}
        />
        <Kpi
          label="Progresso da obra"
          valor={`${progresso}%`}
          contexto="Entrega prevista fev 2027"
          icone={<CalendarClock className="size-4" />}
        />
      </div>

      <Card>
        <CardTitulo acao={<Pill tom="neutro">Cronograma</Pill>}>Fases da obra</CardTitulo>
        <ul className="space-y-4">
          {fasesObra.map((f) => (
            <li key={f.nome}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px]">
                <span className="text-foreground truncate font-medium">{f.nome}</span>
                <span className="flex items-center gap-2">
                  <span className="text-muted-foreground text-[12px]">{f.data}</span>
                  <Pill
                    tom={
                      f.status === "concluida"
                        ? "success"
                        : f.status === "andamento"
                          ? "neutro"
                          : "muted"
                    }
                  >
                    {f.status === "concluida"
                      ? "Concluída"
                      : f.status === "andamento"
                        ? "Em andamento"
                        : "Futura"}
                  </Pill>
                </span>
              </div>
              <div className="bg-elevated h-1.5 w-full overflow-hidden rounded-full">
                <div
                  className={cn(
                    "h-full rounded-full",
                    f.status === "concluida" ? "bg-success" : "bg-accent",
                  )}
                  style={{ width: `${f.progresso}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardTitulo>Planejado x realizado por etapa</CardTitulo>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gastosEtapa} barGap={4}>
                <XAxis
                  dataKey="etapa"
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
                <Bar
                  dataKey="planejado"
                  name="Planejado"
                  fill="var(--color-muted-foreground)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="realizado"
                  name="Realizado"
                  fill="var(--color-accent)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitulo acao={<Pill tom="warning">Próximos 30 dias</Pill>}>Vencimentos</CardTitulo>
          <ul className="space-y-2">
            {vencimentos.map((v) => (
              <li
                key={v.id}
                className="border-border bg-elevated/50 flex items-center justify-between gap-3 rounded-lg border px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-foreground truncate text-[13px] font-medium">
                    {v.descricao}
                  </div>
                  <div className="text-muted-foreground text-[12px]">
                    {v.data} · em {v.dias} dias
                  </div>
                </div>
                <span className="text-foreground text-[13px] font-medium whitespace-nowrap">
                  {brl(v.valor, 0)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-0">
        <div className="p-6 pb-0">
          <CardTitulo>Desembolsos recentes</CardTitulo>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-[13px]">
            <thead>
              <tr className="border-border border-b">
                {["Data", "Descrição", "Fase", "Fornecedor", "Valor"].map((h) => (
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
              {desembolsos.map((d) => (
                <tr key={d.id} className="border-border/60 hover:bg-elevated/60 border-b">
                  <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">{d.data}</td>
                  <td className="text-foreground px-4 py-3">{d.descricao}</td>
                  <td className="text-muted-foreground px-4 py-3">{d.fase}</td>
                  <td className="text-muted-foreground px-4 py-3">{d.fornecedor}</td>
                  <td className="text-foreground px-4 py-3 text-right font-medium whitespace-nowrap">
                    {brl(d.valor, 0)}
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
