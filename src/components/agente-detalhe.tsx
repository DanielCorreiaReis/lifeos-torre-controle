import { Activity, Check, Lock, Plug, ShieldAlert, X } from "lucide-react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { type AgenteDetalhe, tomDoStatusAgente } from "@/data/estrategico";

/**
 * Painel de detalhe do agente. Abre como Sheet lateral em vez de rota própria
 * para manter a árvore de rotas do TanStack estável.
 */
export function AgenteDetalhePainel({
  agente,
  onOpenChange,
}: {
  agente: AgenteDetalhe | null;
  onOpenChange: (aberto: boolean) => void;
}) {
  return (
    <Sheet open={agente !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-0 sm:max-w-2xl"
        aria-describedby={undefined}
      >
        {agente && (
          <div className="flex flex-col">
            <SheetHeader className="border-border bg-elevated/60 space-y-0 border-b p-6 text-left">
              <div className="flex items-start gap-4">
                <div className="bg-accent/15 text-accent flex size-14 shrink-0 items-center justify-center rounded-full text-[20px] font-semibold">
                  {agente.inicial}
                </div>
                <div className="min-w-0 flex-1">
                  <SheetTitle className="text-foreground text-[20px] font-semibold">
                    {agente.nome}
                  </SheetTitle>
                  <p className="text-muted-foreground text-sm">{agente.especialidade}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Pill tom={tomDoStatusAgente[agente.status]}>{agente.status}</Pill>
                    <span className="text-muted-foreground text-[12px]">{agente.atividade}</span>
                  </div>
                </div>
              </div>
            </SheetHeader>

            <div className="space-y-4 p-6">
              <Card>
                <CardTitulo>Missão e domínio</CardTitulo>
                <p className="text-foreground text-sm">{agente.missao}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="label-xs">O que faz</div>
                    <ul className="mt-2 space-y-1.5">
                      {agente.faz.map((f) => (
                        <li key={f} className="text-foreground flex gap-2 text-[13px]">
                          <Check className="text-success mt-0.5 size-3.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="label-xs">O que não faz</div>
                    <ul className="mt-2 space-y-1.5">
                      {agente.naoFaz.map((f) => (
                        <li key={f} className="text-muted-foreground flex gap-2 text-[13px]">
                          <X className="mt-0.5 size-3.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="card-surface p-4">
                  <div className="label-xs">Uptime</div>
                  <div className="text-foreground mt-1 text-[15px] font-semibold">
                    {agente.uptime}
                  </div>
                </div>
                <div className="card-surface p-4">
                  <div className="label-xs">Última execução</div>
                  <div className="text-foreground mt-1 text-[15px] font-semibold">
                    {agente.ultimaExecucao}
                  </div>
                </div>
                <div className="card-surface p-4">
                  <div className="label-xs">Próxima execução</div>
                  <div className="text-foreground mt-1 text-[15px] font-semibold">
                    {agente.proximaExecucao}
                  </div>
                </div>
              </div>

              <Card>
                <CardTitulo acao={<Pill>{agente.tarefas.length}</Pill>}>
                  Tarefas em andamento
                </CardTitulo>
                <ul className="divide-border divide-y">
                  {agente.tarefas.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="text-foreground min-w-0 flex-1 truncate text-[13px]">
                        {t.titulo}
                      </span>
                      <Pill>{t.status}</Pill>
                      <span className="text-muted-foreground w-24 shrink-0 text-right text-[12px]">
                        {t.prazo}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <CardTitulo>Projetos relacionados</CardTitulo>
                <div className="flex flex-wrap gap-2">
                  {agente.projetos.map((p) => (
                    <Pill key={p} tom="neutro">
                      {p}
                    </Pill>
                  ))}
                </div>
              </Card>

              <Card>
                <CardTitulo>Últimas atividades</CardTitulo>
                <ul className="space-y-3">
                  {agente.atividades.map((a) => (
                    <li key={a.id} className="flex gap-3">
                      <Activity className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-foreground text-[13px]">{a.texto}</p>
                        <p className="text-muted-foreground text-[11px]">{a.quando}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>

              {agente.recomendacoes.length > 0 && (
                <Card>
                  <CardTitulo>Recomendações abertas</CardTitulo>
                  <ul className="space-y-3">
                    {agente.recomendacoes.map((r) => (
                      <li key={r.id} className="bg-elevated rounded-lg p-3">
                        <p className="text-foreground text-[13px] font-medium">{r.titulo}</p>
                        <p className="text-muted-foreground mt-0.5 text-[12px]">{r.detalhe}</p>
                        <div className="mt-2.5 flex gap-2">
                          <button className="bg-primary text-primary-foreground rounded-md px-3 py-1.5 text-[12px] font-medium">
                            Aprovar
                          </button>
                          <button className="border-border text-foreground rounded-md border px-3 py-1.5 text-[12px]">
                            Revisar
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              <Card>
                <CardTitulo>Integrações disponíveis</CardTitulo>
                <div className="flex flex-wrap gap-2">
                  {agente.integracoes.map((i) => (
                    <span
                      key={i}
                      className="border-border text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]"
                    >
                      <Plug className="size-3" />
                      {i}
                    </span>
                  ))}
                </div>
              </Card>

              <Card>
                <CardTitulo>Colabora mais com</CardTitulo>
                <ul className="space-y-3">
                  {agente.colaboracoes.map((c) => (
                    <li key={c.agente} className="flex items-center gap-3">
                      <span className="text-foreground w-20 shrink-0 text-[13px]">{c.agente}</span>
                      <div className="bg-elevated h-1.5 flex-1 overflow-hidden rounded-full">
                        <div
                          className="bg-accent h-full rounded-full"
                          style={{ width: `${c.frequencia}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground w-10 shrink-0 text-right text-[12px]">
                        {c.frequencia}%
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Pilar de confiança do LifeOS: o limite de autonomia precisa ficar explícito. */}
              <Card className="border-border-strong">
                <CardTitulo
                  acao={
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 text-[11px]">
                      <ShieldAlert className="size-3.5" />
                      Limites de autonomia
                    </span>
                  }
                >
                  Regras de aprovação
                </CardTitulo>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="text-success text-[11px] font-medium tracking-wide uppercase">
                      Pode fazer sozinho
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {agente.podeSozinho.map((p) => (
                        <li key={p} className="text-foreground flex gap-2 text-[13px]">
                          <Check className="text-success mt-0.5 size-3.5 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-warning text-[11px] font-medium tracking-wide uppercase">
                      Exige sua autorização
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {agente.exigeAutorizacao.map((p) => (
                        <li key={p} className="text-foreground flex gap-2 text-[13px]">
                          <Lock className="text-warning mt-0.5 size-3.5 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
