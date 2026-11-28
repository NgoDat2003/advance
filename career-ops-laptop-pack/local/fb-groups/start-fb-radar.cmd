@echo off
setlocal
cd /d "D:\study\career-ops"

if not exist "data" mkdir "data"

netstat -ano | findstr ":4321 " | findstr "LISTENING" >nul 2>&1
if %ERRORLEVEL%==0 (
  echo [%DATE% %TIME%] FB Radar Server already listening on port 4321. >> data\fb-radar-server.log
  exit /b 0
)

echo [%DATE% %TIME%] Starting FB Radar Server with auto-scan (180m) and startup trigger... >> data\fb-radar-server.log
node local\fb-groups\fb-tracker.mjs serve --port 4321 --auto-scan --scan-on-start --interval-min 180 >> data\fb-radar-server.log 2>&1
