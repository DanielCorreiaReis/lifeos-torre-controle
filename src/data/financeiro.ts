// DADOS DE DEMONSTRACAO.
//
// Este arquivo e o fallback usado quando a Torre nao encontra um OpenClaw para
// ler — e o que aparece no repositorio publico. Os numeros abaixo sao ficticios
// e os tickers nao existem: nenhuma posicao real deve ser commitada aqui.
// A carteira de verdade vem do VPS em tempo de execucao.

export const brl = (v: number, casas = 2) =>
  v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });

export const pct = (v: number) =>
  `${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

/* ---------- Investimentos ---------- */

export type Ativo = {
  ticker: string;
  quantidade: number;
  tipo: string;
  precoMedio: number;
  precoAtual: number;
  variacao: number;
  rentabilidade: number;
  saldo: number;
  nota: number;
  percCarteira: number;
  percIdeal: number;
  comprar: boolean;
};

export const ativos: Ativo[] = [
  {
    ticker: "DEMO11",
    quantidade: 90,
    tipo: "FII",
    precoMedio: 9.4,
    precoAtual: 10.28,
    variacao: 9.36,
    rentabilidade: 41.2,
    saldo: 925.2,
    nota: 10,
    percCarteira: 29.1,
    percIdeal: 14.29,
    comprar: false,
  },
  {
    ticker: "EXPL11",
    quantidade: 6,
    tipo: "FII",
    precoMedio: 92.3,
    precoAtual: 96.4,
    variacao: 4.44,
    rentabilidade: 8.1,
    saldo: 578.4,
    nota: 10,
    percCarteira: 18.19,
    percIdeal: 14.29,
    comprar: false,
  },
  {
    ticker: "TESO11",
    quantidade: 5,
    tipo: "FII",
    precoMedio: 88.0,
    precoAtual: 79.6,
    variacao: -9.55,
    rentabilidade: -6.4,
    saldo: 398.0,
    nota: 10,
    percCarteira: 12.52,
    percIdeal: 14.29,
    comprar: false,
  },
  {
    ticker: "BASE11",
    quantidade: 40,
    tipo: "FII",
    precoMedio: 10.15,
    precoAtual: 11.05,
    variacao: 8.87,
    rentabilidade: 38.6,
    saldo: 442.0,
    nota: 10,
    percCarteira: 13.9,
    percIdeal: 14.29,
    comprar: false,
  },
  {
    ticker: "MERC11",
    quantidade: 28,
    tipo: "FII",
    precoMedio: 10.1,
    precoAtual: 10.62,
    variacao: 5.79,
    rentabilidade: 18.42,
    saldo: 297.36,
    nota: 9,
    percCarteira: 9.35,
    percIdeal: 14.29,
    comprar: true,
  },
  {
    ticker: "GALP11",
    quantidade: 2,
    tipo: "FII",
    precoMedio: 141.0,
    precoAtual: 148.3,
    variacao: 2.37,
    rentabilidade: 9.11,
    saldo: 296.6,
    nota: 9,
    percCarteira: 9.33,
    percIdeal: 14.29,
    comprar: true,
  },
  {
    ticker: "CRED11",
    quantidade: 3,
    tipo: "FII",
    precoMedio: 82.4,
    precoAtual: 80.1,
    variacao: -3.9,
    rentabilidade: 4.12,
    saldo: 240.3,
    nota: 8,
    percCarteira: 7.56,
    percIdeal: 14.29,
    comprar: true,
  },
];

export const evolucaoPatrimonio = [
  { mes: "09/25", aplicado: 1180, ganho: 42 },
  { mes: "10/25", aplicado: 1420, ganho: 61 },
  { mes: "11/25", aplicado: 1680, ganho: 38 },
  { mes: "12/25", aplicado: 1910, ganho: 74 },
  { mes: "01/26", aplicado: 2080, ganho: 90 },
  { mes: "02/26", aplicado: 2260, ganho: 55 },
  { mes: "03/26", aplicado: 2410, ganho: 66 },
  { mes: "04/26", aplicado: 2585, ganho: 21 },
  { mes: "05/26", aplicado: 2740, ganho: 48 },
  { mes: "06/26", aplicado: 2880, ganho: 12 },
  { mes: "07/26", aplicado: 2985, ganho: 34 },
  { mes: "08/26", aplicado: 3120.5, ganho: 57.36 },
];

export const carteiraPorClasse = [
  { nome: "FIIs", valor: 94.2 },
  { nome: "Caixa", valor: 2.21 },
];

/* ---------- Resumo ---------- */

export const patrimonio12M = [
  { mes: "set/25", valor: 268400 },
  { mes: "out/25", valor: 273100 },
  { mes: "nov/25", valor: 277900 },
  { mes: "dez/25", valor: 283500 },
  { mes: "jan/26", valor: 286200 },
  { mes: "fev/26", valor: 291000 },
  { mes: "mar/26", valor: 294800 },
  { mes: "abr/26", valor: 298300 },
  { mes: "mai/26", valor: 301900 },
  { mes: "jun/26", valor: 305400 },
  { mes: "jul/26", valor: 308950 },
  { mes: "ago/26", valor: 312480 },
];

export const alocacao = [
  { nome: "Imóvel / Apartamento", valor: 214000 },
  { nome: "Reserva de emergência", valor: 62400 },
  { nome: "Conta corrente", valor: 32996 },
  { nome: "Investimentos", valor: 3178 },
];

export const alertasBira = [
  {
    id: "al1",
    severidade: "risco" as const,
    texto: "A reserva da viagem ficará ~12% abaixo da meta no ritmo atual.",
    acao: "Ajustar aporte",
  },
  {
    id: "al2",
    severidade: "atencao" as const,
    texto: "Assinaturas subiram 34% sobre a média dos últimos 3 meses.",
    acao: "Revisar assinaturas",
  },
  {
    id: "al3",
    severidade: "ok" as const,
    texto: "A taxa de poupança segue acima de 30% pelo quarto mês seguido.",
    acao: "Ver histórico",
  },
];

/* ---------- Dia a dia ---------- */

export const receitasDespesas = [
  { mes: "mar/26", receitas: 19800, despesas: 13100 },
  { mes: "abr/26", receitas: 19800, despesas: 14250 },
  { mes: "mai/26", receitas: 20400, despesas: 12980 },
  { mes: "jun/26", receitas: 19800, despesas: 15320 },
  { mes: "jul/26", receitas: 21200, despesas: 13740 },
  { mes: "ago/26", receitas: 19800, despesas: 6480 },
];

export const despesasCategoria = [
  { nome: "Moradia", valor: 2180 },
  { nome: "Alimentação", valor: 1340 },
  { nome: "Transporte", valor: 780 },
  { nome: "Saúde", valor: 620 },
  { nome: "Lazer", valor: 540 },
  { nome: "Assinaturas", valor: 480 },
  { nome: "Outros", valor: 540 },
];

export const categoriasOrcamento = [
  { nome: "Assinaturas", gasto: 480, orcado: 360 },
  { nome: "Lazer", gasto: 540, orcado: 600 },
  { nome: "Alimentação", gasto: 1340, orcado: 1500 },
  { nome: "Moradia", gasto: 2180, orcado: 2400 },
  { nome: "Transporte", gasto: 780, orcado: 900 },
  { nome: "Saúde", gasto: 620, orcado: 800 },
  { nome: "Outros", gasto: 540, orcado: 1640 },
];

export const transacoes = [
  {
    id: "t1",
    data: "29/08/2026",
    descricao: "Salário",
    categoria: "Receita",
    forma: "Transferência",
    valor: 19800,
  },
  {
    id: "t2",
    data: "28/08/2026",
    descricao: "Condomínio",
    categoria: "Moradia",
    forma: "Débito automático",
    valor: -1180,
  },
  {
    id: "t3",
    data: "27/08/2026",
    descricao: "Supermercado Zaffari",
    categoria: "Alimentação",
    forma: "Cartão de crédito",
    valor: -412.9,
  },
  {
    id: "t4",
    data: "26/08/2026",
    descricao: "Assinatura de streaming",
    categoria: "Assinaturas",
    forma: "Cartão de crédito",
    valor: -59.9,
  },
  {
    id: "t5",
    data: "25/08/2026",
    descricao: "Combustível",
    categoria: "Transporte",
    forma: "Cartão de débito",
    valor: -280,
  },
  {
    id: "t6",
    data: "24/08/2026",
    descricao: "Proventos DEMO11",
    categoria: "Receita",
    forma: "Corretora",
    valor: 42.35,
  },
  {
    id: "t7",
    data: "22/08/2026",
    descricao: "Plano de saúde",
    categoria: "Saúde",
    forma: "Débito automático",
    valor: -620,
  },
  {
    id: "t8",
    data: "20/08/2026",
    descricao: "Restaurante",
    categoria: "Lazer",
    forma: "Cartão de crédito",
    valor: -186.4,
  },
  {
    id: "t9",
    data: "18/08/2026",
    descricao: "Energia elétrica",
    categoria: "Moradia",
    forma: "Boleto",
    valor: -318.2,
  },
  {
    id: "t10",
    data: "15/08/2026",
    descricao: "Freelance de consultoria",
    categoria: "Receita",
    forma: "PIX",
    valor: 2400,
  },
];

/* ---------- Apartamento ---------- */

export const fasesObra = [
  { nome: "Estrutura", status: "concluida" as const, progresso: 100, data: "mar 2026" },
  { nome: "Instalações", status: "concluida" as const, progresso: 100, data: "jun 2026" },
  { nome: "Acabamento", status: "andamento" as const, progresso: 55, data: "out 2026" },
  { nome: "Marcenaria", status: "futura" as const, progresso: 0, data: "dez 2026" },
  { nome: "Mobília", status: "futura" as const, progresso: 0, data: "jan 2027" },
  { nome: "Entrega", status: "futura" as const, progresso: 0, data: "fev 2027" },
];

export const gastosEtapa = [
  { etapa: "Estrutura", planejado: 68000, realizado: 71200 },
  { etapa: "Instalações", planejado: 42000, realizado: 40800 },
  { etapa: "Acabamento", planejado: 56000, realizado: 61400 },
  { etapa: "Marcenaria", planejado: 38000, realizado: 12000 },
  { etapa: "Mobília", planejado: 26000, realizado: 0 },
];

export const vencimentos = [
  { id: "v1", descricao: "Parcela da construtora", data: "05/09/2026", valor: 4200, dias: 6 },
  { id: "v2", descricao: "Entrada da marcenaria", data: "18/09/2026", valor: 6000, dias: 19 },
  { id: "v3", descricao: "Mão de obra do acabamento", data: "30/09/2026", valor: 3800, dias: 31 },
];

export const desembolsos = [
  {
    id: "d1",
    data: "22/08/2026",
    descricao: "Porcelanato (sinal)",
    fase: "Acabamento",
    fornecedor: "Cerâmica Sul",
    valor: 8400,
  },
  {
    id: "d2",
    data: "10/08/2026",
    descricao: "Mão de obra de pintura",
    fase: "Acabamento",
    fornecedor: "Equipe Nogueira",
    valor: 5200,
  },
  {
    id: "d3",
    data: "28/07/2026",
    descricao: "Louças e metais",
    fase: "Acabamento",
    fornecedor: "Casa & Banho",
    valor: 6100,
  },
  {
    id: "d4",
    data: "12/07/2026",
    descricao: "Parcela da construtora",
    fase: "Estrutura",
    fornecedor: "Construtora Vértice",
    valor: 4200,
  },
  {
    id: "d5",
    data: "20/06/2026",
    descricao: "Instalações elétricas",
    fase: "Instalações",
    fornecedor: "Elétrica Prisma",
    valor: 9800,
  },
];

/* ---------- Metas ---------- */

export type Meta = {
  id: string;
  nome: string;
  objetivo: string;
  atual: number;
  alvo: number;
  prazo: string;
  meses: number;
  aporteNecessario: number;
  aporteReal: number;
  status: "No caminho" | "Atenção" | "Em risco";
  leitura: string;
  projecao: { m: number; atual: number; necessaria: number }[];
};

const curva = (aporteA: number, aporteN: number, inicio: number, meses: number) =>
  Array.from({ length: meses }, (_, i) => ({
    m: i + 1,
    atual: Math.round(inicio + aporteA * (i + 1)),
    necessaria: Math.round(inicio + aporteN * (i + 1)),
  }));

export const metas: Meta[] = [
  {
    id: "m1",
    nome: "Reserva da viagem internacional",
    objetivo: "Reserva da viagem internacional",
    atual: 8400,
    alvo: 30000,
    prazo: "ago 2027",
    meses: 12,
    aporteNecessario: 1180,
    aporteReal: 840,
    status: "Em risco",
    leitura: "No ritmo atual a reserva ficará ~12% abaixo da meta.",
    projecao: curva(840, 1180, 8400, 12),
  },
  {
    id: "m2",
    nome: "Reserva de emergência",
    objetivo: "Construir e amadurecer o LifeOS",
    atual: 32600,
    alvo: 40000,
    prazo: "abr 2027",
    meses: 8,
    aporteNecessario: 925,
    aporteReal: 1000,
    status: "No caminho",
    leitura: "Aporte atual já supera o necessário para concluir no prazo.",
    projecao: curva(1000, 925, 32600, 8),
  },
  {
    id: "m3",
    nome: "Aporte mensal em FIIs",
    objetivo: "Reserva da viagem internacional",
    atual: 3178,
    alvo: 14400,
    prazo: "ago 2027",
    meses: 12,
    aporteNecessario: 943,
    aporteReal: 1200,
    status: "No caminho",
    leitura: "Ritmo confortável, mas concentrado em uma única classe.",
    projecao: curva(1200, 943, 3178, 12),
  },
  {
    id: "m4",
    nome: "Entrada da marcenaria do apartamento",
    objetivo: "Concluir o apartamento",
    atual: 9600,
    alvo: 18000,
    prazo: "dez 2026",
    meses: 4,
    aporteNecessario: 2100,
    aporteReal: 1800,
    status: "Atenção",
    leitura: "Faltam R$ 300/mês para fechar antes do início da marcenaria.",
    projecao: curva(1800, 2100, 9600, 4),
  },
];
