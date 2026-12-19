@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "URL=http://127.0.0.1:8092"

powershell -NoProfile -Command "try { $c = New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1', 8092); $c.Close(); exit 0 } catch { exit 1 }"
if %errorlevel% neq 0 (
  start "Englisheesh Sunucusu" /min cmd /c "py -3 -m http.server 8092 --bind 127.0.0.1"
  timeout /t 1 /nobreak >nul
)

start "" "http://localhost:8092"
exit /b 0
