import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Plug, TriangleAlert } from "lucide-react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";
import { integracoes, tomDoStatusIntegracao } from "@/data/operacao";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/integracoes")({
  head: () => ({
    meta: [
      { title: "Integrações · Torre de Controle" },
      {
        name: "description",
        content:
          "Status das integrações do LifeOS: OpenClaw, VPS, calendário, e-mail, corretora e banco.",
      },
      { property: "og:title", content: "Integrações · Torre de Controle" },
      {
        property: "og:description",
        content: "Status das integrações que alimentam os agentes do LifeOS.",
      },
    ],
  }),
  component: IntegracoesPage,
});

function IntegracoesPage() {
  const { diagnostico, modo } = useTorre();
  const comErro = integracoes.filter((i) => i.status === "Erro").length;
  const tudoOk = diagnostico.configEncontrada && comErro === 0;

  // O diagnóstico do OpenClaw é real; os demais serviços da grade ainda são exemplo.
  const diagnosticoIntegracao = {
    agentesMapeados: diagnostico.agentesMapeados,
    entradasOcultas: diagnostico.entradasOcultas,
    configAtualizadaEm:
      diagnostico.configAtualizadaEm === null
        ? modo === "demo"
          ? "modo demo"
          : "—"
        : new Date(diagnostico.configAtualizadaEm).toLocaleString("pt-BR"),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Plug className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Integrações</h1>
          <p className="text-muted-foreground text-sm">
            De onde os agentes leem — e o que eles têm permissão de escrever.
          </p>
        </div>
      </div>

      <Card className={cn(!tudoOk && "border-warning/40")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {tudoOk ? (
              <CheckCircle2 className="text-success mt-0.5 size-5 shrink-0" />
            ) : (
              <TriangleAlert className="text-warning mt-0.5 size-5 shrink-0" />
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-foreground text-[15px] font-semibold">
                  Status da integração OpenClaw
                </h2>
                <Pill tom={tudoOk ? "success" : "warning"}>{tudoOk ? "validado" : "atenção"}</Pill>
              </div>
              <p className="text-muted-foreground mt-1 text-[13px]">
                {comErro > 0
                  ? `${comErro} ${comErro === 1 ? "integração precisa" : "integrações precisam"} da sua atenção.`
                  : "Todas as integrações responderam na última checagem."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="label-xs">agentes mapeados</div>
              <div className="text-foreground mt-1 text-[20px] leading-none font-semibold">
                {diagnosticoIntegracao.agentesMapeados}
              </div>
            </div>
            <div>
              <div className="label-xs">entradas ocultas</div>
              <div className="text-foreground mt-1 text-[20px] leading-none font-semibold">
                {diagnosticoIntegracao.entradasOcultas}
              </div>
            </div>
            <div>
              <div className="label-xs">config atualizada</div>
              <div className="text-foreground mt-1 text-[13px] font-medium">
                {diagnosticoIntegracao.configAtualizadaEm}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {integracoes.map((i) => (
          <Card
            key={i.id}
            className={cn(
              "flex h-full flex-col",
              i.status === "Erro" && "border-danger/35",
              i.status === "Desconectada" && "opacity-70",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="bg-elevated text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold">
                {i.nome.slice(0, 2).toUpperCase()}
              </div>
              <Pill tom={tomDoStatusIntegracao[i.status]}>{i.status}</Pill>
            </div>

            <h3 className="text-foreground mt-3 text-[15px] font-semibold">{i.nome}</h3>
            <p className="text-muted-foreground mt-0.5 text-[12px]">{i.detalhe}</p>

            <div className="mt-3 flex-1">
              <div className="label-xs">Evidência</div>
              <p className="text-foreground mt-0.5 text-[12px]">{i.evidencia}</p>
            </div>

            <div className="border-border mt-4 space-y-2 border-t pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground text-[11px]">Sincronizada</span>
                <span className="text-foreground text-[12px]">{i.ultimaSincronizacao}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {i.agentes.length > 0 ? (
                  i.agentes.map((a) => <Pill key={a}>{a}</Pill>)
                ) : (
                  <span className="text-muted-foreground text-[11px] italic">
                    Nenhum agente usa
                  </span>
                )}
              </div>
              <button className="border-border text-foreground hover:bg-elevated w-full rounded-md border py-1.5 text-[12px] transition-colors">
                Configurar
              </button>
            </div>
          </Card>
        ))}
      </div>

      {comErro > 0 && (
        <Card className="border-danger/35">
          <CardTitulo>Precisa da sua ação</CardTitulo>
          <ul className="space-y-2">
            {integracoes
              .filter((i) => i.status === "Erro")
              .map((i) => (
                <li key={i.id} className="text-foreground flex items-start gap-2 text-[13px]">
                  <TriangleAlert className="text-danger mt-0.5 size-3.5 shrink-0" />
                  <span>
                    <span className="font-medium">{i.nome}</span> — {i.evidencia}. O Bira não
                    consegue atualizar o extrato até você renovar o acesso.
                  </span>
                </li>
              ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
