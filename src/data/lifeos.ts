export type Urgencia = "urgente" | "atencao" | "normal";
export type TipoDecisao = "Aprovação" | "Decisão" | "Risco";

export const agentes = [
  {
    id: "jarvis",
    nome: "Jarvis",
    inicial: "J",
    especialidade: "CEO e orquestrador",
    status: "Trabalhando" as const,
    atividade: "Consolidando o plano da viagem",
    ha: "há 6 min",
  },
  {
    id: "bira",
    nome: "Bira",
    inicial: "B",
    especialidade: "Financeiro",
    status: "Precisa de decisão" as const,
    atividade: "Aguardando aprovação do aporte",
    ha: "há 12 min",
  },
  {
    id: "zeca",
    nome: "Zeca",
    inicial: "Z",
    especialidade: "Desenvolvimento e Tecnologia",
    status: "Monitorando" as const,
    atividade: "Infraestrutura da VPS estável",
    ha: "há 3 min",
  },
];

export const decisoes = [
  {
    id: "aporte",
    agente: "Bira",
    inicial: "B",
    tipo: "Aprovação" as TipoDecisao,
    urgencia: "urgente" as Urgencia,
    titulo: "Aporte mensal de R$ 1.200 em DEMO11",
    contexto: "Aporte programado do mês, dentro da alocação definida para renda passiva.",
    impacto: "Mantém a meta da viagem no ritmo.",
    recomendacao: "aprovar até sexta.",
  },
  {
    id: "porcelanato",
    agente: "Jarvis",
    inicial: "J",
    tipo: "Decisão" as TipoDecisao,
    urgencia: "atencao" as Urgencia,
    titulo: "Fornecedor do apartamento atrasou o porcelanato em 3 semanas",
    contexto: "Entrega remarcada pelo fornecedor sem custo adicional informado.",
    impacto: "Empurra a etapa de acabamento.",
    recomendacao: "aprovar a nova data ou trocar de fornecedor.",
  },
  {
    id: "reserva",
    agente: "Bira",
    inicial: "B",
    tipo: "Risco" as TipoDecisao,
    urgencia: "atencao" as Urgencia,
    titulo: "A reserva da viagem ficará ~12% abaixo da meta no ritmo atual",
    contexto: "Projeção considera os aportes dos últimos 3 meses e o câmbio atual.",
    impacto: "Reduz a margem da viagem internacional.",
    recomendacao: "aumentar o aporte em R$ 340/mês ou reduzir o orçamento da viagem.",
  },
];

export const kpis = [
  {
    id: "patrimonio",
    label: "Patrimônio total",
    valor: "R$ 312.480,00",
    contexto: "+1,8% no mês",
    tom: "success" as const,
    icone: "wallet" as const,
  },
  {
    id: "decisoes",
    label: "Decisões pendentes",
    valor: "3",
    contexto: "2 urgentes",
    tom: "danger" as const,
    icone: "badge-check" as const,
  },
  {
    id: "risco",
    label: "Projetos em risco",
    valor: "1",
    contexto: "de 6 ativos",
    tom: "warning" as const,
    icone: "folder-kanban" as const,
  },
  {
    id: "agentes",
    label: "Agentes ativos",
    valor: "3",
    contexto: "todos saudáveis",
    tom: "neutro" as const,
    icone: "users" as const,
  },
];

export const prioridades = [
  {
    id: "p1",
    tipo: "decisao" as const,
    titulo: "Aprovar o aporte mensal em DEMO11",
    prazo: "em 4 dias",
    agente: "Bira",
  },
  {
    id: "p2",
    tipo: "prazo" as const,
    titulo: "Fechar a data de entrega do acabamento do apartamento",
    prazo: "em 5 dias",
    agente: "Jarvis",
  },
  {
    id: "p3",
    tipo: "problema" as const,
    titulo: "Rever o ritmo de aportes da reserva da viagem",
    prazo: "em 9 dias",
    agente: "Bira",
  },
  {
    id: "p4",
    tipo: "projeto" as const,
    titulo: "Publicar a primeira versão da Torre de Controle",
    prazo: "em 12 dias",
    agente: "Zeca",
  },
  {
    id: "p5",
    tipo: "objetivo" as const,
    titulo: "Entregar o artigo final da pós-graduação",
    prazo: "em 21 dias",
    agente: "Jarvis",
  },
];

