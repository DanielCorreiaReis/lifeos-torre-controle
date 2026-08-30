// Dados mockados do nível estratégico do LifeOS:
// Objetivo -> Projeto -> Tarefas -> Agentes -> Atividades -> Recomendações -> Aprovação

export type StatusAgente =
  | "Trabalhando"
  | "Aguardando"
  | "Precisa de decisão"
  | "Monitorando"
  | "Ocioso"
  | "Com problema";

export type Tom = "neutro" | "success" | "warning" | "danger" | "muted";

export const tomDoStatusAgente: Record<StatusAgente, Tom> = {
  Trabalhando: "neutro",
  Aguardando: "muted",
  "Precisa de decisão": "danger",
  Monitorando: "success",
  Ocioso: "muted",
  "Com problema": "warning",
};

export type AgenteDetalhe = {
  id: string;
  nome: string;
  inicial: string;
  especialidade: string;
  status: StatusAgente;
  atividade: string;
  ha: string;
  emAndamento: number;
  bloqueios: number;
  alerta?: string;
  missao: string;
  faz: string[];
  naoFaz: string[];
  uptime: string;
  ultimaExecucao: string;
  proximaExecucao: string;
  integracoes: string[];
  colaboracoes: { agente: string; frequencia: number }[];
  podeSozinho: string[];
  exigeAutorizacao: string[];
  tarefas: { id: string; titulo: string; status: string; prazo: string }[];
  projetos: string[];
  atividades: { id: string; texto: string; quando: string }[];
  recomendacoes: { id: string; titulo: string; detalhe: string }[];
};

export const jarvis: AgenteDetalhe = {
  id: "jarvis",
  nome: "Jarvis",
  inicial: "J",
  especialidade: "CEO e orquestrador do LifeOS",
  status: "Trabalhando",
  atividade: "Consolidando o plano da viagem com o Bira",
  ha: "há 6 min",
  emAndamento: 4,
  bloqueios: 0,
  missao: "Traduzir os objetivos do Daniel em execução coordenada entre os agentes.",
  faz: [
    "Distribui e prioriza o trabalho entre os agentes especialistas",
    "Consolida recomendações antes de levá-las ao Daniel",
    "Monitora a saúde dos objetivos e projetos",
  ],
  naoFaz: [
    "Não executa operações financeiras diretamente",
    "Não altera infraestrutura sem o Zeca",
    "Não aprova nada em nome do Daniel",
  ],
  uptime: "99,8% nos últimos 30 dias",
  ultimaExecucao: "hoje, 16:42",
  proximaExecucao: "hoje, 18:00 · resumo do dia",
  integracoes: ["Calendário", "Notion", "E-mail", "WhatsApp", "Telegram"],
  colaboracoes: [
    { agente: "Bira", frequencia: 82 },
    { agente: "Zeca", frequencia: 61 },
  ],
  podeSozinho: [
    "Consultar outros agentes e pedir análises",
    "Reorganizar prioridades internas de tarefas",
    "Gerar relatórios e resumos diários",
  ],
  exigeAutorizacao: [
    "Qualquer comunicação externa em nome do Daniel",
    "Mudança de prioridade de um objetivo",
    "Encerrar ou pausar um projeto",
  ],
  tarefas: [
    { id: "jt1", titulo: "Consolidar estimativa da viagem", status: "Em execução", prazo: "2 set" },
    { id: "jt2", titulo: "Resumo semanal dos objetivos", status: "Revisão", prazo: "3 set" },
  ],
  projetos: ["Construção do LifeOS", "Planejamento da viagem", "Apartamento"],
  atividades: [
    { id: "ja1", texto: "Pediu ao Bira a projeção de caixa de setembro", quando: "há 6 min" },
    { id: "ja2", texto: "Atualizou a saúde do projeto Apartamento para Atenção", quando: "há 5 h" },
    { id: "ja3", texto: "Gerou o resumo executivo de ontem", quando: "ontem" },
  ],
  recomendacoes: [
    {
      id: "jr1",
      titulo: "Escalonar o aporte da viagem após o acabamento",
      detalhe: "Dois objetivos competem pelo mesmo mês de caixa.",
    },
  ],
};

