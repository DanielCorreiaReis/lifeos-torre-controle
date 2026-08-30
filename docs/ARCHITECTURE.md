# Arquitetura

Como a Torre de Controle lê o OpenClaw e transforma isso nas telas. Escrito para
quem — pessoa ou agente — vai mexer nisto daqui a seis meses.

## O fluxo, de ponta a ponta

```
~/.openclaw  (disco, somente leitura)
      │
      ▼
src/server/openclaw/*.ts        parsers, um por domínio
      │
      ▼
montarPayload()                 decide o modo, junta as seções
      │
      ├──────────────► GET /api/torre e /api/health   (inspeção externa)
      │
      ▼
obterPayloadTorre()             server function isomórfica
      │
      ▼
loader do __root                uma leitura por navegação
      │
      ▼
<TorreProvider>                 mescla real com demonstração
      │
      ▼
useTorre() nas telas
```

## As três decisões que explicam o resto

### 1. O servidor converte para os tipos que a UI já usava

A Torre nasceu como protótipo visual, com tipos como `AgenteDetalhe`, `Tarefa`,
`Projeto` e `Rotina` definidos em `src/data/`. Quando ela ganhou leitura real, o
caminho barato teria sido criar tipos novos do OpenClaw e adaptar as telas.

Foi feito o contrário: **os parsers produzem os tipos que já existiam**. Por isso
`src/server/openclaw/agentes.ts` importa de `@/data/estrategico` — as telas
praticamente não mudaram, só trocaram a origem do dado.

O custo disso é que o OpenClaw não preenche todos os campos. Onde não há
equivalente, o parser escreve `"Não declarado no openclaw.json"` em vez de
inventar. Isso é deliberado: a Torre mostra limites de autonomia dos agentes, e
fabricar informação sobre autonomia seria pior do que admitir a lacuna.

### 2. Cada seção cai para demonstração sozinha

`TorrePayload` (em `src/lib/torre.ts`) tem uma seção por domínio, e **cada uma é
anulável**:

```ts
agentes: AgenteDetalhe[] | null;
tarefas: Tarefa[] | null;
// ...
```

`null` significa "o OpenClaw não forneceu isto". O `TorreProvider` substitui pelo
dado de demonstração e `ehDemo("tarefas")` deixa a tela avisar o usuário.

Um `PROJETOS.md` corrompido apaga só a tela de Projetos. No painel do curso, uma
falha derruba tudo para demo. A função `seguro()` em `payload.ts` é o que garante
isso: cada parser roda dentro de um try/catch próprio.

### 3. Nada em `src/server/` pode entrar no bundle do navegador

`src/server/openclaw/` usa `node:fs`. Se isso vazar para o cliente, o build
quebra. Duas barreiras:

- as rotas `src/routes/api.*.ts` só chamam esse código dentro de
  `server.handlers`, que o TanStack Start remove do bundle do cliente;
- `src/lib/torre-server-fn.ts` usa **import dinâmico** (`await import(...)`)
  dentro do handler, mantendo o módulo fora do grafo estático.

Ao adicionar um parser novo, mantenha ele em `src/server/` e nunca o importe de
um componente.

## Os parsers

| Arquivo | Lê de | Observação |
|---|---|---|
| `caminhos.ts` | — | resolve env vars e caminhos; usa os mesmos nomes do painel do curso |
| `fs.ts` | — | leitura tolerante: nada lança, tudo tem teto de tamanho |
| `texto.ts` | — | slug, remoção de acento, excerto e tags de markdown |
| `agentes.ts` | `openclaw.json`, `agents/{id}/sessions/*.jsonl` | **decide o modo da Torre** |
| `tarefas.ts` | `workspace/tasks/index.json` | mapeia status livre para as 5 colunas do quadro |
| `projetos.ts` | `workspace/PROJETOS.md` | parser de markdown, não de JSON |
| `cron.ts` | `cron/jobs.json` | traduz a expressão cron para linguagem natural |
| `custos.ts` | `workspace/usage/llm-usage.jsonl`, `config/model-prices.json` | lê o ledger **de trás para frente** |
| `biblioteca.ts` | `workspace/memory/`, `workspace/`, `workspace/artifacts/` | memórias, documentos e conteúdo |
| `payload.ts` | — | orquestra tudo e monta o diagnóstico |

Detalhes que não são óbvios ao ler o código:

**O modo depende só dos agentes.** Se `openclaw.json` não for legível ou
`agents.list` estiver vazio, a Torre inteira vira demo — nem tenta o resto. Um
painel sem equipe não representa nada.

**O status do agente é inferido, não lido.** O OpenClaw não declara status. A
Torre deriva da data de modificação da última sessão: menos de 1h é
`Trabalhando`, menos de 24h é `Monitorando`, menos de 7 dias é `Aguardando`,
acima disso é `Ocioso`.

**O ledger de custo é lido do fim.** `lerJsonlFinal()` lê os últimos 8 MB e
descarta a primeira linha, que veio cortada. Sem isso o custo de leitura cresceria
junto com o histórico.

**Chamada sem preço não vira zero.** Quando não há custo reportado nem preço na
tabela local, a chamada entra em `chamadasSemPreco` e a cobertura cai. Mostrar
"67% de cobertura" é honesto; somar zero e exibir um total redondo não seria.

**A esteira de conteúdo é inferida pela idade do arquivo.** O OpenClaw não
carimba estágio nos artefatos; a recência é o único sinal disponível.

## O que ainda não é real

Objetivos, Aprovações, Insights e todo o Financeiro usam `src/data/`. Não é
preguiça: **o OpenClaw não modela esses conceitos** e não há arquivo de onde
lê-los.

Para ligá-los, o caminho previsto é os agentes passarem a manter arquivos em
`~/.openclaw/workspace/lifeos/` (por exemplo `financeiro.json`, `objetivos.json`)
e a Torre ganhar um parser para cada. O contrato em `src/lib/torre.ts` já tem a
constante `SEM_EQUIVALENTE_NO_OPENCLAW` marcando essas quatro áreas.

## Dados versionados

Tudo em `src/data/` é **demonstração**: tickers fictícios, valores inventados.
O repositório é público e nenhum dado real deve entrar ali — `npm run
check:security` falha se um ticker real da B3 aparecer.

## Dois alvos de build

| Comando | Preset do nitro | Para quê |
|---|---|---|
| `npm run build` | Cloudflare Workers | é o que o Lovable usa no preview |
| `npm run build:node` | `node-server` | auto-hospedagem no VPS |

O alvo padrão vem de `@lovable.dev/vite-tanstack-config`. Cloudflare Workers não
tem acesso a disco, então o build padrão **nunca** consegue ler o OpenClaw — ele
sempre cai em modo demo, que é exatamente o comportamento desejado no preview.

`scripts/build-node.mjs` existe porque `NITRO_PRESET=... vite build` no
`package.json` não funciona no Windows.

## Verificar mudanças

```bash
npx tsc --noEmit          # o tsconfig é rigoroso: noUncheckedIndexedAccess, exactOptionalPropertyTypes
npm run build:node
npm run check             # com a Torre no ar
npm run check:security
```

Para testar a leitura real sem um OpenClaw de verdade, monte uma pasta de mentira
com `openclaw.json`, `workspace/tasks/index.json`, `workspace/PROJETOS.md` e
`cron/jobs.json`, e aponte `OPENCLAW_STATE_DIR` para ela.
