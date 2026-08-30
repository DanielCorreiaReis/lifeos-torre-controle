#!/usr/bin/env bash
#
# Varredura de segurança antes de publicar.
#
#   npm run check:security
#
# Este repositório é PÚBLICO e a Torre lê o estado inteiro da vida do usuário.
# O que não pode vazar daqui: segredo de qualquer tipo, caminho de máquina
# pessoal, o .env de uma instalação e dado financeiro real.

set -uo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$RAIZ"

FALHAS=0
falhar() { echo "  FALHA $1" >&2; FALHAS=$((FALHAS + 1)); }
passou() { echo "  ok    $1"; }

# O próprio script contém os padrões; documentação sobre eles também.
EXCLUIR=(':!scripts/security-scan.sh' ':!docs/ARCHITECTURE.md')

echo
echo "Torre de Controle · varredura de segurança"
echo

# ------------------------------------------------------------------ segredos
echo "Segredos:"
declare -a PADROES=(
  'sk-[A-Za-z0-9_-]{20,}|chave de API estilo OpenAI'
  'AIza[0-9A-Za-z_-]{20,}|chave de API do Google'
  'ghp_[0-9A-Za-z_]{20,}|token pessoal do GitHub'
  'github_pat_[0-9A-Za-z_]+|token fine-grained do GitHub'
  'xox[baprs]-[0-9A-Za-z-]+|token do Slack'
  'sk-ant-[A-Za-z0-9_-]{20,}|chave de API da Anthropic'
  'BEGIN (RSA|OPENSSH|EC|DSA|PRIVATE) KEY|chave privada'
  'AKIA[0-9A-Z]{16}|chave de acesso da AWS'
)
for entrada in "${PADROES[@]}"; do
  padrao="${entrada%%|*}"
  rotulo="${entrada##*|}"
  if git grep -InE "$padrao" -- . "${EXCLUIR[@]}" > /dev/null 2>&1; then
    falhar "$rotulo encontrada:"
    git grep -InE "$padrao" -- . "${EXCLUIR[@]}" >&2 | head -5
  fi
done
[ "$FALHAS" -eq 0 ] && passou "nenhum segredo conhecido no repositório"

# ------------------------------------------------------------------ .env
echo
echo "Arquivos de ambiente:"
if git ls-files --error-unmatch .env > /dev/null 2>&1; then
  falhar ".env está versionado — ele contém os caminhos da instalação"
else
  passou ".env não está versionado"
fi
if git check-ignore -q .env 2>/dev/null; then
  passou ".env está no .gitignore"
else
  falhar ".env NÃO está no .gitignore"
fi

# ------------------------------------------------------------------ caminhos pessoais
echo
echo "Caminhos de máquina pessoal:"
# O .env.example precisa de um caminho de exemplo; a documentação também.
EXCLUIR_CAMINHOS=("${EXCLUIR[@]}" ':!.env.example' ':!README.md' ':!docs/*')
if git grep -InE '/Users/[a-zA-Z]|/home/[a-z]|C:\\\\Users\\\\' -- . "${EXCLUIR_CAMINHOS[@]}" > /dev/null 2>&1; then
  falhar "caminho de máquina pessoal no código:"
  git grep -InE '/Users/[a-zA-Z]|/home/[a-z]|C:\\\\Users\\\\' -- . "${EXCLUIR_CAMINHOS[@]}" >&2 | head -5
else
  passou "nenhum caminho pessoal fora de exemplos"
fi

# ------------------------------------------------------------------ dados financeiros reais
# Os dados em src/data/ são de DEMONSTRAÇÃO. Se um ticker real da B3 aparecer
# ali, alguém commitou posição de verdade sem perceber.
echo
echo "Dados financeiros reais:"
TICKERS_B3='RURA11|XPML11|TRXF11|BTCI11|MXRF11|HGLG11|KNCR11|VISC11|HGRU11|BCFF11|IVVB11|BOVA11'
if git grep -InE "$TICKERS_B3" -- src/ "${EXCLUIR[@]}" > /dev/null 2>&1; then
  falhar "ticker real da B3 em src/ — os dados versionados devem ser fictícios:"
  git grep -InE "$TICKERS_B3" -- src/ "${EXCLUIR[@]}" >&2 | head -5
else
  passou "nenhum ticker real da B3 nos dados versionados"
fi

# ------------------------------------------------------------------ dependências
# A Torre traz mais de 400 pacotes; aqui isso pesa mais que num projeto sem deps.
echo
echo "Dependências:"
if command -v npm > /dev/null 2>&1; then
  SAIDA_AUDIT="$(npm audit --audit-level=high --omit=dev 2>&1 || true)"
  if echo "$SAIDA_AUDIT" | grep -qE "found 0 vulnerabilities"; then
    passou "npm audit sem vulnerabilidades alta/crítica"
  elif echo "$SAIDA_AUDIT" | grep -qE "(high|critical)"; then
    falhar "npm audit encontrou vulnerabilidade alta/crítica — rode: npm audit"
  else
    passou "npm audit sem alerta alto/crítico"
  fi
else
  echo "  pulado (npm não encontrado)"
fi

# ------------------------------------------------------------------ veredito
echo
if [ "$FALHAS" -gt 0 ]; then
  echo "varredura FALHOU — $FALHAS problema(s). Não publique assim." >&2
  exit 1
fi
echo "varredura de segurança ok"
echo