export const especialistas: AgenteDetalhe[] = [
  {
    id: "bira",
    nome: "Bira",
    inicial: "B",
    especialidade: "Financeiro",
    status: "Precisa de decisão",
    atividade: "Aguardando aprovação do aporte de R$ 1.200 em DEMO11",
    ha: "há 12 min",
    emAndamento: 3,
    bloqueios: 1,
    alerta: "1 decisão parada há 12 min",
    missao: "Proteger o caixa, acompanhar o patrimônio e sustentar as metas financeiras.",
    faz: [
      "Acompanha investimentos, orçamento e metas",
      "Projeta caixa e alerta desvios",
      "Prepara aportes e recomendações de alocação",
    ],
    naoFaz: [
      "Não executa ordens na corretora",
      "Não movimenta contas bancárias",
      "Não negocia com fornecedores",
    ],
    uptime: "99,9% nos últimos 30 dias",
    ultimaExecucao: "hoje, 16:38",
    proximaExecucao: "amanhã, 07:00 · fechamento diário",
    integracoes: ["Open Finance", "Planilha de aportes", "B3", "Notion"],
    colaboracoes: [
      { agente: "Jarvis", frequencia: 82 },
      { agente: "Zeca", frequencia: 24 },
    ],
    podeSozinho: [
      "Classificar e conciliar transações",
      "Atualizar projeções e relatórios",
      "Emitir alertas de desvio de orçamento",
    ],
    exigeAutorizacao: [
      "Qualquer aporte ou resgate",
      "Alterar a alocação alvo da carteira",
      "Mudar o teto de gastos de uma categoria",
    ],
    tarefas: [
      { id: "bt1", titulo: "Preparar aporte de setembro", status: "Aguardando Daniel", prazo: "5 set" },
      { id: "bt2", titulo: "Revisar gastos variáveis", status: "Em execução", prazo: "8 set" },
      { id: "bt3", titulo: "Recalcular a reserva da viagem", status: "Revisão", prazo: "9 set" },
    ],
    projetos: ["Reorganização financeira", "Planejamento da viagem", "Apartamento"],
    atividades: [
      { id: "ba1", texto: "Atualizou a análise do orçamento de agosto", quando: "há 8 min" },
      { id: "ba2", texto: "Detectou alta de 14% nos gastos variáveis", quando: "há 3 h" },
      { id: "ba3", texto: "Registrou o rendimento dos investimentos do mês", quando: "ontem" },
    ],
    recomendacoes: [
      {
        id: "br1",
        titulo: "Aumentar o aporte da viagem em R$ 340/mês",
        detalhe: "No ritmo atual a reserva fica 12% abaixo da meta.",
      },
      {
        id: "br2",
        titulo: "Revisar o teto de delivery e transporte",
        detalhe: "Gastos variáveis 14% acima da média trimestral.",
      },
    ],
  },
  {
    id: "zeca",
    nome: "Zeca",
    inicial: "Z",
    especialidade: "Desenvolvimento e Tecnologia",
    status: "Monitorando",
    atividade: "Infraestrutura da VPS estável",
    ha: "há 3 min",
    emAndamento: 2,
    bloqueios: 0,
    missao: "Manter a infraestrutura e as automações do LifeOS de pé e evoluindo.",
    faz: [
      "Monitora a VPS, jobs e automações",
      "Implanta melhorias no LifeOS",
      "Cuida de backups e observabilidade",
    ],
    naoFaz: [
      "Não mexe em dados financeiros",
      "Não contrata serviços pagos sozinho",
      "Não expõe endpoints públicos sem aval",
    ],
    uptime: "99,4% nos últimos 30 dias",
    ultimaExecucao: "hoje, 16:47",
    proximaExecucao: "hoje, 23:00 · backup completo",
    integracoes: ["VPS", "GitHub", "Docker", "Cron", "Uptime Kuma"],
    colaboracoes: [
      { agente: "Jarvis", frequencia: 61 },
      { agente: "Bira", frequencia: 24 },
    ],
    podeSozinho: [
      "Reiniciar serviços com falha",
      "Rodar backups e limpezas de disco",
      "Abrir e revisar pull requests internos",
    ],
    exigeAutorizacao: [
      "Atualizações que causem indisponibilidade",
      "Contratar ou escalar infraestrutura paga",
      "Alterar regras de acesso e segurança",
    ],
    tarefas: [
      { id: "zt1", titulo: "Publicar a Torre de Controle", status: "Em execução", prazo: "12 set" },
      { id: "zt2", titulo: "Redistribuir horários do cron", status: "Planejado", prazo: "15 set" },
    ],
    projetos: ["Construção do LifeOS", "Automação da rotina matinal"],
    atividades: [
      { id: "za1", texto: "Concluiu a atualização da VPS — nenhuma ação necessária", quando: "há 42 min" },
      { id: "za2", texto: "Ajustou o alerta de uso de memória", quando: "há 6 h" },
      { id: "za3", texto: "Rodou o backup noturno com sucesso", quando: "ontem" },
    ],
    recomendacoes: [
      {
        id: "zr1",
        titulo: "Redistribuir os horários das rotinas do cron",
        detalhe: "Três automações disputam recursos no mesmo horário.",
      },
    ],
  },
];

export const todosAgentes = [jarvis, ...especialistas];

