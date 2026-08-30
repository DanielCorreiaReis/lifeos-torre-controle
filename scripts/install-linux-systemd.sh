#!/usr/bin/env bash
#
# Instala a Torre de Controle como serviço de usuário do systemd.
#
#   bash scripts/install-linux-systemd.sh
#
# Idempotente: pode rodar de novo para atualizar depois de um `git pull`.

set -euo pipefail

SERVICO="torre-de-controle"
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
UNIDADE="$HOME/.config/systemd/user/${SERVICO}.service"

HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-3021}"
OPENCLAW_STATE_DIR="${OPENCLAW_STATE_DIR:-$HOME/.openclaw}"

echo "==> Torre de Controle · instalação"
echo "    raiz:      $RAIZ"
echo "    openclaw:  $OPENCLAW_STATE_DIR"
echo "    endereço:  http://${HOST}:${PORT}"
echo

# ---------------------------------------------------------------- pré-requisitos
if ! command -v node > /dev/null 2>&1; then
  echo "ERRO: Node.js não encontrado. Instale a versão 22 ou superior." >&2
  exit 1
fi

VERSAO_NODE="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$VERSAO_NODE" -lt 22 ]; then
  echo "ERRO: Node $VERSAO_NODE encontrado; a Torre precisa da 22 ou superior." >&2
  exit 1
fi

NODE_BIN="$(command -v node)"
echo "==> Node $(node -v) em $NODE_BIN"

if [ ! -d "$OPENCLAW_STATE_DIR" ]; then
  echo "AVISO: $OPENCLAW_STATE_DIR não existe."
  echo "       A Torre vai subir em modo demonstração até esse diretório aparecer."
fi

# ---------------------------------------------------------------- build
cd "$RAIZ"

if [ ! -f .env ]; then
  cp .env.example .env
  # Grava no .env os valores efetivos desta instalação.
  sed -i "s|^HOST=.*|HOST=${HOST}|" .env
  sed -i "s|^PORT=.*|PORT=${PORT}|" .env
  sed -i "s|^OPENCLAW_STATE_DIR=.*|OPENCLAW_STATE_DIR=${OPENCLAW_STATE_DIR}|" .env
  echo "==> .env criado a partir do .env.example"
fi

echo "==> Instalando dependências"
if [ -f package-lock.json ]; then npm ci; else npm install; fi

echo "==> Compilando (preset node-server)"
# Sem NITRO_PRESET o build sai para Cloudflare Workers, que não roda em VPS
# nem enxerga o disco onde o OpenClaw guarda o estado.
NITRO_PRESET=node-server npm run build

if [ ! -f "$RAIZ/.output/server/index.mjs" ]; then
  echo "ERRO: build não gerou .output/server/index.mjs" >&2
  exit 1
fi

# ---------------------------------------------------------------- systemd
mkdir -p "$(dirname "$UNIDADE")"
cat > "$UNIDADE" <<UNIT
[Unit]
Description=Torre de Controle · LifeOS
After=network.target

[Service]
Type=simple
WorkingDirectory=${RAIZ}
EnvironmentFile=${RAIZ}/.env
Environment=NODE_ENV=production
ExecStart=${NODE_BIN} ${RAIZ}/.output/server/index.mjs
Restart=always
RestartSec=3

[Install]
WantedBy=default.target
UNIT

echo "==> Unidade escrita em $UNIDADE"

systemctl --user daemon-reload
systemctl --user enable "$SERVICO" > /dev/null 2>&1 || true
systemctl --user restart "$SERVICO"

# Mantém o serviço vivo mesmo sem sessão aberta do usuário.
loginctl enable-linger "$USER" > /dev/null 2>&1 || true

sleep 3
echo
echo "==> Estado"
systemctl --user --no-pager status "$SERVICO" | head -12 || true

echo
echo "==> Varredura de segurança"
bash "$RAIZ/scripts/security-scan.sh" || echo "    (a varredura apontou problemas — veja acima)"

echo
echo "==> Checagem da instalação"
# Não aborta o script: o serviço pode estar de pé mesmo com a leitura em demo,
# e o relatório do check já diz exatamente o que corrigir.
HOST="$HOST" PORT="$PORT" node "$RAIZ/scripts/check.mjs" || {
  echo
  echo "A checagem apontou problemas. Logs do serviço:"
  echo "  journalctl --user -u ${SERVICO} -n 50 --no-pager"
}

echo
echo "Comandos úteis:"
echo "  systemctl --user status ${SERVICO}"
echo "  systemctl --user restart ${SERVICO}"
echo "  journalctl --user -u ${SERVICO} -f"
