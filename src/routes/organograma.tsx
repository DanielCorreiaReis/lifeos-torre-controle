import { createFileRoute } from "@tanstack/react-router";
import { Network } from "lucide-react";
import { useState } from "react";

import { AgenteDetalhePainel } from "@/components/agente-detalhe";
import { Card, Pill } from "@/components/painel";
import { SemAgentes } from "@/components/sem-agentes";
import { useTorre } from "@/components/torre-provider";
import { type AgenteDetalhe, agentesFuturos, tomDoStatusAgente } from "@/data/estrategico";

export const Route = createFileRoute("/organograma")({
  head: () => ({
    meta: [
      { title: "Organograma · Torre de Controle" },
      {
        name: "description",
        content:
          "Hierarquia do LifeOS: Daniel como autoridade final, Jarvis como orquestrador e os agentes especialistas.",
      },
      { property: "og:title", content: "Organograma · Torre de Controle" },
      {
        property: "og:description",
        content: "Hierarquia do LifeOS: Daniel, Jarvis e os agentes especialistas.",
      },
    ],
  }),
  component: OrganogramaPage,
});

const LARGURA = 960;
const ALTURA = 470;

/** Distribui n nós horizontalmente em torno do centro do diagrama. */
const centroX = (indice: number, total: number, espacamento: number) =>
  LARGURA / 2 + (indice - (total - 1) / 2) * espacamento;

function OrganogramaPage() {
  const { agentes } = useTorre();
  const [selecionado, setSelecionado] = useState<AgenteDetalhe | null>(null);

  const [jarvis, ...especialistas] = agentes;
  const posicoes = new Map(
    especialistas.map((a, i) => [a.id, centroX(i, especialistas.length, 280)]),
  );
  // A linha de colaboração só é desenhada quando há dois especialistas a ligar.
  const origem = especialistas[0] ? posicoes.get(especialistas[0].id) : undefined;
  const destino = especialistas[1] ? posicoes.get(especialistas[1].id) : undefined;

  if (!jarvis) return <SemAgentes />;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Network className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Organograma</h1>
          <p className="text-muted-foreground text-sm">
            Daniel decide, Jarvis coordena, os especialistas executam.
          </p>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${LARGURA} ${ALTURA}`}
            className="h-auto w-full min-w-[760px]"
            role="img"
            aria-label="Organograma dos agentes do LifeOS"
          >
            {/* Ligações */}
            <g stroke="var(--color-border-strong)" strokeWidth={1.5} fill="none">
              <path d="M480 66 L480 110" />
              <path d="M480 174 L480 206" />
              <path d={`M${origem ?? 340} 206 L${destino ?? 620} 206`} />
              {especialistas.map((a) => {
                const x = posicoes.get(a.id) ?? 480;
                return <path key={a.id} d={`M${x} 206 L${x} 238`} />;
              })}
            </g>

            {/* Colaboração ativa entre dois especialistas */}
            {origem !== undefined && destino !== undefined && (
              <g>
                <path
                  d={`M${origem} 302 Q480 356 ${destino} 302`}
                  stroke="var(--color-accent)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fill="none"
                  opacity={0.8}
                />
                <text
                  x={480}
                  y={348}
                  textAnchor="middle"
                  fontSize={11}
                  fill="var(--color-accent)"
                  fontWeight={500}
                >
                  colaboração ativa
                </text>
              </g>
            )}

            {/* Daniel — autoridade final */}
            <g>
              <rect
                x={390}
                y={16}
                width={180}
                height={50}
                rx={12}
                fill="var(--color-elevated)"
                stroke="var(--color-border-strong)"
              />
              <text
                x={480}
                y={38}
                textAnchor="middle"
                fontSize={14}
                fontWeight={600}
                fill="var(--color-foreground)"
              >
                Daniel
              </text>
              <text
                x={480}
                y={55}
                textAnchor="middle"
                fontSize={11}
                fill="var(--color-muted-foreground)"
              >
                Autoridade final
              </text>
            </g>

            {/* Jarvis — CEO */}
            <g className="cursor-pointer" onClick={() => setSelecionado(jarvis)}>
              <rect
                x={380}
                y={110}
                width={200}
                height={64}
                rx={12}
                fill="var(--color-card)"
                stroke="var(--color-accent)"
                strokeWidth={1.5}
              />
              <text
                x={480}
                y={136}
                textAnchor="middle"
                fontSize={15}
                fontWeight={600}
                fill="var(--color-foreground)"
              >
                {jarvis.nome}
              </text>
              <text
                x={480}
                y={154}
                textAnchor="middle"
                fontSize={11}
                fill="var(--color-muted-foreground)"
              >
                CEO · Orquestrador
              </text>
              <text
                x={480}
                y={168}
                textAnchor="middle"
                fontSize={10}
                fill="var(--color-accent)"
              >
                {jarvis.status}
              </text>
            </g>

            {/* Especialistas */}
            {especialistas.map((a) => {
              const x = posicoes.get(a.id) ?? 480;
              return (
                <g key={a.id} className="cursor-pointer" onClick={() => setSelecionado(a)}>
                  <rect
                    x={x - 90}
                    y={238}
                    width={180}
                    height={64}
                    rx={12}
                    fill="var(--color-card)"
                    stroke="var(--color-border-strong)"
                  />
                  <text
                    x={x}
                    y={264}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={600}
                    fill="var(--color-foreground)"
                  >
                    {a.nome}
                  </text>
                  <text
                    x={x}
                    y={281}
                    textAnchor="middle"
                    fontSize={11}
                    fill="var(--color-muted-foreground)"
                  >
                    {a.especialidade}
                  </text>
                  <text
                    x={x}
                    y={295}
                    textAnchor="middle"
                    fontSize={10}
                    fill="var(--color-muted-foreground)"
                  >
                    {a.status}
                  </text>
                </g>
              );
            })}

            {/* Agentes ainda não ativados */}
            <text
              x={480}
              y={390}
              textAnchor="middle"
              fontSize={10}
              fill="var(--color-muted-foreground)"
              letterSpacing="0.06em"
            >
              AGENTES AINDA NÃO ATIVADOS
            </text>
            {agentesFuturos.map((f, i) => {
              const x = centroX(i, agentesFuturos.length, 192);
              return (
                <g key={f.id} opacity={0.45}>
                  <rect
                    x={x - 75}
                    y={404}
                    width={150}
                    height={44}
                    rx={10}
                    fill="none"
                    stroke="var(--color-border-strong)"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={x}
                    y={425}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={500}
                    fill="var(--color-foreground)"
                  >
                    {f.dominio}
                  </text>
                  <text
                    x={x}
                    y={439}
                    textAnchor="middle"
                    fontSize={10}
                    fill="var(--color-muted-foreground)"
                  >
                    em breve
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-muted-foreground border-border mt-4 border-t pt-4 text-[12px]">
          Clique em um agente para abrir o detalhe. A linha tracejada indica uma colaboração em
          curso entre dois especialistas.
        </p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {agentes.map((a) => (
          <div key={a.id} className="card-surface flex items-center gap-3 p-4">
            <div className="bg-accent/15 text-accent flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold">
              {a.inicial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-foreground text-[13px] font-medium">{a.nome}</div>
              <div className="text-muted-foreground truncate text-[11px]">{a.especialidade}</div>
            </div>
            <Pill tom={tomDoStatusAgente[a.status]}>{a.status}</Pill>
          </div>
        ))}
      </div>

      <AgenteDetalhePainel
        agente={selecionado}
        onOpenChange={(aberto) => !aberto && setSelecionado(null)}
      />
    </div>
  );
}
