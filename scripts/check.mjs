// Valida uma instalação da Torre de Controle.
//
// Roda depois de instalar e responde a pergunta que o /api/health sozinho deixa
// no ar: "subiu, mas está mesmo lendo o meu OpenClaw?". Falha alto (exit 1) em
// vez de deixar você descobrir dias depois que o painel estava em demo.
//
//   npm run check
//   HOST=127.0.0.1 PORT=3021 npm run check

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// O .env é a fonte de verdade da instalação; variáveis já exportadas ganham dele.
function carregarEnv() {
  const arquivo = path.join(RAIZ, ".env");
  if (!fs.existsSync(arquivo)) return;
  for (const linha of fs.readFileSync(arquivo, "utf8").split("\n")) {
    const m = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(linha.trim());
    if (m?.[1] && process.env[m[1]] === undefined) {
      process.env[m[1]] = (m[2] ?? "").trim();
    }
  }
}
carregarEnv();

const HOST = process.env["HOST"] || "127.0.0.1";
const PORT = process.env["PORT"] || "3021";
const BASE = `http://${HOST}:${PORT}`;

const falhas = [];
const avisos = [];
const ok = (m) => console.log(`  ok    ${m}`);
const aviso = (m) => {
  avisos.push(m);
  console.log(`  aviso ${m}`);
};
const falha = (m) => {
  falhas.push(m);
  console.log(`  FALHA ${m}`);
};

async function buscar(rota) {
  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), 10_000);
  try {
    const resposta = await fetch(BASE + rota, { signal: controle.signal });
    if (!resposta.ok) return { erro: `HTTP ${resposta.status}` };
    return { dados: await resposta.json() };
  } catch (e) {
    return { erro: e instanceof Error ? e.message : String(e) };
  } finally {
    clearTimeout(limite);
  }
}

console.log(`\nTorre de Controle · checagem de instalação`);
console.log(`Alvo: ${BASE}\n`);

// ------------------------------------------------------------------ saúde
const saude = await buscar("/api/health");
if (saude.erro) {
  falha(`/api/health não respondeu (${saude.erro})`);
  console.log(`\nA Torre não está no ar. Verifique:`);
  console.log(`  systemctl --user status torre-de-controle`);
  console.log(`  journalctl --user -u torre-de-controle -n 50 --no-pager\n`);
  process.exit(1);
}
ok("/api/health respondeu");

const h = saude.dados;
if (h.status !== "healthy") falha(`status inesperado: ${h.status}`);

// ------------------------------------------------------------------ modo
if (h.mode === "openclaw-readonly") {
  ok(`modo openclaw-readonly — lendo ${h.stateDir}`);
} else if (h.mode === "demo") {
  aviso(`modo DEMO — a Torre não encontrou um OpenClaw legível`);
  console.log(`        procurou em: ${h.configPath || "(não resolvido)"}`);
  console.log(`        ajuste OPENCLAW_STATE_DIR no .env se o caminho estiver errado`);
} else {
  falha(`modo desconhecido: ${h.mode}`);
}

// ------------------------------------------------------------------ agentes
if (h.mode === "openclaw-readonly") {
  if (typeof h.agents === "number" && h.agents > 0) {
    ok(`${h.agents} agente(s) mapeado(s)${h.hiddenEntries ? `, ${h.hiddenEntries} oculto(s)` : ""}`);
  } else {
    falha("nenhum agente mapeado — confira agents.list no openclaw.json");
  }
}

// ------------------------------------------------------------------ seções
const vivas = Array.isArray(h.sectionsLive) ? h.sectionsLive : [];
const demo = Array.isArray(h.sectionsDemo) ? h.sectionsDemo : [];
const total = vivas.length + demo.length;

if (h.mode === "openclaw-readonly") {
  ok(`${vivas.length}/${total} seções com dado real`);
  if (vivas.length > 0) console.log(`        reais: ${vivas.join(", ")}`);
  if (demo.length > 0) {
    // Não é erro: o OpenClaw pode legitimamente não ter esses arquivos ainda.
    aviso(`em demonstração: ${demo.join(", ")}`);
  }
}

// ------------------------------------------------------------------ payload
const torre = await buscar("/api/torre");
if (torre.erro) {
  falha(`/api/torre não respondeu (${torre.erro})`);
} else {
  ok("/api/torre respondeu");
  const esperadas = [
    "modo",
    "geradoEm",
    "diagnostico",
    "agentes",
    "tarefas",
    "projetos",
    "rotinas",
    "memorias",
    "documentos",
    "conteudo",
    "custos",
  ];
  const faltando = esperadas.filter((c) => !(c in torre.dados));
  if (faltando.length > 0) falha(`payload sem as chaves: ${faltando.join(", ")}`);
  else ok("payload com o formato esperado");
}

// ------------------------------------------------------------------ interface
const pagina = await (async () => {
  try {
    const r = await fetch(BASE + "/");
    return r.ok;
  } catch {
    return false;
  }
})();
pagina ? ok("interface servindo em /") : falha("a página inicial não carregou");

// ------------------------------------------------------------------ veredito
console.log("");
if (falhas.length > 0) {
  console.log(`FALHOU — ${falhas.length} problema(s):`);
  for (const f of falhas) console.log(`  · ${f}`);
  console.log("");
  process.exit(1);
}

const resumo =
  h.mode === "openclaw-readonly"
    ? `${h.mode}, ${h.agents} agentes, ${vivas.length}/${total} seções reais`
    : `${h.mode} (nenhum OpenClaw conectado)`;
console.log(`ok: ${resumo}`);
if (avisos.length > 0) console.log(`     ${avisos.length} aviso(s) acima — não impedem o uso`);
console.log(`\nAbra: ${BASE}\n`);
