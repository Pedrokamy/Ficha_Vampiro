#!/usr/bin/env bash
# Testes do banco com asserções. Sobe um Postgres LOCAL descartável (nunca o Supabase), aplica as
# migrações em ordem e roda cada a*.sql num banco novo. Qualquer asserção que falhar para o script.
# Uso: tests/db/run.sh   (precisa de PostgreSQL 15+: initdb, pg_ctl e psql no PATH; não rode como root)
set -euo pipefail
cd "$(dirname "$0")"
MIG=../../supabase/migrations
DIR=$(mktemp -d); PORT=${PGPORT_TESTE:-5499}
trap 'pg_ctl -D "$DIR" stop -m fast >/dev/null 2>&1 || true; rm -rf "$DIR"' EXIT
initdb -D "$DIR" -A trust >/dev/null
pg_ctl -D "$DIR" -o "-p $PORT -k $DIR -c listen_addresses=''" -l "$DIR/log" -w start >/dev/null
P="psql -h $DIR -p $PORT -U $(whoami) -q -X -v ON_ERROR_STOP=1 --set=client_min_messages=warning"
falhas=0
for t in a*_*.sql; do
  $P -d postgres -c "drop database if exists t" -c "create database t" >/dev/null
  $P -d t -v ON_ERROR_STOP=1 -f stubs.sql >/dev/null
  for f in "$MIG"/*.sql; do
    grep -v "create extension if not exists pg_cron" "$f" | $P -d t -v ON_ERROR_STOP=1 >/dev/null 2>"$DIR/err" \
      || { echo "ERRO na migração $(basename "$f")"; cat "$DIR/err"; exit 1; }
    [[ "$f" == *20261204030000* ]] && $P -d t -v ON_ERROR_STOP=1 -f seed.sql >/dev/null
  done
  $P -d t -v ON_ERROR_STOP=1 -f helpers.sql >/dev/null
  if out=$($P -d t -v ON_ERROR_STOP=1 -f "$t" 2>&1); then echo "ok   $t"; else echo "FALHOU $t"; echo "$out" | grep -v '^$' | tail -5; falhas=$((falhas+1)); fi
done
[ "$falhas" -eq 0 ] && echo "Banco: todos os testes passaram." || { echo "Banco: $falhas arquivo(s) com falha."; exit 1; }
