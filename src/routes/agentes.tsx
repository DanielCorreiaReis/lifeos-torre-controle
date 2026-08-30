import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Lock, MessageSquare, Users } from "lucide-react";
import { useState } from "react";

import { AgenteDetalhePainel } from "@/components/agente-detalhe";
import { Card, Pill, SecaoTitulo } from "@/components/painel";
import { SemAgentes } from "@/components/sem-agentes";
import { useTorre } from "@/components/torre-provider";
import { type AgenteDetalhe, agentesFuturos, tomDoStatusAgente } from "@/data/estrategico";

export const Route = createFileRoute("/agentes")({
  head: () => ({
    meta: [
      { title: "Agentes · Torre de Controle" },
      {
        name: "description",
        content:
          "A equipe de agentes do LifeOS: Jarvis, Zeca e Bira, com status, atividade atual e limites de autonomia.",
      },
      { property: "og:title", content: "Agentes · Torre de Controle" },
      {
        property: "og:description",
        content: "A equipe de agentes do LifeOS, com status, atividade e limites de autonomia.",
      },
    ],
  }),
  component: AgentesPage,
});

function AgentesPage() {
  const { agentes } = useTorre();
  const [selecionado, setSelecionado] = useState<AgenteDetalhe | null>(null);

  // O orquestrador é o primeiro agente da lista do OpenClaw, como no painel do
  // curso — não um id fixo, para funcionar em qualquer instalação.
  const [jarvis, ...especialistas] = agentes;
  const aguardando = especialistas.filter((a) => a.status === "Precisa de decisão").length;

  if (!jarvis) return <SemAgentes />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <Users className="size-4" />
          </div>
          <div>
            <h1 className="text-foreground text-[28px] leading-tight font-semibold">Agentes</h1>
            <p className="text-muted-foreground text-sm">
              {agentes.length} agentes ativos
              {aguardando > 0 && ` · ${aguardando} aguardando sua decisão`}
            </p>
          </div>
        </div>
      </div>

      {/* Jarvis é o CEO: card de largura total, visualmente distinto dos especialistas. */}
      <Card className="border-border-strong bg-elevated/40">
        <div className="flex flex-wrap items-start gap-5">
          <div className="bg-accent/15 text-accent flex size-16 shrink-0 items-center justify-center rounded-full text-[24px] font-semibold">
            {jarvis.inicial}
          </div>
          <div className="min-w-[240px] flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-foreground text-[20px] font-semibold">{jarvis.nome}</h2>
              <Pill tom={tomDoStatusAgente[jarvis.status]}>{jarvis.status}</Pill>
            </div>
            <p className="text-muted-foreground text-sm">{jarvis.especialidade}</p>
            <p className="text-foreground mt-2 text-sm">{jarvis.missao}</p>
            <p className="text-muted-foreground mt-2 text-[13px]">
              Agora: {jarvis.atividade} · {jarvis.ha}
            </p>
            <button
              onClick={() => setSelecionado(jarvis)}
              className="border-border text-foreground hover:bg-elevated mt-4 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[12px] transition-colors"
            >
              <MessageSquare className="size-3.5" />
              Ver detalhe do agente
            </button>
          </div>
          <div className="grid shrink-0 grid-cols-3 gap-6">
            <MetricaJarvis label="Coordena" valor={especialistas.length} sufixo="agentes" />
            <MetricaJarvis
              label="Recomendações"
              valor={jarvis.recomendacoes.length}
              sufixo="abertas"
            />
            <MetricaJarvis label="Em andamento" valor={jarvis.emAndamento} sufixo="tarefas" />
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <SecaoTitulo>Especialistas</SecaoTitulo>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {especialistas.map((a) => (
            <button key={a.id} onClick={() => setSelecionado(a)} className="text-left">
              <Card className="hover:border-border-strong h-full transition-colors">
                <div className="flex items-start gap-3">
                  <div className="bg-accent/15 text-accent flex size-11 shrink-0 items-center justify-center rounded-full text-[16px] font-semibold">
                    {a.inicial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-foreground text-[15px] font-semibold">{a.nome}</div>
                    <div className="text-muted-foreground truncate text-[12px]">
                      {a.especialidade}
                    </div>
                  </div>
                  <Pill tom={tomDoStatusAgente[a.status]}>{a.status}</Pill>
                </div>

                <p className="text-foreground mt-4 text-[13px]">{a.atividade}</p>
                <p className="text-muted-foreground mt-1 text-[11px]">{a.ha}</p>

                <div className="border-border mt-4 flex items-center gap-4 border-t pt-3">
                  <span className="text-muted-foreground text-[12px]">
                    <span className="text-foreground font-medium">{a.emAndamento}</span> em andamento
                  </span>
                  <span className="text-muted-foreground text-[12px]">
                    <span className="text-foreground font-medium">{a.bloqueios}</span>{" "}
                    {a.bloqueios === 1 ? "bloqueio" : "bloqueios"}
                  </span>
                </div>

                {a.alerta && (
                  <div className="text-warning mt-3 flex items-center gap-1.5 text-[12px]">
                    <AlertTriangle className="size-3.5 shrink-0" />
                    {a.alerta}
                  </div>
                )}
              </Card>
            </button>
          ))}

          {/* O LifeOS cresce por domínio: os agentes não ativados ficam visíveis como silhueta. */}
          {agentesFuturos.map((f) => (
            <div key={f.id} className="card-surface p-6 opacity-45">
              <div className="flex items-start gap-3">
                <div className="bg-elevated text-muted-foreground flex size-11 shrink-0 items-center justify-center rounded-full text-[16px] font-semibold">
                  {f.inicial}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-foreground text-[15px] font-semibold">{f.dominio}</div>
                  <div className="text-muted-foreground text-[12px]">não ativado</div>
                </div>
                <Lock className="text-muted-foreground size-3.5" />
              </div>
              <button
                disabled
                className="border-border text-muted-foreground mt-6 w-full cursor-not-allowed rounded-md border border-dashed py-1.5 text-[12px]"
              >
                Ativar agente
              </button>
            </div>
          ))}
        </div>
      </div>

      <AgenteDetalhePainel
        agente={selecionado}
        onOpenChange={(aberto) => !aberto && setSelecionado(null)}
      />
    </div>
  );
}

function MetricaJarvis({
  label,
  valor,
  sufixo,
}: {
  label: string;
  valor: number;
  sufixo: string;
}) {
  return (
    <div>
      <div className="label-xs">{label}</div>
      <div className="text-foreground mt-1 text-[22px] leading-none font-semibold">{valor}</div>
      <div className="text-muted-foreground mt-1 text-[11px]">{sufixo}</div>
    </div>
  );
}
