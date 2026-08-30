import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  FileText,
  FolderKanban,
  Kanban,
  LayoutGrid,
  List,
  CalendarRange,
} from "lucide-react";
import { useState } from "react";

import { Barra, Card, CardTitulo, Pill, type Tom } from "@/components/painel";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTorre } from "@/components/torre-provider";
import {
  aprovacoes,
  type FaseProjeto,
  mesesTimeline,
  type Projeto,
  type Saude,
} from "@/data/estrategico";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos · Torre de Controle" },
      {
        name: "description",
        content:
          "Portfólio de projetos do LifeOS em cards, lista, kanban e timeline, com saúde, evidência e próximo passo.",
      },
      { property: "og:title", content: "Projetos · Torre de Controle" },
      {
        property: "og:description",
        content: "Portfólio de projetos do LifeOS com saúde, evidência e próximo passo.",
      },
    ],
  }),
  component: ProjetosPage,
});

const tomDaSaude: Record<Saude, Tom> = {
  Saudável: "success",
  Atenção: "warning",
  Crítico: "danger",
};

const FASES: FaseProjeto[] = ["Planejamento", "Em andamento", "Revisão", "Concluído"];

type Visao = "Cards" | "Lista" | "Kanban" | "Timeline";
const VISOES: { id: Visao; icone: typeof LayoutGrid }[] = [
  { id: "Cards", icone: LayoutGrid },
  { id: "Lista", icone: List },
  { id: "Kanban", icone: Kanban },
  { id: "Timeline", icone: CalendarRange },
];

