// Dados mockados da camada operacional do LifeOS — o que o Mission Control do curso
// exibia (rotinas, conteúdo, memórias, documentos, custos, integrações), traduzido
// para a Torre de Controle. Telas de consulta, não de decisão.

// ------------------------------------------------------------------- Agenda e cron

export type TipoEvento = "Compromisso" | "Vencimento" | "Marco" | "Rotina";

export const tomDoTipoEvento: Record<TipoEvento, "neutro" | "warning" | "success" | "muted"> = {
  Compromisso: "neutro",
  Vencimento: "warning",
  Marco: "success",
  Rotina: "muted",
};

export type Evento = {
  id: string;
  dia: number;
  titulo: string;
  tipo: TipoEvento;
  hora?: string;
  agente?: string;
  critico?: boolean;
};

/** Agosto de 2026 — o mês corrente do protótipo. */
export const eventosDoMes: Evento[] = [
  { id: "e1", dia: 3, titulo: "Vistoria da obra", tipo: "Compromisso", hora: "09:00" },
  { id: "e2", dia: 5, titulo: "Fechamento do cartão", tipo: "Vencimento", agente: "Bira" },
  { id: "e3", dia: 7, titulo: "Entrega do porcelanato", tipo: "Marco", critico: true },
  { id: "e4", dia: 10, titulo: "Aporte mensal em FIIs", tipo: "Vencimento", agente: "Bira" },
  { id: "e5", dia: 12, titulo: "Aula da pós-graduação", tipo: "Compromisso", hora: "19:30" },
  { id: "e6", dia: 14, titulo: "Revisão semanal do orçamento", tipo: "Rotina", agente: "Bira" },
  { id: "e7", dia: 18, titulo: "Parcela da marcenaria", tipo: "Vencimento", critico: true },
  { id: "e8", dia: 20, titulo: "Fim da fase de Instalações", tipo: "Marco" },
  { id: "e9", dia: 21, titulo: "Reunião com o arquiteto", tipo: "Compromisso", hora: "15:00" },
  { id: "e10", dia: 26, titulo: "Entrega do trabalho da pós", tipo: "Marco", critico: true },
  { id: "e11", dia: 28, titulo: "Fechamento mensal financeiro", tipo: "Rotina", agente: "Bira" },
  { id: "e12", dia: 31, titulo: "IPTU — 8ª parcela", tipo: "Vencimento" },
];

export const proximosItens = [
  {
    id: "p1",
    titulo: "Entrega do porcelanato",
    quando: "em 2 dias",
    detalhe: "Fornecedor ainda não confirmou a nova data",
    critico: true,
  },
  {
    id: "p2",
    titulo: "Aporte mensal em FIIs",
    quando: "em 5 dias",
    detalhe: "Aguarda sua aprovação",
    critico: true,
  },
  {
    id: "p3",
    titulo: "Parcela da marcenaria",
    quando: "em 13 dias",
    detalhe: "R$ 4.500 — débito automático",
    critico: false,
  },
  {
    id: "p4",
    titulo: "Entrega do trabalho da pós",
    quando: "em 21 dias",
    detalhe: "Nenhum progresso registrado ainda",
    critico: true,
  },
  {
    id: "p5",
    titulo: "IPTU — 8ª parcela",
    quando: "em 26 dias",
    detalhe: "R$ 312 — boleto emitido",
    critico: false,
  },
];

export type Rotina = {
  id: string;
  nome: string;
  descricao: string;
  cadencia: string;
  hora: string;
  cron: string;
  timezone: string;
  agente: string;
  entrega: string;
  ativa: boolean;
  ultimaExecucao: string;
  proximaExecucao: string;
};