export const agentesFuturos = [
  { id: "saude", dominio: "Saúde", inicial: "S" },
  { id: "carreira", dominio: "Carreira", inicial: "C" },
  { id: "casa", dominio: "Casa", inicial: "C" },
  { id: "viagens", dominio: "Viagens", inicial: "V" },
  { id: "compras", dominio: "Compras", inicial: "C" },
];

export const colaboracaoAtiva = {
  entre: ["zeca", "bira"] as const,
  rotulo: "Estimativa de custo da viagem",
};

// ---------------------------------------------------------------- Objetivos

export type StatusObjetivo = "No caminho" | "Atenção" | "Em risco" | "Pausado" | "Concluído";

export type Objetivo = {
  id: string;
  nome: string;
  descricao: string;
  descricaoCompleta: string;
  categoria: string;
  prioridade: "Alta" | "Média" | "Baixa";
  progresso: number;
  prazo: string;
  falta: string;
  status: StatusObjetivo;
  agentes: string[];
  proximoMarco: { titulo: string; data: string };
  projetos: string[];
  metricas: { label: string; valor: string }[];
  marcos: { titulo: string; data: string; concluido: boolean }[];
  riscos: string[];
  historico: { mes: string; progresso: number }[];
};

export const objetivosEstrategicos: Objetivo[] = [
  {
    id: "lifeos",
    nome: "Construir e amadurecer o LifeOS",
    descricao: "Transformar o LifeOS no centro operacional da vida do Daniel.",
    descricaoCompleta:
      "O LifeOS deixa de ser um experimento e passa a ser o lugar onde as decisões acontecem: agentes coordenados pelo Jarvis, dados confiáveis e um fluxo claro de aprovação.",
    categoria: "Sistema",
    prioridade: "Alta",
    progresso: 42,
    prazo: "Dez 2026",
    falta: "faltam 4 meses",
    status: "No caminho",
    agentes: ["Jarvis", "Zeca"],
    proximoMarco: { titulo: "Publicar a Torre de Controle", data: "12 set 2026" },
    projetos: ["Construção do LifeOS", "Automação da rotina matinal"],
    metricas: [
      { label: "Áreas entregues", valor: "2 de 6" },
      { label: "Agentes ativos", valor: "3" },
      { label: "Automação diária", valor: "38%" },
    ],
    marcos: [
      { titulo: "Fundação de design e navegação", data: "10 ago 2026", concluido: true },
      { titulo: "Área financeira completa", data: "28 ago 2026", concluido: true },
      { titulo: "Publicar a Torre de Controle", data: "12 set 2026", concluido: false },
      { titulo: "Primeiro agente de domínio novo", data: "30 out 2026", concluido: false },
    ],
    riscos: [
      "Escopo cresce mais rápido que a capacidade de execução",
      "Automação depende da estabilidade da VPS",
    ],
    historico: [
      { mes: "Abr", progresso: 8 },
      { mes: "Mai", progresso: 15 },
      { mes: "Jun", progresso: 24 },
      { mes: "Jul", progresso: 33 },
      { mes: "Ago", progresso: 42 },
    ],
  },
  {
    id: "viagem",
    nome: "Reserva da viagem internacional",
    descricao: "Juntar a reserva completa da viagem sem comprometer o caixa.",
    descricaoCompleta:
      "A reserva cobre passagens, hospedagem e um colchão de câmbio. O ritmo atual de aportes está abaixo do necessário e compete com o acabamento do apartamento.",
    categoria: "Financeiro",
    prioridade: "Média",
    progresso: 28,
    prazo: "Mai 2027",
    falta: "faltam 9 meses",
    status: "Atenção",
    agentes: ["Bira", "Jarvis"],
    proximoMarco: { titulo: "Fechar estimativa de custo total", data: "30 set 2026" },
    projetos: ["Planejamento da viagem"],
    metricas: [
      { label: "Reservado", valor: "R$ 12.400" },
      { label: "Meta", valor: "R$ 44.000" },
      { label: "Aporte mensal", valor: "R$ 860" },
    ],
    marcos: [
      { titulo: "Definir destino e janela", data: "12 jul 2026", concluido: true },
      { titulo: "Fechar estimativa de custo total", data: "30 set 2026", concluido: false },
      { titulo: "50% da reserva", data: "20 dez 2026", concluido: false },
    ],
    riscos: ["Ritmo de aporte 12% abaixo do necessário", "Câmbio pode encarecer a estimativa"],
    historico: [
      { mes: "Abr", progresso: 9 },
      { mes: "Mai", progresso: 14 },
      { mes: "Jun", progresso: 19 },
      { mes: "Jul", progresso: 24 },
      { mes: "Ago", progresso: 28 },
    ],
  },
  {
    id: "apartamento",
    nome: "Concluir o apartamento",
    descricao: "Fechar a obra do apartamento dentro do orçamento previsto.",
    descricaoCompleta:
      "Restam o acabamento e a marcenaria. O atraso do porcelanato empurra o cronograma e exige uma decisão sobre manter ou trocar o fornecedor.",
    categoria: "Casa",
    prioridade: "Alta",
    progresso: 65,
    prazo: "Fev 2027",
    falta: "faltam 6 meses",
    status: "No caminho",
    agentes: ["Jarvis", "Bira"],
    proximoMarco: { titulo: "Definir nova data do porcelanato", data: "5 set 2026" },
    projetos: ["Apartamento"],
    metricas: [
      { label: "Executado", valor: "R$ 148.200" },
      { label: "Orçamento", valor: "R$ 226.000" },
      { label: "Etapas", valor: "5 de 8" },
    ],
    marcos: [
      { titulo: "Estrutura e hidráulica", data: "18 mar 2026", concluido: true },
      { titulo: "Elétrica e gesso", data: "22 jun 2026", concluido: true },
      { titulo: "Porcelanato", data: "5 set 2026", concluido: false },
      { titulo: "Marcenaria", data: "10 dez 2026", concluido: false },
    ],
    riscos: ["Fornecedor com 3 semanas de atraso", "Concorrência de caixa com a viagem"],
    historico: [
      { mes: "Abr", progresso: 38 },
      { mes: "Mai", progresso: 46 },
      { mes: "Jun", progresso: 54 },
      { mes: "Jul", progresso: 60 },
      { mes: "Ago", progresso: 65 },
    ],
  },
  {
    id: "pos",
    nome: "Concluir a pós-graduação",
    descricao: "Entregar o artigo final e fechar os créditos restantes.",
    descricaoCompleta:
      "Faltam duas disciplinas e o artigo final. A carga concentra-se nos meses de outubro e novembro.",
    categoria: "Carreira",
    prioridade: "Média",
    progresso: 55,
    prazo: "Nov 2026",
    falta: "faltam 3 meses",
    status: "No caminho",
    agentes: ["Jarvis"],
    proximoMarco: { titulo: "Entregar o artigo final", data: "21 set 2026" },
    projetos: ["Pós-graduação"],
    metricas: [
      { label: "Créditos", valor: "22 de 40" },
      { label: "Disciplinas", valor: "2 restantes" },
      { label: "Artigo", valor: "40% escrito" },
    ],
    marcos: [
      { titulo: "Aprovar o tema do artigo", data: "14 jun 2026", concluido: true },
      { titulo: "Entregar o artigo final", data: "21 set 2026", concluido: false },
      { titulo: "Defesa", data: "10 nov 2026", concluido: false },
    ],
    riscos: ["Concentração de entregas em outubro"],
    historico: [
      { mes: "Abr", progresso: 30 },
      { mes: "Mai", progresso: 38 },
      { mes: "Jun", progresso: 44 },
      { mes: "Jul", progresso: 50 },
      { mes: "Ago", progresso: 55 },
    ],
  },
  {
    id: "patrimonio",
    nome: "Atingir R$ 500 mil de patrimônio",
    descricao: "Chegar a meio milhão em patrimônio líquido acompanhado pelo Bira.",
    descricaoCompleta:
      "A meta combina aportes mensais consistentes, rendimento da carteira e controle dos gastos variáveis.",
    categoria: "Financeiro",
    prioridade: "Alta",
    progresso: 62,
    prazo: "Dez 2028",
    falta: "faltam 28 meses",
    status: "No caminho",
    agentes: ["Bira"],
    proximoMarco: { titulo: "Aporte mensal em DEMO11", data: "5 set 2026" },
    projetos: ["Reorganização financeira"],
    metricas: [
      { label: "Patrimônio", valor: "R$ 312.480" },
      { label: "Meta", valor: "R$ 500.000" },
      { label: "Aporte médio", valor: "R$ 3.100/mês" },
    ],
    marcos: [
      { titulo: "R$ 250 mil", data: "12 nov 2025", concluido: true },
      { titulo: "R$ 350 mil", data: "30 mar 2027", concluido: false },
      { titulo: "R$ 500 mil", data: "20 dez 2028", concluido: false },
    ],
    riscos: ["Gastos variáveis acima da média", "Aportes concorrendo com a obra"],
    historico: [
      { mes: "Abr", progresso: 54 },
      { mes: "Mai", progresso: 56 },
      { mes: "Jun", progresso: 58 },
      { mes: "Jul", progresso: 60 },
      { mes: "Ago", progresso: 62 },
    ],
  },
];

