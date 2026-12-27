#!/usr/bin/env bash
# Copies the site to the home server, builds it there with the newest system updates and starts it.
set -euo pipefail

HOST="${SITE_HOST:-maxx@maxx}"
KEY="${SITE_SSH_KEY:-$HOME/.ssh/ssh-leveno-102}"
DIR=apps/maxxx-dev
SSH="ssh -i $KEY -o IdentitiesOnly=yes -o ConnectTimeout=10"

cd "$(dirname "${BASH_SOURCE[0]}")/.."

$SSH "$HOST" "mkdir -p $DIR"
rsync -az --delete -e "$SSH" \
  --include=/app/*** --include=/components/*** --include=/deploy/*** --include=/public/*** \
  --include=/package.json --include=/package-lock.json --include=/tsconfig.json --include=/next.config.mjs \
  --include=/Dockerfile --include=/.dockerignore --include=/compose.yaml --include=/compose.tunnel.yaml \
  --exclude='*' ./ "$HOST:$DIR/"
$SSH "$HOST" "cd $DIR && export COMPOSE_FILE=compose.yaml:compose.tunnel.yaml \
  && docker compose build --pull --no-cache --quiet \
  && docker compose up -d --wait \
  && docker compose ps"
