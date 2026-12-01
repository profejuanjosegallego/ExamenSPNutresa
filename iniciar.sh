#!/usr/bin/env bash
# =========================================================
#  Universo Cómic: arranca la API y el front con un comando.
#  Requisitos: Java 17+ y Node.js 18+.   Uso: ./iniciar.sh
# =========================================================
set -e
cd "$(dirname "$0")"

echo "[1/2] Iniciando la API Spring Boot en http://localhost:8080 ..."
./mvnw spring-boot:run &
API_PID=$!
trap 'echo; echo "Deteniendo la API..."; kill $API_PID 2>/dev/null' EXIT

echo "[2/2] Iniciando el front React en http://localhost:5173 ..."
cd frontend
[ -d node_modules ] || npm install
npm run dev