// ---------------------------------------------------------------- Projetos

export type Saude = "Saudável" | "Atenção" | "Crítico";
export type FaseProjeto = "Planejamento" | "Em andamento" | "Revisão" | "Concluído";

export type Projeto = {
  id: string;
  nome: string;
  objetivoId: string;
  objetivo: string;
  progresso: number;
  saude: Saude;
  fase: FaseProjeto;
  status: string;
  prioridade: "Alta" | "Média" | "Baixa";
  responsavel: string;
  participantes: string[];
  eta: string;
  atualizacao: string;
  evidencia: string;
  proximoPasso: string;
  bloqueio?: string;
  inicioMes: number; // 0 = jan 2026
  duracaoMeses: number;
  marcos: { mes: number; titulo: string }[];
};

export const projetosEstrategicos: Projeto[] = [
  {
    id: "lifeos",
    nome: "Construção do LifeOS",
    objetivoId: "lifeos",
    objetivo: "Construir e amadurecer o LifeOS",
    progresso: 46,
    saude: "Saudável",
    fase: "Em andamento",
    status: "Em execução",
    prioridade: "Alta",
    responsavel: "Zeca",
    participantes: ["Jarvis", "Zeca"],
    eta: "12 set 2026",
    atualizacao: "30 ago 2026",
    evidencia: "Área financeira publicada em preview",
    proximoPasso: "Publicar a Torre de Controle",
    inicioMes: 3,
    duracaoMeses: 7,
    marcos: [
      { mes: 4, titulo: "Fundação" },
      { mes: 7, titulo: "Financeiro" },
      { mes: 8, titulo: "Torre" },
    ],
  },
  {
    id: "apartamento",
    nome: "Apartamento",
    objetivoId: "apartamento",
    objetivo: "Concluir o apartamento",
    progresso: 65,
    saude: "Atenção",
    fase: "Em andamento",
    status: "Aguardando fornecedor",
    prioridade: "Alta",
    responsavel: "Jarvis",
    participantes: ["Jarvis", "Bira"],
    eta: "5 set 2026",
    atualizacao: "29 ago 2026",
    evidencia: "Cronograma revisado pelo fornecedor",
    proximoPasso: "Definir nova data do porcelanato",
    bloqueio: "Fornecedor atrasou o porcelanato em 3 semanas",
    inicioMes: 0,
    duracaoMeses: 13,
    marcos: [
      { mes: 2, titulo: "Estrutura" },
      { mes: 5, titulo: "Elétrica" },
      { mes: 8, titulo: "Porcelanato" },
    ],
  },
  {
    id: "viagem",
    nome: "Planejamento da viagem",
    objetivoId: "viagem",
    objetivo: "Reserva da viagem internacional",
    progresso: 28,
    saude: "Saudável",
    fase: "Planejamento",
    status: "Levantando custos",
    prioridade: "Média",
    responsavel: "Bira",
    participantes: ["Bira", "Jarvis", "Zeca"],
    eta: "30 set 2026",
    atualizacao: "28 ago 2026",
    evidencia: "Cotações de passagens coletadas",
    proximoPasso: "Fechar estimativa de custo total",
    inicioMes: 6,
    duracaoMeses: 9,
    marcos: [{ mes: 8, titulo: "Estimativa" }],
  },
  {
    id: "financas",
    nome: "Reorganização financeira",
    objetivoId: "patrimonio",
    objetivo: "Atingir R$ 500 mil de patrimônio",
    progresso: 72,
    saude: "Saudável",
    fase: "Revisão",
    status: "Em validação",
    prioridade: "Alta",
    responsavel: "Bira",
    participantes: ["Bira"],
    eta: "20 set 2026",
    atualizacao: "30 ago 2026",
    evidencia: "Categorias reclassificadas nos últimos 6 meses",
    proximoPasso: "Validar o novo teto de gastos variáveis",
    inicioMes: 2,
    duracaoMeses: 8,
    marcos: [
      { mes: 4, titulo: "Conciliação" },
      { mes: 8, titulo: "Tetos" },
    ],
  },
  {
    id: "pos",
    nome: "Pós-graduação",
    objetivoId: "pos",
    objetivo: "Concluir a pós-graduação",
    progresso: 55,
    saude: "Atenção",
    fase: "Em andamento",
    status: "Escrevendo o artigo",
    prioridade: "Média",
    responsavel: "Jarvis",
    participantes: ["Jarvis"],
    eta: "21 set 2026",
    atualizacao: "27 ago 2026",
    evidencia: "Sumário do artigo aprovado pelo orientador",
    proximoPasso: "Escrever o capítulo de resultados",
    inicioMes: 1,
    duracaoMeses: 10,
    marcos: [
      { mes: 5, titulo: "Tema" },
      { mes: 8, titulo: "Artigo" },
    ],
  },
  {
    id: "rotina",
    nome: "Automação da rotina matinal",
    objetivoId: "lifeos",
    objetivo: "Construir e amadurecer o LifeOS",
    progresso: 100,
    saude: "Saudável",
    fase: "Concluído",
    status: "Entregue",
    prioridade: "Baixa",
    responsavel: "Zeca",
    participantes: ["Zeca", "Jarvis"],
    eta: "18 ago 2026",
    atualizacao: "18 ago 2026",
    evidencia: "Resumo diário chegando às 07:00 há 12 dias",
    proximoPasso: "Nenhum — projeto concluído",
    inicioMes: 5,
    duracaoMeses: 3,
    marcos: [{ mes: 7, titulo: "Entrega" }],
  },
];

