import { createFileRoute } from "@tanstack/react-router";
import { Coins, Info, TriangleAlert } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardTitulo, Delta, Kpi, Pill } from "@/components/painel";
import { brl } from "@/data/financeiro";
import { useTorre } from "@/components/torre-provider";
import { alertaCusto } from "@/data/operacao";

export const Route = createFileRoute("/custos")({
  head: () => ({
    meta: [
      { title: "Custos e Modelos · Torre de Controle" },
      {
        name: "description",
        content: "Custo estimado de tokens e chamadas do LifeOS, por agente e por modelo.",
      },
      { property: "og:title", content: "Custos e Modelos · Torre de Controle" },
      {
        property: "og:description",
        content: "Custo estimado de tokens e chamadas do LifeOS, por agente e por modelo.",
      },
    ],
  }),
  component: CustosPage,
});

const milhares = (n: number) => n.toLocaleString("pt-BR");

function CustosPage() {
  const { custos, ehDemo } = useTorre();
  const {
    resumo: resumoCustos,
    diario: custoDiario,
    porAgente: custoPorAgente,
    porModelo: custoPorModelo,
  } = custos;

  const variacao =
    ((resumoCustos.custoMes - resumoCustos.custoMesAnterior) / resumoCustos.custoMesAnterior) * 100;
  const maiorCusto = Math.max(...custoPorAgente.map((a) => a.custo));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Coins className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">
            Custos e Modelos
          </h1>
          <p className="text-muted-foreground text-sm">
            Quanto custa manter a equipe de agentes rodando.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Custo do mês"
          valor={brl(resumoCustos.custoMes)}
          contexto={<Delta valor={variacao} />}
          icone={<Coins className="size-4" />}
        />
        <Kpi
          label="Mês anterior"
          valor={brl(resumoCustos.custoMesAnterior)}
          contexto="julho de 2026"
        />
        <Kpi
          label="Tokens"
          valor={milhares(resumoCustos.totalTokens)}
          contexto={`${milhares(resumoCustos.chamadas)} chamadas`}
        />
        <Kpi
          label="Precificação"
          valor={`${resumoCustos.coberturaPrecificacao}%`}
          contexto={`${resumoCustos.chamadasSemPreco} chamadas sem preço`}
          tom={resumoCustos.coberturaPrecificacao < 100 ? "warning" : "muted"}
        />
      </div>

      {/* O painel do curso deixa explícito que o número é estimado, não faturado. */}
      <Card className="flex flex-wrap items-start gap-3 py-4">
        <Info className="text-muted-foreground mt-0.5 size-4 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-foreground text-[13px]">
            Valores <span className="font-medium">estimados a partir do uso local</span> — não são
            uma fatura.
          </p>
          <p className="text-muted-foreground mt-0.5 text-[12px]">Origem: {resumoCustos.origem}</p>
        </div>
      </Card>

      <Card>
        <CardTitulo acao={<Pill>agosto de 2026</Pill>}>Custo diário</CardTitulo>
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={custoDiario}>
              <CartesianGrid stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="dia"
                tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
                interval={2}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={(v: number) => brl(v, 0)}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--color-popover)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(v: number) => brl(v)}
                labelFormatter={(l) => `Dia ${l}`}
              />
              <Line
                type="monotone"
                dataKey="custo"
                stroke="var(--color-accent)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-0">
          <div className="p-6 pb-0">
            <CardTitulo>Custo por agente</CardTitulo>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left">
              <thead>
                <tr className="border-border border-b">
                  {["Agente", "Modelos", "Tokens", "Chamadas", "Custo"].map((h) => (
                    <th key={h} className="label-xs px-5 py-2.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {custoPorAgente.map((a) => (
                  <tr key={a.agente}>
                    <td className="px-5 py-3">
                      <div className="text-foreground text-[13px] font-medium">{a.agente}</div>
                      <div className="bg-elevated mt-1.5 h-1 w-24 overflow-hidden rounded-full">
                        <div
                          className="bg-accent h-full rounded-full"
                          style={{ width: `${(a.custo / maiorCusto) * 100}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {a.modelos.map((m) => (
                          <Pill key={m}>{m}</Pill>
                        ))}
                      </div>
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {milhares(a.tokens)}
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {milhares(a.chamadas)}
                    </td>
                    <td className="text-foreground px-5 py-3 text-[13px] font-medium">
                      {brl(a.custo)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-0">
          <div className="p-6 pb-0">
            <CardTitulo>Custo por modelo</CardTitulo>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-border border-b">
                  {["Modelo", "Entrada", "Saída", "Chamadas", "Custo"].map((h) => (
                    <th key={h} className="label-xs px-5 py-2.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {custoPorModelo.map((m) => (
                  <tr key={m.modelo}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <code className="text-foreground font-mono text-[12px]">{m.modelo}</code>
                        {m.semPreco && <Pill tom="warning">sem preço</Pill>}
                      </div>
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {milhares(m.entrada)}
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {milhares(m.saida)}
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">
                      {milhares(m.chamadas)}
                    </td>
                    <td className="text-foreground px-5 py-3 text-[13px] font-medium">
                      {m.semPreco ? "—" : brl(m.custo)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {ehDemo("custos") && (
        <Card className="border-warning/40">
          <p className="text-muted-foreground text-[13px]">
            O ledger <code>workspace/usage/llm-usage.jsonl</code> não foi encontrado — os números
            abaixo são de exemplo.
          </p>
        </Card>
      )}

      <Card className="border-warning/40">
        <div className="flex items-start gap-3">
          <TriangleAlert className="text-warning mt-0.5 size-4 shrink-0" />
          <div>
            <p className="text-foreground text-[13px] font-medium">
              {alertaCusto.agente} acima da própria média
            </p>
            <p className="text-muted-foreground mt-1 text-[13px]">{alertaCusto.texto}</p>
            <p className="text-foreground mt-2 text-[12px]">
              <span className="text-warning font-medium">Sugestão: </span>
              {alertaCusto.acao}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