export const rotinas: Rotina[] = [
  {
    id: "r1",
    nome: "Briefing matinal",
    descricao: "Jarvis consolida o que merece atenção antes das 8h.",
    cadencia: "diário",
    hora: "07:00",
    cron: "0 7 * * *",
    timezone: "America/Sao_Paulo",
    agente: "Jarvis",
    entrega: "Torre de Controle + WhatsApp",
    ativa: true,
    ultimaExecucao: "hoje às 07:00",
    proximaExecucao: "amanhã às 07:00",
  },
  {
    id: "r2",
    nome: "Checagem de saúde da VPS",
    descricao: "Zeca verifica serviços, disco e uptime do OpenClaw.",
    cadencia: "múltiplas rodadas",
    hora: "06:00, 14:00, 22:00",
    cron: "0 6,14,22 * * *",
    timezone: "America/Sao_Paulo",
    agente: "Zeca",
    entrega: "Feed de atividades",
    ativa: true,
    ultimaExecucao: "hoje às 14:00",
    proximaExecucao: "hoje às 22:00",
  },
  {
    id: "r3",
    nome: "Revisão semanal do orçamento",
    descricao: "Bira compara o gasto da semana com o teto de cada categoria.",
    cadencia: "semanal",
    hora: "sábado, 09:00",
    cron: "0 9 * * 6",
    timezone: "America/Sao_Paulo",
    agente: "Bira",
    entrega: "Financeiro · Dia a Dia",
    ativa: true,
    ultimaExecucao: "sábado às 09:00",
    proximaExecucao: "em 3 dias",
  },
  {
    id: "r4",
    nome: "Fechamento mensal financeiro",
    descricao: "Bira fecha o mês, atualiza o patrimônio e projeta as metas.",
    cadencia: "janela diária",
    hora: "dia 28, 20:00",
    cron: "0 20 28 * *",
    timezone: "America/Sao_Paulo",
    agente: "Bira",
    entrega: "Financeiro · Resumo",
    ativa: true,
    ultimaExecucao: "28/07 às 20:00",
    proximaExecucao: "em 28 dias",
  },
  {
    id: "r5",
    nome: "Varredura de oportunidades de FII",
    descricao: "Bira compara os FIIs da carteira com o preço-teto definido.",
    cadencia: "sob demanda",
    hora: "Manual",
    cron: "—",
    timezone: "America/Sao_Paulo",
    agente: "Bira",
    entrega: "Insights",
    ativa: false,
    ultimaExecucao: "12/07 às 11:20",
    proximaExecucao: "—",
  },
  {
    id: "r6",
    nome: "Backup das memórias",
    descricao: "Zeca exporta as memórias do OpenClaw para o storage externo.",
    cadencia: "diário",
    hora: "03:00",
    cron: "0 3 * * *",
    timezone: "America/Sao_Paulo",
    agente: "Zeca",
    entrega: "Storage externo",
    ativa: false,
    ultimaExecucao: "19/08 às 03:00",
    proximaExecucao: "—",
  },
];

// ------------------------------------------------------------------- Conteúdo

export const resumoConteudo = {
  textosFinais: 12,
  manifests: 5,
  relatoriosPremium: 3,
  ultimoArtefato: "hoje às 09:14",
};

export type ItemConteudo = {
  id: string;
  titulo: string;
  tipo: "texto" | "relatório" | "manifesto" | "análise";
  agente: string;
  atualizado: string;
  caminho: string;
};

export const estagiosConteudo: { label: string; itens: ItemConteudo[] }[] = [
  {
    label: "Ideia",
    itens: [
      {
        id: "c1",
        titulo: "Guia de rebalanceamento da carteira",
        tipo: "texto",
        agente: "Bira",
        atualizado: "há 2 dias",
        caminho: "artifacts/rebalanceamento-rascunho.md",
      },
      {
        id: "c2",
        titulo: "Checklist de mudança para o apartamento",
        tipo: "texto",
        agente: "Jarvis",
        atualizado: "há 4 dias",
        caminho: "artifacts/mudanca-checklist.md",
      },
    ],
  },
  {
    label: "Em produção",
    itens: [
      {
        id: "c3",
        titulo: "Análise de viabilidade da viagem",
        tipo: "análise",
        agente: "Bira",
        atualizado: "há 6 h",
        caminho: "artifacts/viagem-viabilidade.md",
      },
      {
        id: "c4",
        titulo: "Manifesto de arquitetura do LifeOS",
        tipo: "manifesto",
        agente: "Zeca",
        atualizado: "ontem",
        caminho: "artifacts/lifeos-arquitetura.md",
      },
    ],
  },
  {
    label: "Em revisão",
    itens: [
      {
        id: "c5",
        titulo: "Relatório mensal de julho",
        tipo: "relatório",
        agente: "Bira",
        atualizado: "há 3 dias",
        caminho: "artifacts/relatorio-2026-07.pdf",
      },
    ],
  },
  {
    label: "Publicado",
    itens: [
      {
        id: "c6",
        titulo: "Regras de aprovação dos agentes",
        tipo: "manifesto",
        agente: "Jarvis",
        atualizado: "há 1 semana",
        caminho: "artifacts/regras-aprovacao.md",
      },
      {
        id: "c7",
        titulo: "Relatório mensal de junho",
        tipo: "relatório",
        agente: "Bira",
        atualizado: "há 1 mês",
        caminho: "artifacts/relatorio-2026-06.pdf",
      },
    ],
  },
];

