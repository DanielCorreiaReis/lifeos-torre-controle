import { Link, useRouterState } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type DomainTab = { label: string; to: string; icone: LucideIcon };

/**
 * Barra de abas horizontal reutilizável para as áreas de domínio de vida
 * (Financeiro hoje; Saúde, Carreira, Casa e Viagens no futuro).
 */
export function DomainTabs({ tabs }: { tabs: DomainTab[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="bg-background/90 border-border sticky top-16 z-20 -mx-7 border-b px-7 backdrop-blur">
      <nav className="flex items-center gap-1 overflow-x-auto">
        {tabs.map((t) => {
          const ativo = pathname.startsWith(t.to);
          const Icone = t.icone;
          return (
            <Link
              key={t.to}
              to={t.to as "/"}
              className={cn(
                "-mb-px flex items-center gap-2 border-b-2 px-3 py-3 text-sm whitespace-nowrap transition-colors",
                ativo
                  ? "border-accent text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground border-transparent",
              )}
            >
              <Icone className="size-4" />
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
