import { homedir } from "node:os";
import path from "node:path";

/**
 * Resolução dos caminhos do OpenClaw. Os nomes das variáveis de ambiente são os
 * mesmos do Mission Control do curso, de propósito: quem já instalou aquele
 * painel no VPS não precisa aprender uma convenção nova, e o Jarvis reconhece.
 */

export const stateDir = () =>
  process.env["OPENCLAW_STATE_DIR"]?.trim() || path.join(homedir(), ".openclaw");

export const configPath = () =>
  process.env["OPENCLAW_CONFIG_PATH"]?.trim() || path.join(stateDir(), "openclaw.json");

/** `demo` força dados de exemplo; `auto` tenta o OpenClaw e cai no demo se falhar. */
export const modoConfigurado = (): "auto" | "demo" =>
  process.env["TORRE_MODE"]?.trim().toLowerCase() === "demo" ? "demo" : "auto";

/** Agentes internos que não fazem sentido aparecer como membros da equipe. */
export const agentesOcultos = (): string[] =>
  (process.env["OPENCLAW_HIDE_AGENT_IDS"] ?? "skill-installer,lala")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

export const dentroDoState = (...partes: string[]) => path.join(stateDir(), ...partes);

export const workspace = (...partes: string[]) => dentroDoState("workspace", ...partes);

/** Caminho relativo ao state dir, que é como a UI mostra os arquivos. */
export const relativoAoOpenClaw = (absoluto: string) =>
  path.relative(stateDir(), absoluto).split(path.sep).join("/");

export const CAMINHOS = {
  agentes: () => dentroDoState("agents"),
  cron: () => dentroDoState("cron", "jobs.json"),
  tarefas: () => workspace("tasks", "index.json"),
  projetos: () => workspace("PROJETOS.md"),
  memorias: () => workspace("memory"),
  artefatos: () => workspace("artifacts"),
  uso: () => workspace("usage", "llm-usage.jsonl"),
  precos: () => workspace("config", "model-prices.json"),
  workspaceRaiz: () => workspace(),
};
