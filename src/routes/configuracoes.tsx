import { createFileRoute } from "@tanstack/react-router";
import { Check, Lock, Monitor, Moon, Settings, Sun } from "lucide-react";

import { Card, CardTitulo, Pill } from "@/components/painel";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTheme } from "@/components/theme-provider";
import { especialistas, jarvis } from "@/data/estrategico";
import { integracoes } from "@/data/operacao";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({
    meta: [
      { title: "Configurações · Torre de Controle" },
      {
        name: "description",
        content:
          "Perfil, aparência, limites de autonomia dos agentes, aprovações, notificações e privacidade.",
      },
      { property: "og:title", content: "Configurações · Torre de Controle" },
      {
        property: "og:description",
        content: "Aparência, limites de autonomia dos agentes, notificações e privacidade.",
      },
    ],
  }),
  component: ConfiguracoesPage,
});

const TEMAS = [
  { valor: "light" as const, label: "Claro", icone: Sun },
  { valor: "dark" as const, label: "Escuro", icone: Moon },
  { valor: "system" as const, label: "Sistema", icone: Monitor },
];

/** Só decisão e urgência notificam por padrão — o resto fica na Torre. */
const NIVEIS_NOTIFICACAO = [
  { id: "informacao", label: "Informação", descricao: "Algo aconteceu, nada muda para você.", ativo: false },
  { id: "recomendacao", label: "Recomendação", descricao: "Um agente sugere algo.", ativo: false },
  { id: "atencao", label: "Atenção", descricao: "Algo saiu do esperado.", ativo: false },
  { id: "decisao", label: "Decisão", descricao: "Depende de você para seguir.", ativo: true },
  { id: "urgencia", label: "Urgência", descricao: "Precisa da sua resposta hoje.", ativo: true },
];

