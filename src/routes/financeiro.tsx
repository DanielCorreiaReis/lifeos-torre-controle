import { createFileRoute, Outlet } from "@tanstack/react-router";
import { CalendarDays, Home, LineChart, PiggyBank, Target, Wallet } from "lucide-react";
import { useState } from "react";

import { DomainTabs, type DomainTab } from "@/components/layout/domain-tabs";
import { Pill } from "@/components/painel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/financeiro")({
  head: () => ({
    meta: [
      { title: "Financeiro · Torre de Controle" },
      {
        name: "description",
        content:
          "Área financeira do LifeOS: resumo, investimentos, dia a dia, apartamento e metas, acompanhados pelo agente Bira.",
      },
      { property: "og:title", content: "Financeiro · Torre de Controle" },
      {
        property: "og:description",
        content: "Resumo, investimentos, orçamento, apartamento e metas financeiras do LifeOS.",
      },
    ],
  }),
  component: FinanceiroLayout,
});

const tabs: DomainTab[] = [
  { label: "Resumo", to: "/financeiro/resumo", icone: LineChart },
  { label: "Investimentos", to: "/financeiro/investimentos", icone: Wallet },
  { label: "Dia a Dia", to: "/financeiro/dia-a-dia", icone: CalendarDays },
  { label: "Apartamento", to: "/financeiro/apartamento", icone: Home },
  { label: "Metas", to: "/financeiro/metas", icone: Target },
];

const periodos = ["Mês atual", "3M", "12M", "Máx"];

function FinanceiroLayout() {
  const [periodo, setPeriodo] = useState("Mês atual");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <PiggyBank className="size-4" />
          </div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Financeiro</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="border-border bg-card flex rounded-lg border p-0.5">
            {periodos.map((p) => (
              <button
                key={p}
                onClick={() => setPeriodo(p)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[12px] transition-colors",
                  periodo === p
                    ? "bg-elevated text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {p}
              </button>
            ))}
          </div>
          <Pill>Bira · atualizado há 12 min</Pill>
        </div>
      </div>

      <DomainTabs tabs={tabs} />

      <Outlet />
    </div>
  );
}
