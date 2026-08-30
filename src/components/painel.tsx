import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("card-surface p-6", className)}>{children}</section>;
}

export function CardTitulo({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
  return (
    <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-foreground text-[15px] font-semibold">{children}</h2>
      {acao}
    </header>
  );
}

export function SecaoTitulo({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <h2 className="text-foreground text-[20px] font-semibold">{children}</h2>
      {acao}
    </div>
  );
}

export type Tom = "neutro" | "success" | "warning" | "danger" | "muted";

export function Pill({ children, tom = "muted" }: { children: ReactNode; tom?: Tom }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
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

export function Delta({
  valor,
  sufixo = "%",
  pill = false,
}: {
  valor: number;
  sufixo?: string;
  pill?: boolean;
}) {
  const positivo = valor >= 0;
  const Icone = positivo ? ArrowUpRight : ArrowDownRight;
  const texto = `${valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${sufixo}`;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[12px] font-medium whitespace-nowrap",
        positivo ? "text-success" : "text-danger",
        pill && "rounded-full border px-2 py-0.5",
        pill && (positivo ? "border-success/35" : "border-danger/35"),
      )}
    >
      <Icone className="size-3" />
      {texto}
    </span>
  );
}

export function Kpi({
  label,
  valor,
  contexto,
  icone,
  tom = "muted",
}: {
  label: string;
  valor: ReactNode;
  contexto?: ReactNode;
  icone?: ReactNode;
  tom?: Tom;
}) {
  return (
    <Card>
      <div className="flex items-start gap-4">
        {icone && (
          <div className="bg-elevated text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-full">
            {icone}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="label-xs">{label}</div>
          <div className="text-foreground mt-1.5 text-[22px] leading-none font-semibold">
            {valor}
          </div>
          {contexto && (
            <div
              className={cn(
                "mt-2 text-[12px]",
                tom === "success" && "text-success",
                tom === "warning" && "text-warning",
                tom === "danger" && "text-danger",
                (tom === "muted" || tom === "neutro") && "text-muted-foreground",
              )}
            >
              {contexto}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

/** Barra de progresso. O tom carrega o status — cinza é o padrão neutro. */
export function Barra({
  valor,
  tom = "neutro",
  className,
}: {
  valor: number;
  tom?: Tom;
  className?: string;
}) {
  return (
    <div className={cn("bg-elevated h-2 overflow-hidden rounded-full", className)}>
      <div
        className={cn(
          "h-full rounded-full transition-all",
          tom === "success" && "bg-success",
          tom === "warning" && "bg-warning",
          tom === "danger" && "bg-danger",
          (tom === "neutro" || tom === "muted") && "bg-accent",
        )}
        style={{ width: `${Math.min(100, Math.max(0, valor))}%` }}
      />
    </div>
  );
}

export function LinhaApoio({ label, valor }: { label: string; valor: ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="text-muted-foreground truncate text-[11px]">{label}</div>
      <div className="text-foreground truncate text-[13px] font-medium">{valor}</div>
    </div>
  );
}