export const mesesTimeline = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

// ---------------------------------------------------------------- Tarefas

export type ColunaTarefa =
  | "Projetos Planejados"
  | "Em execução"
  | "Revisão"
  | "Aguardando Daniel"
  | "Concluído";

export const colunasTarefas: { titulo: ColunaTarefa; subtitulo: string }[] = [
  { titulo: "Projetos Planejados", subtitulo: "Ideias e frentes ainda aguardando execução" },
  { titulo: "Em execução", subtitulo: "Trabalho em movimento agora" },
  { titulo: "Revisão", subtitulo: "Itens em validação antes de fechar" },
  { titulo: "Aguardando Daniel", subtitulo: "Depende de uma decisão sua" },
  { titulo: "Concluído", subtitulo: "Entregas já finalizadas" },
];

export type Tarefa = {
  id: string;
  titulo: string;
  agente: string;
  coluna: ColunaTarefa;
  prioridade: "alta" | "média" | "baixa";
  proximoPasso?: string;
  projeto: string;
  projetoId: string;
  objetivo: string;
  objetivoId: string;
};

export const tarefas: Tarefa[] = [
  {
    id: "t1",
    titulo: "Publicar a Torre de Controle",
    agente: "Zeca",
    coluna: "Em execução",
    prioridade: "alta",
    proximoPasso: "Revisar responsividade antes do deploy",
    projeto: "Construção do LifeOS",
    projetoId: "lifeos",
    objetivo: "Construir e amadurecer o LifeOS",
    objetivoId: "lifeos",
  },
  {
    id: "t2",
    titulo: "Redistribuir horários do cron",
    agente: "Zeca",
    coluna: "Projetos Planejados",
    prioridade: "média",
    projeto: "Automação da rotina matinal",
    projetoId: "rotina",
    objetivo: "Construir e amadurecer o LifeOS",
    objetivoId: "lifeos",
  },
  {
    id: "t3",
    titulo: "Aprovar o aporte mensal em DEMO11",
    agente: "Bira",
    coluna: "Aguardando Daniel",
    prioridade: "alta",
    proximoPasso: "Sua aprovação libera o aporte de setembro",
    projeto: "Reorganização financeira",
    projetoId: "financas",
    objetivo: "Atingir R$ 500 mil de patrimônio",
    objetivoId: "patrimonio",
  },
  {
    id: "t4",
    titulo: "Definir a nova data do porcelanato",
    agente: "Jarvis",
    coluna: "Aguardando Daniel",
    prioridade: "alta",
    proximoPasso: "Escolher entre nova data ou troca de fornecedor",
    projeto: "Apartamento",
    projetoId: "apartamento",
    objetivo: "Concluir o apartamento",
    objetivoId: "apartamento",
  },
  {
    id: "t5",
    titulo: "Recalcular a reserva da viagem",
    agente: "Bira",
    coluna: "Revisão",
    prioridade: "média",
    proximoPasso: "Comparar com o câmbio da última semana",
    projeto: "Planejamento da viagem",
    projetoId: "viagem",
    objetivo: "Reserva da viagem internacional",
    objetivoId: "viagem",
  },
  {
    id: "t6",
    titulo: "Revisar gastos variáveis de agosto",
    agente: "Bira",
    coluna: "Em execução",
    prioridade: "média",
    proximoPasso: "Separar delivery de transporte",
    projeto: "Reorganização financeira",
    projetoId: "financas",
    objetivo: "Atingir R$ 500 mil de patrimônio",
    objetivoId: "patrimonio",
  },
  {
    id: "t7",
    titulo: "Escrever o capítulo de resultados",
    agente: "Jarvis",
    coluna: "Em execução",
    prioridade: "alta",
    projeto: "Pós-graduação",
    projetoId: "pos",
    objetivo: "Concluir a pós-graduação",
    objetivoId: "pos",
  },
  {
    id: "t8",
    titulo: "Estimativa de custo da viagem",
    agente: "Jarvis",
    coluna: "Revisão",
    prioridade: "média",
    proximoPasso: "Consolidar os números do Bira",
    projeto: "Planejamento da viagem",
    projetoId: "viagem",
    objetivo: "Reserva da viagem internacional",
    objetivoId: "viagem",
  },
  {
    id: "t9",
    titulo: "Atualizar a VPS",
    agente: "Zeca",
    coluna: "Aguardando Daniel",
    prioridade: "alta",
    proximoPasso: "Autorizar janela de 10 min de indisponibilidade",
    projeto: "Construção do LifeOS",
    projetoId: "lifeos",
    objetivo: "Construir e amadurecer o LifeOS",
    objetivoId: "lifeos",
  },
  {
    id: "t10",
    titulo: "Resumo diário automático",
    agente: "Zeca",
    coluna: "Concluído",
    prioridade: "baixa",
    proximoPasso: "Monitorar por mais 7 dias",
    projeto: "Automação da rotina matinal",
    projetoId: "rotina",
    objetivo: "Construir e amadurecer o LifeOS",
    objetivoId: "lifeos",
  },
  {
    id: "t11",
    titulo: "Conciliação de contas de agosto",
    agente: "Bira",
    coluna: "Concluído",
    prioridade: "média",
    projeto: "Reorganização financeira",
    projetoId: "financas",
    objetivo: "Atingir R$ 500 mil de patrimônio",
    objetivoId: "patrimonio",
  },
  {
    id: "t12",
    titulo: "Mapear fornecedores de marcenaria",
    agente: "Jarvis",
    coluna: "Projetos Planejados",
    prioridade: "baixa",
    projeto: "Apartamento",
    projetoId: "apartamento",
    objetivo: "Concluir o apartamento",
    objetivoId: "apartamento",
  },
];

