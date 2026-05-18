@echo off
setlocal

REM Change directory to the script location
cd /d "%~dp0"

REM Start frontend dev server
start "Frontend Dev" powershell -NoExit -Command "Set-Location -Path '%~dp0frontend'; npm run dev"

REM Start admin dev server
start "Admin Dev" powershell -NoExit -Command "Set-Location -Path '%~dp0admin'; npm run dev"

REM Open git console at project root
start "Git Console" powershell -NoExit -Command "Set-Location -Path '%~dp0'"

endlocal
