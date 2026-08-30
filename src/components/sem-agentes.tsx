import { Card } from "@/components/painel";

/**
 * Estado para quando o `openclaw.json` existe mas não lista nenhum agente
 * visível — acontece quando todos caem no filtro de OPENCLAW_HIDE_AGENT_IDS.
 */
export function SemAgentes() {
  return (
    <Card>
      <h1 className="text-foreground text-[15px] font-semibold">Nenhum agente encontrado</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        A Torre leu o OpenClaw mas não encontrou agentes visíveis. Verifique{" "}
        <code className="text-foreground font-mono text-[12px]">agents.list</code> no seu{" "}
        <code className="text-foreground font-mono text-[12px]">openclaw.json</code>, e confira se
        a variável{" "}
        <code className="text-foreground font-mono text-[12px]">OPENCLAW_HIDE_AGENT_IDS</code> não
        está ocultando todos eles.
      </p>
    </Card>
  );
}