// ---------------------------------------------------------------- Aprovações

export type TipoAprovacao =
  | "Compra"
  | "Investimento"
  | "Comunicação externa"
  | "Infraestrutura"
  | "Mudança de prioridade";

export type Aprovacao = {
  id: string;
  agente: string;
  inicial: string;
  ha: string;
  tipo: TipoAprovacao;
  urgencia: "Urgente" | "Normal";
  acao: string;
  contexto: string;
  impactoFinanceiro: string;
  impactoPrazo: string;
  impactoRisco: string;
  reversivel: boolean;
  reversibilidade: string;
  recomendacao: string;
  alternativas: { titulo: string; detalhe: string }[];
  projeto: string;
  projetoId: string;
};

export const aprovacoes: Aprovacao[] = [
  {
    id: "aporte",
    agente: "Bira",
    inicial: "B",
    ha: "há 12 min",
    tipo: "Investimento",
    urgencia: "Urgente",
    acao: "Aportar R$ 1.200 em DEMO11 no dia 5 de setembro.",
    contexto:
      "Aporte programado do mês, dentro da alocação alvo de renda passiva. O caixa do mês comporta sem afetar a obra.",
    impactoFinanceiro: "−R$ 1.200 no caixa · +R$ 1.200 em renda passiva",
    impactoPrazo: "Mantém a meta de patrimônio no ritmo previsto",
    impactoRisco: "Baixo · ativo já presente na carteira",
    reversivel: true,
    reversibilidade: "Posição pode ser vendida a qualquer momento com liquidez diária.",
    recomendacao: "Aprovar até sexta para não perder a data do aporte.",
    alternativas: [
      { titulo: "Aportar R$ 800", detatalhe: "" } as never,
    ].slice(0, 0),
    projeto: "Reorganização financeira",
    projetoId: "financas",
  },
  {
    id: "vps",
    agente: "Zeca",
    inicial: "Z",
    ha: "há 40 min",
    tipo: "Infraestrutura",
    urgencia: "Urgente",
    acao: "Atualizar o sistema da VPS para a versão de segurança mais recente.",
    contexto:
      "A versão atual tem duas correções de segurança pendentes. A janela sugerida é hoje às 23:00, com o menor uso do sistema.",
    impactoFinanceiro: "Sem custo adicional",
    impactoPrazo: "10 minutos de indisponibilidade do LifeOS",
    impactoRisco: "Médio · rollback exige restaurar snapshot",
    reversivel: false,
    reversibilidade:
      "A atualização não pode ser desfeita diretamente; a volta depende de restaurar um snapshot completo.",
    recomendacao: "Autorizar a janela das 23:00, quando ninguém depende do sistema.",
    alternativas: [
      { titulo: "Adiar para o fim de semana", detalhe: "Zero impacto agora, mas mantém as falhas abertas por 5 dias." },
      { titulo: "Atualizar só o pacote crítico", detalhe: "2 min de parada, resolve 1 das 2 correções." },
    ],
    projeto: "Construção do LifeOS",
    projetoId: "lifeos",
  },
  {
    id: "porcelanato",
    agente: "Jarvis",
    inicial: "J",
    ha: "há 5 h",
    tipo: "Mudança de prioridade",
    urgencia: "Normal",
    acao: "Aceitar a nova data de entrega do porcelanato, em 26 de setembro.",
    contexto:
      "O fornecedor remarcou sem custo adicional. Trocar de fornecedor agora custaria cerca de R$ 4.800 a mais e duas semanas de recotação.",
    impactoFinanceiro: "R$ 0 mantendo o fornecedor · +R$ 4.800 se trocar",
    impactoPrazo: "Empurra o acabamento em 3 semanas",
    impactoRisco: "Médio · atraso pode se repetir",
    reversivel: true,
    reversibilidade: "A decisão pode ser revista até a emissão do pedido, em 10 de setembro.",
    recomendacao: "Aceitar a nova data e cobrar multa contratual em caso de novo atraso.",
    alternativas: [
      { titulo: "Trocar de fornecedor", detalhe: "+R$ 4.800 e 2 semanas de recotação, com prazo mais confiável." },
      { titulo: "Dividir o pedido", detalhe: "Metade agora com outro fornecedor, mantendo o cronograma parcial." },
    ],
    projeto: "Apartamento",
    projetoId: "apartamento",
  },
];

