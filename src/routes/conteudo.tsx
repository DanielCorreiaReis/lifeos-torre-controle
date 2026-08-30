import { createFileRoute } from "@tanstack/react-router";
import { FileStack } from "lucide-react";

import { Card, Pill } from "@/components/painel";
import { useTorre } from "@/components/torre-provider";

export const Route = createFileRoute("/conteudo")({
  head: () => ({
    meta: [
      { title: "Conteúdo · Torre de Controle" },
      {
        name: "description",
        content: "Esteira de produção dos textos, relatórios e manifestos gerados pelos agentes.",
      },
      { property: "og:title", content: "Conteúdo · Torre de Controle" },
      {
        property: "og:description",
        content: "Esteira de produção dos artefatos gerados pelos agentes do LifeOS.",
      },
    ],
  }),
  component: ConteudoPage,
});

function ConteudoPage() {
  const { conteudo } = useTorre();
  const { resumo: resumoConteudo, estagios: estagiosConteudo } = conteudo;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <FileStack className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Conteúdo</h1>
          <p className="text-muted-foreground text-sm">
            Esteira dos artefatos que os agentes produzem.
          </p>
        </div>
      </div>

      <Card>
        <div className="grid gap-6 sm:grid-cols-4">
          <Resumo label="textos finais" valor={resumoConteudo.textosFinais} />
          <Resumo label="manifests" valor={resumoConteudo.manifests} />
          <Resumo label="relatórios premium" valor={resumoConteudo.relatoriosPremium} />
          <div>
            <div className="label-xs">último artefato</div>
            <div className="text-foreground mt-1.5 text-[15px] font-semibold">
              {resumoConteudo.ultimoArtefato}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-4">
        {estagiosConteudo.map((estagio) => (
          <div key={estagio.label} className="flex flex-col gap-3">
            <div className="border-border bg-card flex items-center justify-between rounded-lg border px-3 py-2.5">
              <h2 className="text-foreground text-[13px] font-semibold">{estagio.label}</h2>
              <span className="text-muted-foreground text-[11px]">{estagio.itens.length}</span>
            </div>

            <div className="flex flex-col gap-3">
              {estagio.itens.map((i) => (
                <article key={i.id} className="card-surface p-4">
                  <h3 className="text-foreground text-[13px] font-medium">{i.titulo}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Pill>{i.tipo}</Pill>
                    <span className="text-muted-foreground text-[11px]">{i.agente}</span>
                  </div>
                  <p className="text-muted-foreground mt-2 text-[11px]">{i.atualizado}</p>
                  <code className="text-muted-foreground border-border mt-3 block truncate border-t pt-2.5 font-mono text-[11px]">
                    {i.caminho}
                  </code>
                </article>
              ))}

              {estagio.itens.length === 0 && (
                <p className="text-muted-foreground border-border rounded-lg border border-dashed p-4 text-center text-[12px]">
                  Nada neste estágio.
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Resumo({ label, valor }: { label: string; valor: number }) {
  return (
    <div>
      <div className="label-xs">{label}</div>
      <div className="text-foreground mt-1.5 text-[22px] leading-none font-semibold">{valor}</div>
    </div>
  );
}
