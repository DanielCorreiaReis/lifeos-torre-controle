import { Bell, Moon, Search, Sparkles, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { useTheme } from "@/components/theme-provider";
import { useTorre } from "@/components/torre-provider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { buscaMock } from "@/data/lifeos";

const sugestoes = [
  "O que merece minha atenção hoje?",
  "Como está o projeto do apartamento?",
  "Quais decisões aguardam minha aprovação?",
];

export function Topbar() {
  const { resolvedTheme, toggle } = useTheme();
  const { agentes, modo } = useTorre();
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [jarvisAberto, setJarvisAberto] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setBuscaAberta((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="bg-background/85 border-border sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-6 backdrop-blur">
      <button
        onClick={() => setBuscaAberta(true)}
        className="border-border bg-card text-muted-foreground hover:border-border-strong relative flex h-9 w-full max-w-md items-center gap-2 rounded-lg border px-3 text-sm transition-colors"
      >
        <Search className="size-4" />
        <span className="truncate">Buscar projetos, agentes, objetivos...</span>
        <span className="bg-elevated text-muted-foreground ml-auto rounded-full px-2 py-0.5 text-[11px] font-medium">
          Ctrl K
        </span>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <div className="border-border bg-card text-muted-foreground hidden items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] lg:flex">
          <span className="bg-success pulse-dot size-1.5 rounded-full" />
          {modo === "openclaw-readonly" ? "Sistema saudável" : "Modo demo"} · {agentes.length}{" "}
          {agentes.length === 1 ? "agente ativo" : "agentes ativos"}
        </div>

        <Button variant="ghost" size="icon" className="relative" aria-label="Notificações">
          <Bell className="size-4" />
          <span className="bg-warning absolute top-2 right-2 size-1.5 rounded-full" />
        </Button>

        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Alternar tema">
          {resolvedTheme === "dark" ? (
            <Sun className="size-4 transition-transform duration-300" />
          ) : (
            <Moon className="size-4 transition-transform duration-300" />
          )}
        </Button>

        <Button variant="outline" size="sm" onClick={() => setJarvisAberto(true)}>
          <Sparkles className="size-4" />
          Perguntar ao Jarvis
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ring-offset-background focus-visible:ring-ring rounded-full focus-visible:ring-2 focus-visible:outline-none">
              <Avatar className="size-8">
                <AvatarFallback className="bg-elevated text-foreground text-[12px] font-medium">
                  DR
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Daniel Reis</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Preferências</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandDialog open={buscaAberta} onOpenChange={setBuscaAberta}>
        <CommandInput placeholder="Buscar projetos, agentes, objetivos..." />
        <CommandList>
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
          {buscaMock.map((g) => (
            <CommandGroup key={g.grupo} heading={g.grupo}>
              {g.itens.map((i) => (
                <CommandItem key={i}>{i}</CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

      <Sheet open={jarvisAberto} onOpenChange={setJarvisAberto}>
        <SheetContent side="right" className="w-[420px] sm:max-w-[420px]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-[15px]">
              <Sparkles className="text-accent size-4" />
              Perguntar ao Jarvis
            </SheetTitle>
            <SheetDescription>
              CEO e orquestrador do LifeOS. Ele consulta os outros agentes por você.
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <Input placeholder="Escreva sua pergunta..." />
            <div className="flex flex-wrap gap-2">
              {sugestoes.map((s) => (
                <button
                  key={s}
                  className="border-border text-muted-foreground hover:border-border-strong hover:text-foreground rounded-full border px-3 py-1.5 text-[12px] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
