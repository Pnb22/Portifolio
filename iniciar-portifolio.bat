@echo off
cd /d "%~dp0"
if not exist node_modules (
  npm install
)
start "" /b cmd /c "timeout /t 3 >nul && start http://127.0.0.1:5173"
npm run dev