// ------------------------------------------------------------------- Memórias

export type Memoria = {
  id: string;
  titulo: string;
  excerto?: string;
  tags: string[];
  agente: string;
  atualizado: string;
  caminho: string;
  conteudo: string;
};

export const memorias: Memoria[] = [
  {
    id: "m1",
    titulo: "Daniel prefere decisões financeiras com 48h de antecedência",
    excerto: "Aportes e compras acima de R$ 1.000 devem ser propostos com pelo menos dois dias...",
    tags: ["financeiro", "preferência", "aprovação"],
    agente: "Bira",
    atualizado: "há 5 dias",
    caminho: "memories/financeiro/antecedencia.md",
    conteudo:
      "Aportes e compras acima de R$ 1.000 devem ser propostos com pelo menos dois dias de antecedência. Daniel recusou duas propostas de aporte feitas no mesmo dia do vencimento, alegando que não teve tempo de conferir o caixa. A partir daí, o Bira passou a preparar as propostas na segunda-feira da semana do vencimento.",
  },
  {
    id: "m2",
    titulo: "Teto de concentração por classe de ativo é 70%",
    excerto: "A carteira está em 94,2% de FIIs, acima do teto combinado...",
    tags: ["investimentos", "risco", "regra"],
    agente: "Bira",
    atualizado: "há 1 semana",
    caminho: "memories/financeiro/concentracao.md",
    conteudo:
      "Daniel definiu 70% como teto de concentração em uma única classe. A carteira está em 94,2% de FIIs, acima do teto. A diretriz é não vender para corrigir, e sim direcionar os próximos aportes para outras classes até o percentual cair naturalmente.",
  },
  {
    id: "m3",
    titulo: "A obra do apartamento não pode atrasar depois de outubro",
    excerto: "O contrato de aluguel atual termina em novembro de 2026...",
    tags: ["apartamento", "prazo", "restrição"],
    agente: "Jarvis",
    atualizado: "há 2 semanas",
    caminho: "memories/casa/prazo-obra.md",
    conteudo:
      "O contrato de aluguel atual termina em novembro de 2026. Qualquer atraso que empurre a entrega para depois de outubro gera custo duplo de moradia. Esse é o principal risco do projeto do apartamento e deve ser reavaliado a cada mudança de cronograma.",
  },
  {
    id: "m4",
    titulo: "Zeca não reinicia a VPS sem autorização",
    excerto: "Após uma indisponibilidade não planejada em maio...",
    tags: ["infraestrutura", "aprovação", "incidente"],
    agente: "Zeca",
    atualizado: "há 3 semanas",
    caminho: "memories/tech/vps-reinicio.md",
    conteudo:
      "Após uma indisponibilidade não planejada em maio, ficou definido que qualquer reinício ou atualização que derrube o OpenClaw exige autorização explícita do Daniel, mesmo quando a janela for curta.",
  },
  {
    id: "m5",
    titulo: "Preferência de comunicação: resumo antes do detalhe",
    tags: ["comunicação", "preferência"],
    agente: "Jarvis",
    atualizado: "há 1 mês",
    caminho: "memories/geral/comunicacao.md",
    conteudo:
      "Daniel prefere receber a conclusão primeiro e o raciocínio depois. Relatórios longos devem começar com três linhas de resumo e só então abrir o detalhe.",
  },
];

// ------------------------------------------------------------------- Documentos

export type Documento = {
  id: string;
  titulo: string;
  caminho: string;
  tipo: "PDF" | "Markdown" | "Planilha" | "Imagem";
  projeto: string;
  projetoId: string;
  tamanhoKb: number;
  agente: string;
  modificado: string;
};