export const objetivos = [
  {
    id: "o1",
    titulo: "Construir e amadurecer o LifeOS",
    progresso: 42,
    prazo: "Dez 2026",
    status: "No caminho" as const,
    agente: "Jarvis",
  },
  {
    id: "o2",
    titulo: "Reserva da viagem internacional",
    progresso: 28,
    prazo: "Mai 2027",
    status: "Atenção" as const,
    agente: "Bira",
  },
  {
    id: "o3",
    titulo: "Concluir o apartamento",
    progresso: 65,
    prazo: "Fev 2027",
    status: "No caminho" as const,
    agente: "Jarvis",
  },
  {
    id: "o4",
    titulo: "Concluir a pós-graduação",
    progresso: 55,
    prazo: "Nov 2026",
    status: "No caminho" as const,
    agente: "—",
  },
];

export const projetos = [
  {
    id: "pr1",
    nome: "Construção do LifeOS",
    objetivo: "Construir e amadurecer o LifeOS",
    progresso: 46,
    saude: "Saudável" as const,
    proximaEtapa: "Publicar a Torre de Controle",
    prazo: "12 set 2026",
  },
  {
    id: "pr2",
    nome: "Apartamento",
    objetivo: "Concluir o apartamento",
    progresso: 65,
    saude: "Atenção" as const,
    proximaEtapa: "Definir nova data do porcelanato",
    prazo: "5 set 2026",
  },
  {
    id: "pr3",
    nome: "Planejamento da viagem",
    objetivo: "Reserva da viagem internacional",
    progresso: 28,
    saude: "Saudável" as const,
    proximaEtapa: "Fechar estimativa de custo total",
    prazo: "30 set 2026",
  },
];

export const atividades = [
  { id: "a1", texto: "Bira atualizou a análise do orçamento de agosto", quando: "há 8 min" },
  {
    id: "a2",
    texto: "Zeca concluiu a atualização da VPS — nenhuma ação necessária",
    quando: "há 42 min",
  },
  {
    id: "a3",
    texto: "Jarvis pediu ao agente de Turismo uma estimativa de custo da viagem",
    quando: "há 2 h",
  },
  { id: "a4", texto: "O projeto Apartamento mudou para Atenção", quando: "há 5 h" },
  { id: "a5", texto: "Bira registrou o rendimento dos investimentos do mês", quando: "ontem" },
];

export const insights = [
  {
    id: "i1",
    origem: "Bira",
    impacto: "Financeiro",
    prioridade: "Alta" as const,
    justificativa: "Os gastos variáveis subiram 14% em relação à média dos últimos 3 meses.",
    acao: "Revisar o teto de gastos com delivery e transporte",
  },
  {
    id: "i2",
    origem: "Zeca",
    impacto: "Operação",
    prioridade: "Média" as const,
    justificativa: "Três automações rodam no mesmo horário e disputam recursos da VPS.",
    acao: "Redistribuir os horários das rotinas do cron",
  },
  {
    id: "i3",
    origem: "Jarvis",
    impacto: "Objetivos",
    prioridade: "Média" as const,
    justificativa: "Dois objetivos dependem do mesmo mês de caixa e competem entre si.",
    acao: "Escalonar o aporte da viagem após o acabamento",
  },
];

export const buscaMock = [
  {
    grupo: "Projetos",
    itens: ["Construção do LifeOS", "Apartamento", "Planejamento da viagem"],
  },
  { grupo: "Agentes", itens: ["Jarvis", "Bira", "Zeca"] },
  {
    grupo: "Objetivos",
    itens: [
      "Construir e amadurecer o LifeOS",
      "Reserva da viagem internacional",
      "Concluir a pós-graduação",
    ],
  },
];

export const dataPorExtenso = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());
