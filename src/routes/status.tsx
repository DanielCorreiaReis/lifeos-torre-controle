import { createFileRoute } from "@tanstack/react-router";
import { Activity, CheckCircle2, TriangleAlert, X } from "lucide-react";

import { Card, CardTitulo, Kpi, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";
import {
  errosRecentes,
  metricasSistema,
  servicos,
  ultimasExecucoes,
} from "@/data/operacao";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Status do sistema · Torre de Controle" },
      {
        name: "description",
        content: "Saúde dos serviços do LifeOS, uptime, últimas execuções e erros recentes.",
      },
      { property: "og:title", content: "Status do sistema · Torre de Controle" },
      {
        property: "og:description",
        content: "Saúde dos serviços do LifeOS, uptime e erros recentes.",
      },
    ],
  }),
  component: StatusPage,
});

function Diagnostico({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="min-w-0">
      <dt className="label-xs">{termo}</dt>
      <dd className="text-foreground truncate font-mono text-[12px]" title={valor}>
        {valor}
      </dd>
    </div>
  );
}

function StatusPage() {
  const { modo, diagnostico } = useTorre();
  const degradados = servicos.filter((s) => s.status !== "Operacional").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <Activity className="size-4" />
          </div>
          <div>
            <h1 className="text-foreground text-[28px] leading-tight font-semibold">
              Status do sistema
            </h1>
            <p className="text-muted-foreground text-sm">
              A infraestrutura que sustenta o LifeOS.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pill tom={modo === "openclaw-readonly" ? "success" : "muted"}>
            {modo === "openclaw-readonly" ? "Conectado ao OpenClaw" : "Modo demo"}
          </Pill>
          <Pill tom={degradados === 0 ? "success" : "warning"}>
            {degradados === 0
              ? "Todos os serviços operacionais"
              : `${degradados} ${degradados === 1 ? "serviço degradado" : "serviços degradados"}`}
          </Pill>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Uptime" valor={metricasSistema.uptime} contexto="desde o último deploy" />
        <Kpi
          label="Disponibilidade (30d)"
          valor={metricasSistema.disponibilidade30d}
          contexto={`${metricasSistema.falhas30d} falhas no período`}
        />
        <Kpi
          label="Automações executadas"
          valor={metricasSistema.automacoesExecutadas}
          contexto="nos últimos 30 dias"
        />
        <Kpi
          label="Serviços"
          valor={`${servicos.length - degradados}/${servicos.length}`}
          contexto={degradados === 0 ? "todos saudáveis" : "com pendência"}
          tom={degradados === 0 ? "success" : "warning"}
        />
      </div>

      {/* Diagnostico real da leitura: e o que diz se a Torre esta vendo a vida
          do Daniel ou um exemplo. */}
      <Card>
        <CardTitulo
          acao={
            <Pill tom={modo === "openclaw-readonly" ? "success" : "muted"}>
              {modo === "openclaw-readonly" ? "openclaw-readonly" : "demo"}
            </Pill>
          }
        >
          Leitura do OpenClaw
        </CardTitulo>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Diagnostico termo="State dir" valor={diagnostico.stateDir || "não resolvido"} />
          <Diagnostico termo="Arquivo de config" valor={diagnostico.configPath || "não resolvido"} />
          <Diagnostico termo="Agentes mapeados" valor={String(diagnostico.agentesMapeados)} />
          <Diagnostico termo="Entradas ocultas" valor={String(diagnostico.entradasOcultas)} />
        </dl>
        <div className="border-border mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2">
          <div>
            <div className="label-xs">Seções com dado real</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {diagnostico.secoesReais.length > 0 ? (
                diagnostico.secoesReais.map((s) => (
                  <Pill key={s} tom="success">
                    {s}
                  </Pill>
                ))
              ) : (
                <span className="text-muted-foreground text-[12px]">nenhuma</span>
              )}
            </div>
          </div>
          <div>
            <div className="label-xs">Seções em demonstração</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {diagnostico.secoesEmDemo.length > 0 ? (
                diagnostico.secoesEmDemo.map((s) => <Pill key={s}>{s}</Pill>)
              ) : (
                <span className="text-muted-foreground text-[12px]">nenhuma</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitulo>Serviços</CardTitulo>
          <ul className="divide-border divide-y">
            {servicos.map((s) => {
              const ok = s.status === "Operacional";
              return (
                <li key={s.nome} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        ok ? "bg-success" : "bg-warning",
                      )}
                    />
                    <div className="min-w-0">
                      <div className="text-foreground truncate text-[13px]">{s.nome}</div>
                      <div className="text-muted-foreground truncate text-[11px]">{s.detalhe}</div>
                    </div>
                  </div>
                  <Pill tom={ok ? "success" : "warning"}>{s.status}</Pill>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card>
          <CardTitulo>Últimas execuções</CardTitulo>
          <ul className="divide-border divide-y">
            {ultimasExecucoes.map((e) => {
              const ok = e.resultado === "ok";
              return (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    {ok ? (
                      <CheckCircle2 className="text-success size-3.5 shrink-0" />
                    ) : (
                      <X className="text-danger size-3.5 shrink-0" />
                    )}
                    <span className="text-foreground min-w-0 flex-1 truncate text-[13px]">
                      {e.rotina}
                    </span>
                  </div>
                  <span className="text-muted-foreground shrink-0 text-[12px]">{e.quando}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className={cn(errosRecentes.length > 0 && "border-warning/40")}>
        <CardTitulo acao={<Pill>{errosRecentes.length}</Pill>}>Erros recentes</CardTitulo>
        {errosRecentes.length > 0 ? (
          <ul className="space-y-3">
            {errosRecentes.map((e) => (
              <li key={e.id} className="bg-elevated rounded-lg p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <TriangleAlert className="text-warning size-3.5 shrink-0" />
                  <span className="text-foreground text-[13px] font-medium">{e.servico}</span>
                  <span className="text-muted-foreground text-[11px]">{e.quando}</span>
                </div>
                <code className="text-muted-foreground mt-2 block font-mono text-[12px]">
                  {e.mensagem}
                </code>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground text-sm">Nenhum erro nos últimos 30 dias.</p>
        )}
      </Card>
    </div>
  );
}
