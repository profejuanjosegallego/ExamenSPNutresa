@echo off
REM =========================================================
REM  Universo Comic - arranca la API y el front con un clic.
REM  Requisitos: Java 17+ y Node.js 18+.
REM =========================================================
cd /d "%~dp0"

echo [1/3] Iniciando la API Spring Boot en http://localhost:8080 ...
start "API Spring Boot - Universo Comic" cmd /k "mvnw.cmd spring-boot:run"

echo [2/3] Preparando el front React...
cd frontend
if not exist node_modules (
  echo     Instalando dependencias por primera vez, puede tardar un poco...
  call npm install
)
start "Front React - Universo Comic" cmd /k "npm run dev"

echo [3/3] Abriendo el navegador en http://localhost:5173 ...
timeout /t 8 /nobreak >nul
start "" http://localhost:5173

echo.
echo Listo. Para detener todo, cierra las dos ventanas que se abrieron.
echo Si la pagina dice "SIN SENAL", espera unos segundos: la API tarda en arrancar y la pagina se reconecta sola.
