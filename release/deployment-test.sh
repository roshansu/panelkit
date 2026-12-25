#!/usr/bin/env bash
set -euo pipefail
export ENGINE="$MATRIX_ENGINE" ORIGIN=https://127.0.0.1:8443 KEY_DIR="$RUNNER_TEMP/keys" PANELKIT_DISABLE_EXECUTABLES=1
bash release/mtls-test.sh
cd "$RUNNER_TEMP/$MATRIX_ORM"
for pass in 1 2; do
  case "$ENGINE" in
    postgres) docker exec -i panelkit-matrix psql -v ON_ERROR_STOP=1 -U postgres < migrations/postgres/001_orders.sql ;;
    mysql) docker exec -i panelkit-matrix mysql -upanelkit "-p$DB_PASS" panelkit < migrations/mysql/001_orders.sql ;;
    sqlserver) docker exec -i panelkit-matrix /opt/mssql-tools18/bin/sqlcmd -b -C -S localhost -U sa -P "$DB_PASS" -d panelkit < migrations/sqlserver/001_orders.sql ;;
    mongodb) docker cp migrations/mongodb/001_orders.js panelkit-matrix:/tmp/orders.js; docker exec panelkit-matrix mongosh panelkit --quiet --file /tmp/orders.js ;;
  esac
done
case "$MATRIX_ORM" in
  express)
    npm ci --include=dev --no-audit
    npm audit --audit-level=high
    npx --no-install prisma generate --schema "$ENGINE.prisma"
    npm prune --omit=dev --ignore-scripts --no-audit
    ;;
  spring)
    export DATABASE_URL="$MATRIX_JDBC"
    mvn -B -ntp -q package ;;
  aspnet)
    export DATABASE_URL="$MATRIX_EF"
    dotnet build ;;
esac
python3 "$GITHUB_WORKSPACE/examples/mtls-test.py"
