#!/usr/bin/env bash
#
# Sobe a Torre de Controle no primeiro plano, sem instalar serviço nenhum.
# Serve para testar antes de decidir instalar de vez.
#
#   bash scripts/install-local.sh

set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$RAIZ"

HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-3021}"
export HOST PORT
export OPENCLAW_STATE_DIR="${OPENCLAW_STATE_DIR:-$HOME/.openclaw}"

if ! command -v node > /dev/null 2>&1; then
  echo "ERRO: Node.js 22+ é necessário." >&2
  exit 1
fi

[ -f .env ] || cp .env.example .env

echo "==> Instalando dependências"
if [ -f package-lock.json ]; then npm ci; else npm install; fi

echo "==> Compilando (preset node-server)"
NITRO_PRESET=node-server npm run build

echo
echo "==> Torre em http://${HOST}:${PORT}  (Ctrl+C para parar)"
echo "    lendo o OpenClaw de: ${OPENCLAW_STATE_DIR}"
echo
exec node .output/server/index.mjs
