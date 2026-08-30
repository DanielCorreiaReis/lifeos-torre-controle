import { createFileRoute } from "@tanstack/react-router";
import { Flag, Target, TrendingUp, TriangleAlert } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardTitulo, Kpi, LinhaApoio, Pill } from "@/components/painel";
import type { Tom } from "@/components/painel";
import { brl, metas } from "@/data/financeiro";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/financeiro/metas")({
  head: () => ({
    meta: [
      { title: "Metas financeiras · LifeOS" },
      {
        name: "description",
        content: "Progresso das metas financeiras, aportes necessários e projeções do Bira.",
      },
      { property: "og:title", content: "Metas financeiras · LifeOS" },
      {
        property: "og:description",
        content: "Acompanhe metas, aportes e projeções financeiras no LifeOS.",
      },
    ],
  }),
  component: MetasPage,
});

const TOM_STATUS: Record<string, Tom> = {
  "No caminho": "success",
  Atenção: "warning",
  "Em risco": "danger",
};

function MetasPage() {
  const totalAlvo = metas.reduce((s, m) => s + m.alvo, 0);
  const totalAtual = metas.reduce((s, m) => s + m.atual, 0);
  const emRisco = metas.filter((m) => m.status !== "No caminho").length;
  const aporteMensal = metas.reduce((s, m) => s + m.aporteReal, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Metas ativas"
          valor={String(metas.length)}
          contexto="Acompanhadas pelo Bira"
          icone={<Target className="size-4" />}
        />
        <Kpi
          label="Acumulado"
          valor={brl(totalAtual, 0)}
          contexto={`${Math.round((totalAtual / totalAlvo) * 100)}% de ${brl(totalAlvo, 0)}`}
          icone={<TrendingUp className="size-4" />}
        />
        <Kpi
          label="Aporte mensal"
          valor={brl(aporteMensal, 0)}
          contexto="Somatório dos aportes atuais"
          icone={<Flag className="size-4" />}
        />
        <Kpi
          label="Metas fora do ritmo"
          valor={String(emRisco)}
          contexto="Exigem ajuste de aporte"
          tom="warning"
          icone={<TriangleAlert className="size-4" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {metas.map((m) => {
          const perc = Math.min((m.atual / m.alvo) * 100, 100);
          const gap = m.aporteNecessario - m.aporteReal;
          return (
            <Card key={m.id}>
              <CardTitulo acao={<Pill tom={TOM_STATUS[m.status] ?? "muted"}>{m.status}</Pill>}>
                {m.nome}
              </CardTitulo>

              <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px]">
                <span className="text-foreground font-medium">{brl(m.atual, 0)}</span>
                <span className="text-muted-foreground">de {brl(m.alvo, 0)}</span>
              </div>
              <div className="bg-elevated h-1.5 w-full overflow-hidden rounded-full">
                <div
                  className={cn(
                    "h-full rounded-full",
                    m.status === "Em risco"
                      ? "bg-danger"
                      : m.status === "Atenção"
                        ? "bg-warning"
                        : "bg-success",
                  )}
                  style={{ width: `${perc}%` }}
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <LinhaApoio label="Prazo" valor={m.prazo} />
                <LinhaApoio label="Meses restantes" valor={`${m.meses}`} />
                <LinhaApoio label="Aporte necessário" valor={brl(m.aporteNecessario, 0)} />
                <LinhaApoio label="Aporte atual" valor={brl(m.aporteReal, 0)} />
              </div>

              <div className="mt-4 h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={m.projecao}>
                    <XAxis
                      dataKey="m"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      width={48}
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
                      labelFormatter={(l) => `Mês ${l}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="atual"
                      name="Ritmo atual"
                      stroke="var(--color-accent)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="necessaria"
                      name="Ritmo necessário"
                      stroke="var(--color-muted-foreground)"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <p className="text-muted-foreground mt-3 text-[12px]">
                {m.leitura}
                {gap > 0 && (
                  <span className="text-warning"> Ajuste sugerido: +{brl(gap, 0)}/mês.</span>
                )}
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
