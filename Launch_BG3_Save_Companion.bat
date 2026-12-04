@echo off
chcp 65001 >nul
title BG3 Save Companion
cd /d "%~dp0"
set "BG3_MANAGED_BY_BAT=1"
set "BG3_RESTART_QUIET="
echo Starting BG3 Save Companion...
if exist "%~dp0bin\Bg3SaveTool.exe" (
  echo [Portable] Built-in save unpacker Bg3SaveTool.exe detected.
  goto START_SERVER
)
dotnet --list-runtimes 2>nul | findstr /R /C:"Microsoft\.NETCore\.App 8\." /C:"Microsoft\.NETCore\.App 9\." /C:"Microsoft\.NETCore\.App 1[0-9]\." >nul
if errorlevel 1 (
  echo.
  echo [Notice] .NET 8+ Runtime (x64) was not detected. Reading local .lsv saves requires .NET 8.
  echo          The workbench will still start (catalog, maps, build planner, and manual tracking work offline).
  echo          To enable live .lsv save inspection, run in PowerShell:
  echo          winget install Microsoft.DotNet.Runtime.8
  echo.
)
:START_SERVER
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0bin\server.ps1"
if "%ERRORLEVEL%"=="42" (
  echo.
  echo [Update Complete] Restarting local server to apply the new version...
  set "BG3_RESTART_QUIET=1"
  ping -n 2 127.0.0.1 >nul
  goto START_SERVER
)
pause
