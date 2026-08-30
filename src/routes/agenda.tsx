import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, LayoutGrid, List, TriangleAlert } from "lucide-react";
import { useState } from "react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { Switch } from "@/components/ui/switch";
import { useTorre } from "@/components/torre-provider";
import {
  eventosDoMes,
  proximosItens,
  type Evento,
  type Rotina,
  tomDoTipoEvento,
} from "@/data/operacao";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda e Cron · Torre de Controle" },
      {
        name: "description",
        content:
          "Compromissos, vencimentos, marcos e rotinas automatizadas do LifeOS em uma visão temporal.",
      },
      { property: "og:title", content: "Agenda e Cron · Torre de Controle" },
      {
        property: "og:description",
        content: "Compromissos, vencimentos, marcos e rotinas automatizadas do LifeOS.",
      },
    ],
  }),
  component: AgendaPage,
});

const DIAS_SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
/** Agosto de 2026 começa num sábado (índice 5 numa semana que abre na segunda). */
const OFFSET_PRIMEIRO_DIA = 5;
const DIAS_NO_MES = 31;
const HOJE = 30;

function AgendaPage() {
  const { rotinas } = useTorre();
  const [visao, setVisao] = useState<"Calendário" | "Lista">("Calendário");
  const ativas = rotinas.filter((r) => r.ativa);
  const pausadas = rotinas.filter((r) => !r.ativa);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <CalendarClock className="size-4" />
          </div>
          <div>
            <h1 className="text-foreground text-[28px] leading-tight font-semibold">
              Agenda e Cron
            </h1>
            <p className="text-muted-foreground text-sm">
              O que está chegando e o que pode virar problema se você não agir.
            </p>
          </div>
        </div>
        <div className="border-border bg-card flex rounded-lg border p-0.5">
          {(["Calendário", "Lista"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setVisao(v)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] transition-colors",
                visao === v
                  ? "bg-elevated text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {v === "Calendário" ? (
                <LayoutGrid className="size-3.5" />
              ) : (
                <List className="size-3.5" />
              )}
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Faixa de prioridade: o que está chegando, com os críticos em destaque. */}
      <Card>
        <CardTitulo acao={<Pill>próximos 30 dias</Pill>}>O que está chegando</CardTitulo>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {proximosItens.map((p) => (
            <div
              key={p.id}
              className={cn(
                "rounded-lg border p-3",
                p.critico ? "border-warning/40 bg-warning/5" : "border-border",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-foreground text-[13px] font-medium">{p.titulo}</span>
                {p.critico && <TriangleAlert className="text-warning mt-0.5 size-3.5 shrink-0" />}
              </div>
              <p className="text-muted-foreground mt-1 text-[11px]">{p.quando}</p>
              <p className="text-muted-foreground mt-2 text-[12px]">{p.detalhe}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <Card>
          <CardTitulo acao={<Pill tom="neutro">agosto de 2026</Pill>}>
            {visao === "Calendário" ? "Calendário" : "Todos os itens do mês"}
          </CardTitulo>

          {visao === "Calendário" ? (
            <>
              <div className="mb-2 grid grid-cols-7 gap-1.5">
                {DIAS_SEMANA.map((d) => (
                  <span key={d} className="label-xs text-center">
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: OFFSET_PRIMEIRO_DIA }).map((_, i) => (
                  <span key={`vazio-${i}`} />
                ))}
                {Array.from({ length: DIAS_NO_MES }, (_, i) => i + 1).map((dia) => {
                  const doDia = eventosDoMes.filter((e) => e.dia === dia);
                  return (
                    <div
                      key={dia}
                      className={cn(
                        "border-border min-h-[76px] rounded-lg border p-1.5",
                        dia === HOJE && "border-accent/50 bg-accent/5",
                      )}
                    >
                      <span
                        className={cn(
                          "text-[11px]",
                          dia === HOJE
                            ? "text-accent font-semibold"
                            : "text-muted-foreground",
                        )}
                      >
                        {dia}
                      </span>
                      <div className="mt-1 space-y-1">
                        {doDia.map((e) => (
                          <EventoChip key={e.id} evento={e} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-border mt-4 flex flex-wrap gap-3 border-t pt-4">
                {(["Compromisso", "Vencimento", "Marco", "Rotina"] as const).map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <span className={cn("size-2 rounded-full", corDoTipo(t))} />
                    <span className="text-muted-foreground text-[11px]">{t}</span>
                  </span>
                ))}
              </div>
            </>
          ) : (
            <ul className="divide-border divide-y">
              {[...eventosDoMes]
                .sort((a, b) => a.dia - b.dia)
                .map((e) => (
                  <li key={e.id} className="flex items-center gap-3 py-2.5">
                    <span className="text-muted-foreground w-14 shrink-0 text-[12px]">
                      {String(e.dia).padStart(2, "0")}/08
                    </span>
                    <span className={cn("size-2 shrink-0 rounded-full", corDoTipo(e.tipo))} />
                    <span className="text-foreground min-w-0 flex-1 truncate text-[13px]">
                      {e.titulo}
                    </span>
                    {e.hora && (
                      <span className="text-muted-foreground shrink-0 text-[12px]">{e.hora}</span>
                    )}
                    {e.agente && <Pill>{e.agente}</Pill>}
                    <Pill tom={tomDoTipoEvento[e.tipo]}>{e.tipo}</Pill>
                  </li>
                ))}
            </ul>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <CardTitulo acao={<Pill tom="success">{ativas.length}</Pill>}>Rotinas Ativas</CardTitulo>
            <div className="space-y-3">
              {ativas.map((r) => (
                <CardRotina key={r.id} rotina={r} />
              ))}
            </div>
          </Card>

          <Card>
            <CardTitulo acao={<Pill>{pausadas.length}</Pill>}>Pausadas</CardTitulo>
            <div className="space-y-3">
              {pausadas.map((r) => (
                <CardRotina key={r.id} rotina={r} />
              ))}
              {pausadas.length === 0 && (
                <p className="text-muted-foreground text-[13px]">Nenhuma rotina pausada.</p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function corDoTipo(tipo: Evento["tipo"]) {
  return tipo === "Compromisso"
    ? "bg-accent"
    : tipo === "Vencimento"
      ? "bg-warning"
      : tipo === "Marco"
        ? "bg-success"
        : "bg-muted-foreground";
}

function EventoChip({ evento }: { evento: Evento }) {
  return (
    <div
      title={evento.titulo}
      className={cn(
        "flex items-center gap-1 rounded px-1 py-0.5",
        evento.critico ? "bg-warning/15" : "bg-elevated",
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", corDoTipo(evento.tipo))} />
      <span className="text-foreground truncate text-[10px]">{evento.titulo}</span>
    </div>
  );
}

function CardRotina({ rotina: r }: { rotina: Rotina }) {
  return (
    <article className={cn("border-border rounded-lg border p-3.5", !r.ativa && "opacity-70")}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-foreground text-[13px] font-medium">{r.nome}</h3>
          <p className="text-muted-foreground mt-0.5 text-[12px]">{r.descricao}</p>
        </div>
        <Switch defaultChecked={r.ativa} aria-label={`Pausar ${r.nome}`} className="shrink-0" />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Pill tom={r.ativa ? "neutro" : "muted"}>{r.cadencia}</Pill>
        <span className="text-foreground text-[12px]">{r.hora}</span>
        <span className="text-muted-foreground text-[11px]">{r.timezone}</span>
      </div>

      <code className="text-muted-foreground bg-elevated mt-2 inline-block rounded px-1.5 py-0.5 font-mono text-[11px]">
        {r.cron}
      </code>

      <dl className="border-border mt-3 grid grid-cols-2 gap-2 border-t pt-2.5">
        <div>
          <dt className="label-xs">Agente</dt>
          <dd className="text-foreground text-[12px]">{r.agente}</dd>
        </div>
        <div>
          <dt className="label-xs">Entrega</dt>
          <dd className="text-foreground truncate text-[12px]">{r.entrega}</dd>
        </div>
        <div>
          <dt className="label-xs">Última</dt>
          <dd className="text-muted-foreground text-[12px]">{r.ultimaExecucao}</dd>
        </div>
        <div>
          <dt className="label-xs">Próxima</dt>
          <dd className="text-muted-foreground text-[12px]">{r.proximaExecucao}</dd>
        </div>
      </dl>
    </article>
  );
}