export const documentos: Documento[] = [
  {
    id: "d1",
    titulo: "Contrato da marcenaria",
    caminho: "docs/apartamento/contrato-marcenaria.pdf",
    tipo: "PDF",
    projeto: "Apartamento",
    projetoId: "apartamento",
    tamanhoKb: 842,
    agente: "Jarvis",
    modificado: "12/08/2026",
  },
  {
    id: "d2",
    titulo: "Cronograma da obra",
    caminho: "docs/apartamento/cronograma.xlsx",
    tipo: "Planilha",
    projeto: "Apartamento",
    projetoId: "apartamento",
    tamanhoKb: 156,
    agente: "Jarvis",
    modificado: "26/08/2026",
  },
  {
    id: "d3",
    titulo: "Manifesto de arquitetura do LifeOS",
    caminho: "docs/lifeos/arquitetura.md",
    tipo: "Markdown",
    projeto: "Construção do LifeOS",
    projetoId: "lifeos",
    tamanhoKb: 38,
    agente: "Zeca",
    modificado: "29/08/2026",
  },
  {
    id: "d4",
    titulo: "Relatório financeiro de julho",
    caminho: "docs/financeiro/relatorio-2026-07.pdf",
    tipo: "PDF",
    projeto: "Reorganização financeira",
    projetoId: "financas",
    tamanhoKb: 1204,
    agente: "Bira",
    modificado: "01/08/2026",
  },
  {
    id: "d5",
    titulo: "Simulação de custo da viagem",
    caminho: "docs/viagem/simulacao-custos.xlsx",
    tipo: "Planilha",
    projeto: "Planejamento da viagem",
    projetoId: "viagem",
    tamanhoKb: 94,
    agente: "Bira",
    modificado: "24/08/2026",
  },
  {
    id: "d6",
    titulo: "Planta baixa revisada",
    caminho: "docs/apartamento/planta-v3.png",
    tipo: "Imagem",
    projeto: "Apartamento",
    projetoId: "apartamento",
    tamanhoKb: 3480,
    agente: "Jarvis",
    modificado: "18/07/2026",
  },
  {
    id: "d7",
    titulo: "Ementa da pós-graduação",
    caminho: "docs/estudos/ementa.pdf",
    tipo: "PDF",
    projeto: "Pós-graduação",
    projetoId: "pos",
    tamanhoKb: 512,
    agente: "Jarvis",
    modificado: "03/03/2026",
  },
  {
    id: "d8",
    titulo: "Regras de aprovação dos agentes",
    caminho: "docs/lifeos/regras-aprovacao.md",
    tipo: "Markdown",
    projeto: "Construção do LifeOS",
    projetoId: "lifeos",
    tamanhoKb: 22,
    agente: "Jarvis",
    modificado: "21/08/2026",
  },
];

// ------------------------------------------------------------------- Custos

export const resumoCustos = {
  custoMes: 42.18,
  custoMesAnterior: 36.4,
  totalTokens: 8_412_000,
  chamadas: 1_284,
  coberturaPrecificacao: 94,
  chamadasSemPreco: 77,
  origem: "sessões locais do OpenClaw + ledger + tabela de preços",
};

export const custoDiario = Array.from({ length: 30 }, (_, i) => ({
  dia: `${i + 1}`,
  custo: Number((0.6 + Math.sin(i / 3) * 0.35 + (i > 20 ? 0.5 : 0) + (i % 7 === 0 ? 0.4 : 0)).toFixed(2)),
}));

export const custoPorAgente = [
  { agente: "Jarvis", modelos: ["opus", "sonnet"], tokens: 4_120_000, chamadas: 612, custo: 22.4 },
  { agente: "Bira", modelos: ["sonnet"], tokens: 2_640_000, chamadas: 398, custo: 12.86 },
  { agente: "Zeca", modelos: ["sonnet", "haiku"], tokens: 1_652_000, chamadas: 274, custo: 6.92 },
];

export const custoPorModelo = [
  { modelo: "opus", entrada: 1_840_000, saida: 412_000, chamadas: 208, custo: 19.6, semPreco: false },
  { modelo: "sonnet", entrada: 4_210_000, saida: 986_000, chamadas: 842, custo: 21.14, semPreco: false },
  { modelo: "haiku", entrada: 812_000, saida: 152_000, chamadas: 157, custo: 1.44, semPreco: false },
  { modelo: "local/experimental", entrada: 0, saida: 0, chamadas: 77, custo: 0, semPreco: true },
];

export const alertaCusto = {
  agente: "Jarvis",
  texto: "O Jarvis consumiu 53% do custo do mês, contra 41% na média dos últimos 3 meses.",
  acao: "Revisar quantas consolidações diárias ele executa",
};

// ------------------------------------------------------------------- Integrações

export type StatusIntegracao = "Conectada" | "Somente leitura" | "Desconectada" | "Erro";

export const tomDoStatusIntegracao: Record<
  StatusIntegracao,
  "success" | "neutro" | "muted" | "danger"
> = {
  Conectada: "success",
  "Somente leitura": "neutro",
  Desconectada: "muted",
  Erro: "danger",
};

