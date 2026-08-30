import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  BadgeCheck,
  Brain,
  CalendarClock,
  ChevronDown,
  Coins,
  FileStack,
  Files,
  FolderKanban,
  GraduationCap,
  HeartPulse,
  Home,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Plane,
  Plug,
  Radar,
  Settings,
  Target,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type Item = { titulo: string; url: string; icone: LucideIcon; contador?: string };

const geral: Item[] = [
  { titulo: "Painel Geral", url: "/", icone: LayoutDashboard },
  { titulo: "Agentes", url: "/agentes", icone: Users },
  { titulo: "Objetivos", url: "/objetivos", icone: Target },
  { titulo: "Projetos", url: "/projetos", icone: FolderKanban },
  { titulo: "Quadro de Tarefas", url: "/tarefas", icone: ListChecks },
  { titulo: "Aprovações", url: "/aprovacoes", icone: BadgeCheck, contador: "3" },
  { titulo: "Insights", url: "/insights", icone: Lightbulb },
  { titulo: "Agenda e Cron", url: "/agenda", icone: CalendarClock },
  { titulo: "Conteúdo", url: "/conteudo", icone: FileStack },
  { titulo: "Memórias", url: "/memorias", icone: Brain },
  { titulo: "Documentos", url: "/documentos", icone: Files },
  { titulo: "Organograma", url: "/organograma", icone: Network },
  { titulo: "Custos e Modelos", url: "/custos", icone: Coins },
];

const futuros: Item[] = [
  { titulo: "Saúde", url: "#", icone: HeartPulse },
  { titulo: "Carreira & Estudos", url: "#", icone: GraduationCap },
  { titulo: "Casa", url: "#", icone: Home },
  { titulo: "Viagens", url: "#", icone: Plane },
];

const sistema: Item[] = [
  { titulo: "Integrações", url: "/integracoes", icone: Plug },
  { titulo: "Configurações", url: "/configuracoes", icone: Settings },
  { titulo: "Status do sistema", url: "/status", icone: Activity },
];

function GroupLabel({
  texto,
  aberto,
  onToggle,
  colapsada,
  icone: Icone,
}: {
  texto: string;
  aberto?: boolean;
  onToggle?: () => void;
  colapsada: boolean;
  icone: LucideIcon;
}) {
  if (colapsada) {
    return (
      <div className="text-muted-foreground/70 my-2 flex items-center justify-center">
        <Icone className="size-3.5" />
      </div>
    );
  }
  if (!onToggle) {
    return <div className="label-xs px-3 pt-4 pb-2">{texto}</div>;
  }
  return (
    <button
      onClick={onToggle}
      className="label-xs hover:text-foreground flex w-full items-center justify-between px-3 pt-4 pb-2 transition-colors"
    >
      {texto}
      <ChevronDown className={cn("size-3.5 transition-transform", !aberto && "-rotate-90")} />
    </button>
  );
}

function NavRow({
  item,
  ativo,
  colapsada,
  desabilitado,
}: {
  item: Item;
  ativo?: boolean;
  colapsada: boolean;
  desabilitado?: boolean;
}) {
  const Icone = item.icone;
  const base = cn(
    "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
    colapsada && "justify-center px-0",
    desabilitado
      ? "text-muted-foreground cursor-not-allowed opacity-45"
      : ativo
        ? "bg-elevated text-foreground font-medium"
        : "text-muted-foreground hover:bg-elevated/60 hover:text-foreground",
  );

  const conteudo = (
    <>
      {ativo && !desabilitado && (
        <span className="bg-accent absolute top-1.5 bottom-1.5 left-0 w-[2px] rounded-full" />
      )}
      <Icone className={cn("size-4 shrink-0", ativo && !desabilitado && "text-foreground")} />
      {!colapsada && <span className="truncate">{item.titulo}</span>}
      {!colapsada && item.contador && (
        <span className="bg-elevated text-muted-foreground ml-auto rounded-full px-2 py-0.5 text-[11px] font-medium">
          {item.contador}
        </span>
      )}
      {!colapsada && desabilitado && (
        <span className="border-border text-muted-foreground ml-auto rounded-full border px-2 py-0.5 text-[10px]">
          em breve
        </span>
      )}
    </>
  );

  const node = desabilitado ? (
    <div className={base} aria-disabled>
      {conteudo}
    </div>
  ) : (
    <Link to={item.url as "/"} className={base}>
      {conteudo}
    </Link>
  );

  if (!colapsada) return node;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div>{node}</div>
      </TooltipTrigger>
      <TooltipContent side="right">
        {item.titulo}
        {item.contador ? ` · ${item.contador}` : ""}
        {desabilitado ? " · em breve" : ""}
      </TooltipContent>
    </Tooltip>
  );
}

export function AppSidebar() {
  const [colapsada, setColapsada] = useState(false);
  const [geralAberto, setGeralAberto] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setColapsada(localStorage.getItem("lifeos-sidebar") === "collapsed");
  }, []);

  const toggleColapso = () => {
    setColapsada((prev) => {
      localStorage.setItem("lifeos-sidebar", prev ? "expanded" : "collapsed");
      return !prev;
    });
  };

  const ativo = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  return (
    <aside
      className={cn(
        "bg-sidebar border-sidebar-border sticky top-0 flex h-screen shrink-0 flex-col border-r transition-[width] duration-200",
        colapsada ? "w-16" : "w-[260px]",
      )}
    >
      <div
        className={cn(
          "border-sidebar-border flex h-16 items-center gap-3 border-b px-4",
          colapsada && "justify-center px-0",
        )}
      >
        <div className="bg-elevated text-accent flex size-8 shrink-0 items-center justify-center rounded-lg">
          <Radar className="size-4" />
        </div>
        {!colapsada && (
          <div className="min-w-0">
            <div className="text-foreground truncate text-sm font-semibold">Torre de Controle</div>
            <div className="text-muted-foreground text-[11px]">LifeOS</div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        <GroupLabel
          texto="Geral"
          aberto={geralAberto}
          onToggle={() => setGeralAberto((v) => !v)}
          colapsada={colapsada}
          icone={LayoutDashboard}
        />
        {(geralAberto || colapsada) && (
          <div className="space-y-0.5">
            {geral.map((item) => (
              <NavRow
                key={item.url}
                item={item}
                ativo={ativo(item.url)}
                colapsada={colapsada}
              />
            ))}
          </div>
        )}

        <GroupLabel texto="Domínios" colapsada={colapsada} icone={Wallet} />
        <NavRow
          item={{ titulo: "Financeiro", url: "/financeiro", icone: Wallet }}
          ativo={ativo("/financeiro")}
          colapsada={colapsada}
        />
        <div className="mt-0.5 space-y-0.5">
          {futuros.map((item) => (
            <NavRow key={item.titulo} item={item} colapsada={colapsada} desabilitado />
          ))}
        </div>

        <div className="bg-sidebar-border mx-3 mt-4 h-px" />
        <GroupLabel texto="Sistema" colapsada={colapsada} icone={Settings} />
        <div className="space-y-0.5">
          {sistema.map((item) => (
            <NavRow key={item.url} item={item} ativo={ativo(item.url)} colapsada={colapsada} />
          ))}
        </div>
      </nav>

      <div className="border-sidebar-border border-t p-2">
        <button
          onClick={toggleColapso}
          className={cn(
            "text-muted-foreground hover:bg-elevated/60 hover:text-foreground flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
            colapsada && "justify-center px-0",
          )}
        >
          {colapsada ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <>
              <PanelLeftClose className="size-4" />
              <span>Recolher</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