// ---------------------------------------------------------------- Insights

export type Insight = {
  id: string;
  origem: string;
  impacto: string;
  prioridade: "Alta" | "Média" | "Baixa";
  justificativa: string;
  acao: string;
  raciocinio: string;
  dados: { label: string; valor: string }[];
};

export const insightsEstrategicos: Insight[] = [
  {
    id: "i1",
    origem: "Bira",
    impacto: "Financeiro",
    prioridade: "Alta",
    justificativa: "Os gastos variáveis subiram 14% em relação à média dos últimos 3 meses.",
    acao: "Revisar o teto de gastos com delivery e transporte",
    raciocinio:
      "Comparei agosto com a média móvel de maio a julho por categoria. Delivery cresceu 22% e transporte 9%, enquanto mercado ficou estável. O aumento coincide com as semanas de visita à obra, o que sugere causa temporária — mas o teto atual já foi estourado duas vezes seguidas.",
    dados: [
      { label: "Delivery ago", valor: "R$ 862" },
      { label: "Média 3M", valor: "R$ 706" },
      { label: "Transporte ago", valor: "R$ 512" },
      { label: "Estouros seguidos", valor: "2" },
    ],
  },
  {
    id: "i2",
    origem: "Zeca",
    impacto: "Operação",
    prioridade: "Média",
    justificativa: "Três automações rodam no mesmo horário e disputam recursos da VPS.",
    acao: "Redistribuir os horários das rotinas do cron",
    raciocinio:
      "Às 07:00 rodam o resumo diário, o backup incremental e a coleta de cotações. O pico de CPU chega a 94% e o resumo atrasa em média 3 minutos. Deslocar backup e coleta em 20 minutos elimina a sobreposição sem mudar nenhuma entrega.",
    dados: [
      { label: "Pico de CPU", valor: "94%" },
      { label: "Atraso médio", valor: "3 min" },
      { label: "Jobs conflitantes", valor: "3" },
    ],
  },
  {
    id: "i3",
    origem: "Jarvis",
    impacto: "Objetivos",
    prioridade: "Média",
    justificativa: "Dois objetivos dependem do mesmo mês de caixa e competem entre si.",
    acao: "Escalonar o aporte da viagem após o acabamento",
    raciocinio:
      "A reserva da viagem e o acabamento do apartamento consomem caixa em setembro e outubro. Adiar o reforço da viagem para novembro mantém os dois objetivos viáveis e evita reduzir o ritmo da obra.",
    dados: [
      { label: "Caixa set", valor: "R$ 5.400" },
      { label: "Demanda set", valor: "R$ 6.900" },
      { label: "Objetivos afetados", valor: "2" },
    ],
  },
  {
    id: "i4",
    origem: "Bira",
    impacto: "Financeiro",
    prioridade: "Alta",
    justificativa: "A reserva da viagem ficará ~12% abaixo da meta no ritmo atual de aportes.",
    acao: "Aumentar o aporte da viagem em R$ 340/mês",
    raciocinio:
      "Projeção linear com os aportes dos últimos 3 meses e câmbio médio de R$ 5,40. Para fechar a meta em maio de 2027 o aporte precisa subir de R$ 860 para R$ 1.200.",
    dados: [
      { label: "Aporte atual", valor: "R$ 860" },
      { label: "Necessário", valor: "R$ 1.200" },
      { label: "Gap projetado", valor: "12%" },
    ],
  },
];