function ProjetosPage() {
  const { projetos: projetosEstrategicos } = useTorre();
  const [visao, setVisao] = useState<Visao>("Cards");
  const [aberto, setAberto] = useState<Projeto | null>(null);

  const concluidos = projetosEstrategicos.filter((p) => p.fase === "Concluído").length;
  const emAberto = projetosEstrategicos.length - concluidos;
  const atencao = projetosEstrategicos.filter((p) => p.saude !== "Saudável").length;
  const saudaveis = projetosEstrategicos.filter((p) => p.saude === "Saudável").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
            <FolderKanban className="size-4" />
          </div>
          <div>
            <h1 className="text-foreground text-[28px] leading-tight font-semibold">Projetos</h1>
            <p className="text-muted-foreground text-sm">
              Portfólio operacional — {projetosEstrategicos.length} frentes organizadas por
              objetivo.
            </p>
          </div>
        </div>

        <div className="border-border bg-card flex rounded-lg border p-0.5">
          {VISOES.map(({ id, icone: Icone }) => (
            <button
              key={id}
              onClick={() => setVisao(id)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] transition-colors",
                visao === id
                  ? "bg-elevated text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icone className="size-3.5" />
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="concluídos" valor={concluidos} />
        <Stat label="em aberto" valor={emAberto} />
        <Stat label="atenção" valor={atencao} tom="warning" />
        <Stat label="saudáveis" valor={saudaveis} tom="success" />
      </div>

      {visao === "Cards" && (
        <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {projetosEstrategicos.map((p) => (
            <button key={p.id} onClick={() => setAberto(p)} className="text-left">
              <CardProjeto projeto={p} />
            </button>
          ))}
        </div>
      )}

      {visao === "Lista" && (
        <Card className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead>
                <tr className="border-border border-b">
                  {["Projeto", "Objetivo", "Fase", "Saúde", "Progresso", "Responsável", "ETA"].map(
                    (h) => (
                      <th key={h} className="label-xs px-5 py-3 font-medium">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {projetosEstrategicos.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setAberto(p)}
                    className="hover:bg-elevated/60 cursor-pointer transition-colors"
                  >
                    <td className="text-foreground px-5 py-3 text-[13px] font-medium">{p.nome}</td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{p.objetivo}</td>
                    <td className="px-5 py-3">
                      <Pill>{p.fase}</Pill>
                    </td>
                    <td className="px-5 py-3">
                      <Pill tom={tomDaSaude[p.saude]}>{p.saude}</Pill>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Barra valor={p.progresso} tom={tomDaSaude[p.saude]} className="w-20" />
                        <span className="text-foreground text-[12px] font-medium">
                          {p.progresso}%
                        </span>
                      </div>
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{p.responsavel}</td>
                    <td className="text-muted-foreground px-5 py-3 text-[12px]">{p.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {visao === "Kanban" && (
        <div className="grid gap-4 lg:grid-cols-4">
          {FASES.map((fase) => {
            const daFase = projetosEstrategicos.filter((p) => p.fase === fase);
            return (
              <div key={fase} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-foreground text-[13px] font-semibold">{fase}</h3>
                  <span className="text-muted-foreground text-[11px]">{daFase.length}</span>
                </div>
                <div className="flex flex-col gap-3">
                  {daFase.map((p) => (
                    <button key={p.id} onClick={() => setAberto(p)} className="text-left">
                      <div className="card-surface hover:border-border-strong p-4 transition-colors">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-foreground text-[13px] font-medium">{p.nome}</span>
                          <span
                            className={cn(
                              "mt-1 size-2 shrink-0 rounded-full",
                              p.saude === "Saudável" && "bg-success",
                              p.saude === "Atenção" && "bg-warning",
                              p.saude === "Crítico" && "bg-danger",
                            )}
                          />
                        </div>
                        <p className="text-muted-foreground mt-1 text-[11px]">{p.objetivo}</p>
                        <Barra
                          valor={p.progresso}
                          tom={tomDaSaude[p.saude]}
                          className="mt-3 h-1.5"
                        />
                        <div className="text-muted-foreground mt-2 flex items-center justify-between text-[11px]">
                          <span>{p.progresso}%</span>
                          <span>{p.eta}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                  {daFase.length === 0 && (
                    <p className="text-muted-foreground border-border rounded-lg border border-dashed p-4 text-center text-[12px]">
                      Nenhum projeto nesta fase.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {visao === "Timeline" && (
        <Card>
          <CardTitulo acao={<Pill>2026</Pill>}>Linha do tempo dos projetos</CardTitulo>
          <div className="overflow-x-auto">
            <div className="min-w-[820px]">
              <div className="mb-2 grid grid-cols-[180px_1fr] gap-4">
                <span />
                <div className="grid grid-cols-12">
                  {mesesTimeline.map((m) => (
                    <span key={m} className="label-xs text-center">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {projetosEstrategicos.map((p) => (
                  <div key={p.id} className="grid grid-cols-[180px_1fr] items-center gap-4">
                    <button
                      onClick={() => setAberto(p)}
                      className="text-foreground truncate text-left text-[13px] font-medium"
                    >
                      {p.nome}
                    </button>
                    <div className="relative h-7">
                      <div className="absolute inset-0 grid grid-cols-12">
                        {mesesTimeline.map((m) => (
                          <span key={m} className="border-border border-l last:border-r" />
                        ))}
                      </div>
                      <div
                        className={cn(
                          "absolute top-1 flex h-5 items-center rounded-md px-2",
                          p.saude === "Saudável" && "bg-accent/25",
                          p.saude === "Atenção" && "bg-warning/25",
                          p.saude === "Crítico" && "bg-danger/25",
                        )}
                        style={{
                          left: `${(p.inicioMes / 12) * 100}%`,
                          width: `${(p.duracaoMeses / 12) * 100}%`,
                        }}
                      >
                        <span className="text-foreground truncate text-[10px] font-medium">
                          {p.progresso}%
                        </span>
                      </div>
                      {p.marcos.map((m) => (
                        <span
                          key={m.titulo}
                          title={`${m.titulo} · ${mesesTimeline[m.mes]}`}
                          className="bg-foreground absolute top-[9px] size-2 rotate-45 rounded-[2px]"
                          style={{ left: `calc(${((m.mes + 0.5) / 12) * 100}% - 4px)` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-muted-foreground border-border mt-4 border-t pt-4 text-[12px]">
            Os losangos marcam os marcos de cada projeto. Passe o mouse para ver o nome.
          </p>
        </Card>
      )}

      <ProjetoDetalhe projeto={aberto} onOpenChange={(v) => !v && setAberto(null)} />
    </div>
  );
}

function CardProjeto({ projeto: p }: { projeto: Projeto }) {
  return (
    <Card className="hover:border-border-strong h-full transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-foreground text-[15px] font-semibold">{p.nome}</h2>
          <span className="text-accent mt-0.5 inline-block text-[12px]">{p.objetivo}</span>
        </div>
        <Pill tom={tomDaSaude[p.saude]}>{p.saude}</Pill>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Pill>{p.fase}</Pill>
        <Pill>Prioridade {p.prioridade}</Pill>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-baseline justify-between">
          <span className="text-foreground text-[20px] leading-none font-semibold">
            {p.progresso}%
          </span>
          <span className="text-muted-foreground text-[12px]">{p.status}</span>
        </div>
        <Barra valor={p.progresso} tom={tomDaSaude[p.saude]} />
      </div>

      {p.bloqueio && (
        <div className="border-warning/40 bg-warning/10 text-warning mt-4 flex items-start gap-2 rounded-lg border px-3 py-2 text-[12px]">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
          <span>{p.bloqueio}</span>
        </div>
      )}

      <dl className="border-border mt-4 grid grid-cols-3 gap-3 border-t pt-3">
        <div>
          <dt className="label-xs">Owner</dt>
          <dd className="text-foreground truncate text-[12px]">{p.responsavel}</dd>
        </div>
        <div>
          <dt className="label-xs">ETA</dt>
          <dd className="text-foreground truncate text-[12px]">{p.eta}</dd>
        </div>
        <div>
          <dt className="label-xs">Atualização</dt>
          <dd className="text-foreground truncate text-[12px]">{p.atualizacao}</dd>
        </div>
      </dl>

      <dl className="mt-3 space-y-2">
        <div>
          <dt className="label-xs">Evidência</dt>
          <dd className="text-muted-foreground text-[12px]">{p.evidencia}</dd>
        </div>
        <div>
          <dt className="label-xs">Próximo passo</dt>
          <dd className="text-foreground text-[12px]">{p.proximoPasso}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex -space-x-1.5">
          {p.participantes.map((a) => (
            <span
              key={a}
              title={a}
              className="bg-elevated text-muted-foreground border-card flex size-6 items-center justify-center rounded-full border-2 text-[10px] font-semibold"
            >
              {a.slice(0, 1)}
            </span>
          ))}
        </div>
        <span className="text-muted-foreground text-[11px]">
          {p.participantes.length} {p.participantes.length === 1 ? "agente" : "agentes"}
        </span>
      </div>
    </Card>
  );
}

function ProjetoDetalhe({
  projeto,
  onOpenChange,
}: {
  projeto: Projeto | null;
  onOpenChange: (aberto: boolean) => void;
}) {
  const { tarefas, documentos } = useTorre();
  const doProjeto = projeto ? tarefas.filter((t) => t.projetoId === projeto.id) : [];
  const docs = projeto ? documentos.filter((d) => d.projetoId === projeto.id) : [];
  const decisoes = projeto ? aprovacoes.filter((a) => a.projetoId === projeto.id) : [];

  return (
    <Sheet open={projeto !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-0 sm:max-w-2xl"
        aria-describedby={undefined}
      >
        {projeto && (
          <>
            <SheetHeader className="border-border bg-elevated/60 space-y-0 border-b p-6 text-left">
              <SheetTitle className="text-foreground text-[20px] font-semibold">
                {projeto.nome}
              </SheetTitle>
              <p className="text-accent text-[13px]">{projeto.objetivo}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Pill tom={tomDaSaude[projeto.saude]}>{projeto.saude}</Pill>
                <Pill>{projeto.fase}</Pill>
                <span className="text-muted-foreground text-[12px]">
                  {projeto.progresso}% · ETA {projeto.eta}
                </span>
              </div>
              <Barra
                valor={projeto.progresso}
                tom={tomDaSaude[projeto.saude]}
                className="mt-3"
              />
            </SheetHeader>

            <div className="p-6">
              <Tabs defaultValue="visao">
                <TabsList className="mb-4">
                  <TabsTrigger value="visao">Visão geral</TabsTrigger>
                  <TabsTrigger value="tarefas">Tarefas ({doProjeto.length})</TabsTrigger>
                  <TabsTrigger value="documentos">Documentos ({docs.length})</TabsTrigger>
                  <TabsTrigger value="decisoes">Decisões ({decisoes.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="visao" className="space-y-4">
                  {projeto.bloqueio && (
                    <div className="border-warning/40 bg-warning/10 text-warning flex items-start gap-2 rounded-lg border px-4 py-3 text-[13px]">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                      <div>
                        <p className="font-medium">Bloqueio ativo</p>
                        <p className="mt-0.5">{projeto.bloqueio}</p>
                      </div>
                    </div>
                  )}
                  <Card>
                    <CardTitulo>Situação</CardTitulo>
                    <dl className="space-y-3">
                      <Definicao termo="Status" valor={projeto.status} />
                      <Definicao termo="Responsável" valor={projeto.responsavel} />
                      <Definicao termo="Participantes" valor={projeto.participantes.join(", ")} />
                      <Definicao termo="Prioridade" valor={projeto.prioridade} />
                      <Definicao termo="Atualização" valor={projeto.atualizacao} />
                      <Definicao termo="Evidência" valor={projeto.evidencia} />
                      <Definicao termo="Próximo passo" valor={projeto.proximoPasso} />
                    </dl>
                  </Card>
                  <Card>
                    <CardTitulo>Marcos</CardTitulo>
                    <ul className="space-y-2">
                      {projeto.marcos.map((m) => (
                        <li
                          key={m.titulo}
                          className="flex items-center justify-between gap-3 text-[13px]"
                        >
                          <span className="text-foreground">{m.titulo}</span>
                          <Pill>{mesesTimeline[m.mes]} 2026</Pill>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </TabsContent>

                <TabsContent value="tarefas" className="space-y-2">
                  {doProjeto.map((t) => (
                    <div key={t.id} className="card-surface p-4">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-foreground text-[13px] font-medium">{t.titulo}</span>
                        <Pill>{t.coluna}</Pill>
                      </div>
                      <p className="text-muted-foreground mt-1 text-[12px]">
                        {t.agente} · prioridade {t.prioridade}
                      </p>
                      {t.proximoPasso && (
                        <p className="text-foreground mt-2 text-[12px]">{t.proximoPasso}</p>
                      )}
                    </div>
                  ))}
                  {doProjeto.length === 0 && <Vazio texto="Nenhuma tarefa neste projeto." />}
                </TabsContent>

                <TabsContent value="documentos" className="space-y-2">
                  {docs.map((d) => (
                    <div key={d.id} className="card-surface flex items-center gap-3 p-4">
                      <FileText className="text-muted-foreground size-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-foreground truncate text-[13px] font-medium">
                          {d.titulo}
                        </p>
                        <p className="text-muted-foreground truncate font-mono text-[11px]">
                          {d.caminho}
                        </p>
                      </div>
                      <span className="text-muted-foreground shrink-0 text-[11px]">
                        {d.modificado}
                      </span>
                    </div>
                  ))}
                  {docs.length === 0 && <Vazio texto="Nenhum documento vinculado." />}
                </TabsContent>

                <TabsContent value="decisoes" className="space-y-2">
                  {decisoes.map((a) => (
                    <div key={a.id} className="card-surface p-4">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-foreground text-[13px] font-medium">{a.acao}</span>
                        <Pill tom={a.urgencia === "Urgente" ? "danger" : "muted"}>
                          {a.urgencia}
                        </Pill>
                      </div>
                      <p className="text-muted-foreground mt-1 text-[12px]">
                        {a.agente} · {a.ha}
                      </p>
                      <p className="text-foreground mt-2 text-[12px]">{a.recomendacao}</p>
                    </div>
                  ))}
                  {decisoes.length === 0 && (
                    <Vazio texto="Nenhuma decisão pendente neste projeto." />
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Definicao({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3">
      <dt className="label-xs">{termo}</dt>
      <dd className="text-foreground text-[13px]">{valor}</dd>
    </div>
  );
}

function Vazio({ texto }: { texto: string }) {
  return (
    <p className="text-muted-foreground border-border rounded-lg border border-dashed p-6 text-center text-[13px]">
      {texto}
    </p>
  );
}

function Stat({ label, valor, tom = "muted" }: { label: string; valor: number; tom?: Tom }) {
  return (
    <div className="card-surface p-5">
      <div
        className={cn(
          "text-[22px] leading-none font-semibold",
          tom === "success" && "text-success",
          tom === "warning" && "text-warning",
          tom === "danger" && "text-danger",
          tom === "muted" && "text-foreground",
        )}
      >
        {valor}
      </div>
      <div className="text-muted-foreground mt-1.5 text-[12px]">{label}</div>
    </div>
  );
}