export type Integracao = {
  id: string;
  nome: string;
  detalhe: string;
  status: StatusIntegracao;
  evidencia: string;
  ultimaSincronizacao: string;
  agentes: string[];
};

export const diagnosticoIntegracao = {
  ok: true,
  agentesMapeados: 3,
  entradasOcultas: 1,
  configAtualizadaEm: "28/08/2026 às 21:12",
};

export const integracoes: Integracao[] = [
  {
    id: "openclaw",
    nome: "OpenClaw",
    detalhe: "Instância na VPS, leitura do openclaw.json",
    status: "Conectada",
    evidencia: "3 agentes mapeados, config lida há 6 min",
    ultimaSincronizacao: "há 6 min",
    agentes: ["Jarvis", "Zeca", "Bira"],
  },
  {
    id: "vps",
    nome: "VPS",
    detalhe: "Host Linux que executa o LifeOS",
    status: "Conectada",
    evidencia: "uptime 27 dias, disco em 41%",
    ultimaSincronizacao: "há 2 min",
    agentes: ["Zeca"],
  },
  {
    id: "calendar",
    nome: "Google Calendar",
    detalhe: "Compromissos e prazos pessoais",
    status: "Somente leitura",
    evidencia: "42 eventos lidos no mês corrente",
    ultimaSincronizacao: "há 18 min",
    agentes: ["Jarvis"],
  },
  {
    id: "gmail",
    nome: "Gmail",
    detalhe: "Triagem de e-mails relevantes",
    status: "Somente leitura",
    evidencia: "última varredura sem itens acionáveis",
    ultimaSincronizacao: "há 34 min",
    agentes: ["Jarvis"],
  },
  {
    id: "corretora",
    nome: "Corretora",
    detalhe: "Posição da carteira e proventos",
    status: "Somente leitura",
    evidencia: "7 ativos sincronizados",
    ultimaSincronizacao: "há 1 h",
    agentes: ["Bira"],
  },
  {
    id: "banco",
    nome: "Banco",
    detalhe: "Extrato e faturas",
    status: "Erro",
    evidencia: "credencial expirada em 27/08",
    ultimaSincronizacao: "há 3 dias",
    agentes: ["Bira"],
  },
  {
    id: "whatsapp",
    nome: "WhatsApp",
    detalhe: "Canal de entrega do briefing matinal",
    status: "Conectada",
    evidencia: "última mensagem entregue hoje às 07:00",
    ultimaSincronizacao: "há 8 h",
    agentes: ["Jarvis"],
  },
  {
    id: "notion",
    nome: "Notion",
    detalhe: "Base de documentos legada",
    status: "Desconectada",
    evidencia: "integração nunca autorizada",
    ultimaSincronizacao: "—",
    agentes: [],
  },
];

// ------------------------------------------------------------------- Status do sistema

export const servicos = [
  { nome: "OpenClaw (core)", status: "Operacional", detalhe: "uptime 27d 14h" },
  { nome: "Torre de Controle", status: "Operacional", detalhe: "build de hoje às 09:14" },
  { nome: "Agendador (cron)", status: "Operacional", detalhe: "4 rotinas ativas" },
  { nome: "Sincronização bancária", status: "Degradado", detalhe: "credencial expirada" },
  { nome: "Storage de memórias", status: "Operacional", detalhe: "142 MB em uso" },
];

export const ultimasExecucoes = [
  { id: "x1", rotina: "Checagem de saúde da VPS", quando: "hoje às 14:00", resultado: "ok" },
  { id: "x2", rotina: "Briefing matinal", quando: "hoje às 07:00", resultado: "ok" },
  { id: "x3", rotina: "Backup das memórias", quando: "19/08 às 03:00", resultado: "ok" },
  { id: "x4", rotina: "Sincronização bancária", quando: "27/08 às 06:00", resultado: "falha" },
];

export const errosRecentes = [
  {
    id: "err1",
    quando: "27/08 às 06:00",
    servico: "Sincronização bancária",
    mensagem: "401 — credencial expirada ao renovar o token de acesso",
  },
  {
    id: "err2",
    quando: "19/08 às 03:04",
    servico: "Backup das memórias",
    mensagem: "timeout ao enviar o pacote para o storage externo (repetido com sucesso)",
  },
];

export const metricasSistema = {
  uptime: "27d 14h",
  disponibilidade30d: "99,4%",
  automacoesExecutadas: 312,
  falhas30d: 2,
};
