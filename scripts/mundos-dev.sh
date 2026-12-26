#!/usr/bin/env bash
# Muitos Mundos em desenvolvimento, num comando só (proposta 19): sobe o serviço local de mundos (porta 4180), para o
# app que estiver na porta 3010 e o abre de novo com NEXT_PUBLIC_WORLDS=on. Só para teste, com pessoas fictícias.
# Uso, na pasta do projeto:  bash scripts/mundos-dev.sh      (Ctrl+C para parar os dois)
set -euo pipefail
cd "$(dirname "$0")/.."

old=$(lsof -ti tcp:3010 || true)
if [ -n "$old" ]; then
  echo "Parando o app que estava na porta 3010…"
  kill $old || true
  sleep 1
fi

if lsof -ti tcp:4180 >/dev/null 2>&1; then
  echo "O serviço de mundos já está no ar (porta 4180)."
else
  pnpm worlds:service &
  service=$!
  trap 'kill $service 2>/dev/null || true' EXIT
fi

cd apps/web
node scripts/build-packs.ts --preview
NEXT_PUBLIC_WORLDS=on pnpm exec next dev --port 3010