function ConfiguracoesPage() {
  const { theme, setTheme } = useTheme();
  const agentes = [jarvis, ...especialistas];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-elevated text-muted-foreground flex size-9 items-center justify-center rounded-lg">
          <Settings className="size-4" />
        </div>
        <div>
          <h1 className="text-foreground text-[28px] leading-tight font-semibold">Configurações</h1>
          <p className="text-muted-foreground text-sm">
            Como o LifeOS se comporta e até onde os agentes podem ir sozinhos.
          </p>
        </div>
      </div>

      <Tabs defaultValue="aparencia">
        <TabsList className="mb-5">
          <TabsTrigger value="perfil">Perfil</TabsTrigger>
          <TabsTrigger value="aparencia">Aparência</TabsTrigger>
          <TabsTrigger value="agentes">Agentes</TabsTrigger>
          <TabsTrigger value="aprovacoes">Aprovações</TabsTrigger>
          <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
          <TabsTrigger value="privacidade">Privacidade</TabsTrigger>
        </TabsList>

        <TabsContent value="perfil">
          <Card>
            <CardTitulo>Perfil</CardTitulo>
            <div className="flex items-center gap-4">
              <div className="bg-accent/15 text-accent flex size-14 items-center justify-center rounded-full text-[20px] font-semibold">
                D
              </div>
              <div>
                <p className="text-foreground text-[15px] font-semibold">Daniel</p>
                <p className="text-muted-foreground text-[13px]">
                  Autoridade final do LifeOS · fuso America/Sao_Paulo
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="aparencia">
          <Card>
            <CardTitulo>Tema</CardTitulo>
            <p className="text-muted-foreground mb-4 text-[13px]">
              O mesmo controle do botão na barra superior. "Sistema" acompanha a preferência do seu
              sistema operacional.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {TEMAS.map(({ valor, label, icone: Icone }) => {
                const ativo = theme === valor;
                return (
                  <button
                    key={valor}
                    onClick={() => setTheme(valor)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-4 text-left transition-colors",
                      ativo
                        ? "border-accent bg-accent/5"
                        : "border-border hover:border-border-strong",
                    )}
                  >
                    <Icone
                      className={cn("size-4", ativo ? "text-accent" : "text-muted-foreground")}
                    />
                    <span
                      className={cn(
                        "flex-1 text-[13px]",
                        ativo ? "text-foreground font-medium" : "text-muted-foreground",
                      )}
                    >
                      {label}
                    </span>
                    {ativo && <Check className="text-accent size-3.5" />}
                  </button>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="agentes">
          <div className="space-y-4">
            {agentes.map((a) => (
              <Card key={a.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-accent/15 text-accent flex size-9 items-center justify-center rounded-full text-[13px] font-semibold">
                      {a.inicial}
                    </span>
                    <div>
                      <p className="text-foreground text-[13px] font-medium">{a.nome}</p>
                      <p className="text-muted-foreground text-[12px]">{a.especialidade}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground text-[12px]">Ativo</span>
                    <Switch defaultChecked aria-label={`Desativar ${a.nome}`} />
                  </div>
                </div>
                <p className="text-muted-foreground mt-3 text-[13px]">{a.missao}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="aprovacoes">
          <Card className="p-0">
            <div className="p-6 pb-0">
              <CardTitulo>Matriz de autonomia</CardTitulo>
              <p className="text-muted-foreground mb-4 text-[13px]">
                O que cada agente resolve sozinho e o que precisa passar por você. Esta é a
                fronteira de confiança do LifeOS.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className="border-border border-b">
                    <th className="label-xs px-6 py-3 font-medium">Agente</th>
                    <th className="label-xs px-6 py-3 font-medium">Pode fazer sozinho</th>
                    <th className="label-xs px-6 py-3 font-medium">Exige sua autorização</th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  {agentes.map((a) => (
                    <tr key={a.id} className="align-top">
                      <td className="px-6 py-4">
                        <div className="text-foreground text-[13px] font-medium">{a.nome}</div>
                        <div className="text-muted-foreground text-[11px]">{a.especialidade}</div>
                      </td>
                      <td className="px-6 py-4">
                        <ul className="space-y-1.5">
                          {a.podeSozinho.map((p) => (
                            <li key={p} className="text-foreground flex gap-2 text-[12px]">
                              <Check className="text-success mt-0.5 size-3 shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-6 py-4">
                        <ul className="space-y-1.5">
                          {a.exigeAutorizacao.map((p) => (
                            <li key={p} className="text-foreground flex gap-2 text-[12px]">
                              <Lock className="text-warning mt-0.5 size-3 shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notificacoes">
          <Card>
            <CardTitulo>O que interrompe você</CardTitulo>
            <p className="text-muted-foreground mb-4 text-[13px]">
              Nem toda atividade de agente vira notificação. Por padrão, só decisão e urgência
              saem da Torre de Controle.
            </p>
            <ul className="divide-border divide-y">
              {NIVEIS_NOTIFICACAO.map((n) => (
                <li key={n.id} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-foreground text-[13px] font-medium">{n.label}</span>
                      {n.ativo && <Pill tom="neutro">notifica</Pill>}
                    </div>
                    <p className="text-muted-foreground mt-0.5 text-[12px]">{n.descricao}</p>
                  </div>
                  <Switch defaultChecked={n.ativo} aria-label={`Notificar em ${n.label}`} />
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>

        <TabsContent value="privacidade">
          <Card>
            <CardTitulo>Dados e acessos</CardTitulo>
            <p className="text-muted-foreground mb-4 text-[13px]">
              O LifeOS concentra informação sensível. Aqui fica visível o que cada integração
              alcança.
            </p>
            <ul className="divide-border divide-y">
              {integracoes.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <span className="text-foreground text-[13px]">{i.nome}</span>
                    <p className="text-muted-foreground truncate text-[12px]">{i.detalhe}</p>
                  </div>
                  <Pill
                    tom={
                      i.status === "Conectada"
                        ? "success"
                        : i.status === "Somente leitura"
                          ? "neutro"
                          : i.status === "Erro"
                            ? "danger"
                            : "muted"
                    }
                  >
                    {i.status}
                  </Pill>
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
