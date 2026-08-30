# Torre de Controle · LifeOS

Painel central de um sistema operacional pessoal baseado em agentes de IA. Lê um
OpenClaw local **em modo somente leitura** e mostra, numa tela só, o que a equipe
de agentes está fazendo e o que depende de uma decisão sua.

Inspirado no [Clawmasters Mission Control](https://github.com/futuristasai-git/clawmasters-mission-control),
com a navegação reorganizada por **domínio de vida** em vez de uma lista plana:
tudo que é operação do próprio sistema de agentes fica no grupo **Geral**, e cada
área da vida (hoje **Financeiro**) vira um grupo com abas horizontais próprias.

---

## Instalação rápida

Requisito: **Node.js 22 ou superior**. Nada mais.

```bash
git clone https://github.com/DanielCorreiaReis/lifeos-torre-controle.git
cd lifeos-torre-controle
bash scripts/install-linux-systemd.sh
```

O script instala as dependências, compila, cria o serviço do systemd e já mostra
o resultado da checagem de saúde. Depois disso a Torre fica em
`http://127.0.0.1:3021`.

Para só experimentar, sem instalar serviço:

```bash
bash scripts/install-local.sh
```

---

## Como saber se conectou

```bash
npm run check
```

Ela valida saúde, modo, agentes mapeados e formato do payload, e termina em
`ok:` ou lista o que está errado. O instalador já roda isso no final.

Para o dado cru:

```bash
curl -s localhost:3021/api/health
```

O campo `mode` responde tudo:

| `mode` | Significado |
|---|---|
| `openclaw-readonly` | Achou o OpenClaw e está lendo dados reais |
| `demo` | Não achou nada legível e subiu com dados de exemplo |

A resposta também traz `sectionsLive` e `sectionsDemo`, que dizem **por seção**
o que é real e o que é exemplo. A tela **Status do sistema** mostra o mesmo
diagnóstico de forma visual.

---

## Documentação

| Documento | Para quê |
|---|---|
| [`docs/INSTALL_PROMPT.md`](docs/INSTALL_PROMPT.md) | Prompt pronto para o seu agente instalar sozinho |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Como a leitura do OpenClaw funciona por dentro |

## Configuração

Tudo opcional. Sem nenhuma variável, a Torre procura `~/.openclaw` e cai em modo
demonstração se não encontrar. Copie `.env.example` para `.env` para ajustar.

| Variável | Padrão | Para quê |
|---|---|---|
| `HOST` | `127.0.0.1` | Endereço de escuta |
| `PORT` | `3021` | Porta (o `3020` costuma ser do Mission Control do curso) |
| `OPENCLAW_STATE_DIR` | `~/.openclaw` | Raiz do estado do OpenClaw |
| `OPENCLAW_CONFIG_PATH` | `$STATE_DIR/openclaw.json` | Só se a config estiver fora do padrão |
| `OPENCLAW_HIDE_AGENT_IDS` | `skill-installer,lala` | Agentes internos a esconder |
| `TORRE_MODE` | `auto` | `demo` força dados de exemplo |

---

## O que a Torre lê

Somente leitura. A Torre **nunca escreve** em `~/.openclaw`.

| Tela | Arquivo |
|---|---|
| Agentes, Organograma | `openclaw.json` → `agents.list[]` |
| Atividade dos agentes | `agents/{id}/sessions/*.jsonl` (só a data de modificação) |
| Quadro de Tarefas | `workspace/tasks/index.json` |
| Projetos | `workspace/PROJETOS.md` |
| Agenda e Cron | `cron/jobs.json` |
| Custos e Modelos | `workspace/usage/llm-usage.jsonl` + `workspace/config/model-prices.json` |
| Memórias | `workspace/memory/*.md` |
| Documentos | `workspace/**` |
| Conteúdo | `workspace/artifacts/**` |

Cada seção cai para dados de exemplo de forma **independente**: um arquivo
ausente ou corrompido apaga só aquele bloco, não o painel inteiro.

### O que ainda é demonstração

**Objetivos, Aprovações, Insights e todo o Financeiro** são conceitos do LifeOS
que o OpenClaw não modela — não existe arquivo de onde lê-los. Essas telas usam
os dados de exemplo de `src/data/`. Quando os agentes passarem a manter esses
dados (por exemplo em `workspace/lifeos/*.json`), basta escrever o parser
correspondente em `src/server/openclaw/`.

---

## Privacidade

Este repositório é público e **não contém nenhum dado pessoal**. Os arquivos em
`src/data/` são de demonstração: tickers fictícios, valores inventados. Tudo que
é real vive em `~/.openclaw`, na sua máquina, e é lido em tempo de execução.

A Torre **não tem autenticação**. Mantenha `HOST=127.0.0.1` e, para acessar de
fora, use um proxy reverso com autenticação na frente. Não exponha a porta
diretamente na internet: o painel mostra o estado inteiro da sua vida.

---

## Desenvolvimento

```bash
npm install
npm run dev
```

O modo de desenvolvimento também lê o OpenClaw. Para trabalhar sempre com dados
de exemplo, use `TORRE_MODE=demo npm run dev`.

Para testar a leitura real sem um OpenClaw de verdade, aponte a variável para uma
pasta de mentira:

```bash
OPENCLAW_STATE_DIR=/caminho/para/fixture npm run dev
```

Antes de commitar:

```bash
npm run typecheck
npm run build:node
npm run check:security
```

`check:security` procura segredos, caminhos de máquina pessoal, `.env`
versionado, ticker real da B3 nos dados de demonstração e vulnerabilidade
alta/crítica nas dependências.

### Stack

React 19 · TypeScript · TanStack Start (Router + SSR) · Tailwind 4 · shadcn/ui ·
Recharts · nitro.

O build padrão (`npm run build`) tem como alvo o Cloudflare Workers, que é o que
o [Lovable](https://lovable.dev) usa no preview. Para rodar num VPS é preciso
`NITRO_PRESET=node-server`, que é o que os scripts de instalação já fazem.

### Estrutura

```
src/
  server/openclaw/   leitura do ~/.openclaw (só roda no servidor)
  routes/api.*.ts    /api/torre e /api/health
  lib/torre.ts       contrato entre servidor e telas
  components/torre-provider.tsx   mescla dado real com demonstração
  data/              dados de demonstração (fallback)
  routes/            as telas
```

---

## Atualizar

```bash
git pull
bash scripts/install-linux-systemd.sh
```

## Serviço

```bash
systemctl --user status torre-de-controle
systemctl --user restart torre-de-controle
journalctl --user -u torre-de-controle -f
```
