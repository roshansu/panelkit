#!/usr/bin/env bash
set -euo pipefail
# Each job uses its own disposable container and loopback port.
db=panelkit-matrix
pass="Pk1_$(openssl rand -hex 16)"
echo "::add-mask::$pass"
export DB_PASS="$pass"
wait_ready(){
  for _ in {1..90}; do
    if "$@" >/dev/null 2>&1; then return; fi
    sleep 2
  done
  echo 'Database readiness check failed' >&2
  exit 1
}
profile=matrix-sql
provider=$MATRIX_ENGINE
case "$MATRIX_ENGINE" in
 postgres)
  docker run -d --name "$db" -p 127.0.0.1:5432:5432 -e POSTGRES_PASSWORD="$pass" postgres:17
  wait_ready docker exec "$db" pg_isready -h 127.0.0.1 -U postgres
  export DB_USER=postgres MATRIX_JDBC=jdbc:postgresql://127.0.0.1/postgres
  export MATRIX_EF="Host=127.0.0.1;Database=postgres;Username=postgres;Password=$pass"
  export DATABASE_URL="postgresql://postgres:$pass@127.0.0.1:5432/postgres"
  provider=postgresql ;;
 mysql)
  docker run -d --name "$db" -p 127.0.0.1:3306:3306 -e MYSQL_ROOT_PASSWORD="$pass" -e MYSQL_DATABASE=panelkit -e MYSQL_USER=panelkit -e MYSQL_PASSWORD="$pass" mysql:8.4
  wait_ready docker exec "$db" mysql -h127.0.0.1 -upanelkit "-p$pass" panelkit -e 'SELECT 1'
  export DB_USER=panelkit MATRIX_JDBC='jdbc:mysql://127.0.0.1/panelkit?allowPublicKeyRetrieval=true&useSSL=false'
  export MATRIX_EF="Server=127.0.0.1;Database=panelkit;User=panelkit;Password=$pass;AllowPublicKeyRetrieval=True"
  export DATABASE_URL="mysql://panelkit:$pass@127.0.0.1:3306/panelkit" ;;
 sqlserver)
  docker run -d --name "$db" -p 127.0.0.1:1433:1433 -e MSSQL_PID=Developer -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD="$pass" mcr.microsoft.com/mssql/server:2022-latest
  wait_ready docker exec "$db" /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -P "$pass" -Q 'SELECT 1'
  docker exec "$db" /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -P "$pass" -Q 'CREATE DATABASE panelkit'
  export DB_USER=sa MATRIX_JDBC='jdbc:sqlserver://127.0.0.1:1433;databaseName=panelkit;trustServerCertificate=true'
  export MATRIX_EF="Server=127.0.0.1;Database=panelkit;User Id=sa;Password=$pass;TrustServerCertificate=True"
  export DATABASE_URL="sqlserver://127.0.0.1:1433;database=panelkit;user=sa;password=$pass;trustServerCertificate=true" ;;
 mongodb)
  docker run -d --name "$db" -p 127.0.0.1:27017:27017 mongo:8 --replSet rs0 --bind_ip_all
  wait_ready docker exec "$db" mongosh --quiet --eval 'db.runCommand({ping:1})'
  docker exec "$db" mongosh --quiet --eval 'rs.initiate({_id:"rs0",members:[{_id:0,host:"127.0.0.1:27017"}]})'
  wait_ready docker exec "$db" mongosh --quiet --eval 'quit(db.hello().isWritablePrimary?0:1)'
  export DATABASE_URL='mongodb://127.0.0.1:27017/panelkit?replicaSet=rs0&directConnection=true'
  export MATRIX_EF="$DATABASE_URL" MATRIX_JDBC="$DATABASE_URL"
  profile=matrix-mongo ;;
 *) exit 2 ;;
esac
case "$MATRIX_ORM" in
 express|aspnet|spring) exec bash release/deployment-test.sh ;;
 hibernate)
  mvn -B -ntp -f sdk/java/pom.xml -P"$profile" -Dtest=HibernateCrudTest test ;;
 ef)
  dotnet run --project examples/orm/net ;;
 prisma)
  cp examples/orm/{schema.prisma,prisma-test.mjs} sdk/javascript/{index,prisma,relations}.mjs .
  sed -i "s/provider = \"sqlite\"/provider = \"$provider\"/" schema.prisma
  if [[ "$provider" == mongodb ]]; then
    sed -i 's/id Int @id @default(autoincrement())/id String @id @default(auto()) @map("_id") @db.ObjectId/;s/owner String @id/owner String @id @map("_id")/' schema.prisma
  fi
  npm install --no-save prisma@6.19.0 @prisma/client@6.19.0
  ./node_modules/.bin/prisma db push
  node prisma-test.mjs ;;
 *) exit 2 ;;
esac
