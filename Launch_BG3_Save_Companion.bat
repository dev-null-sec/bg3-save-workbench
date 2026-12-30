@echo off
chcp 65001 >nul
title BG3 Save Companion
cd /d "%~dp0"
set "BG3_MANAGED_BY_BAT=1"
set "BG3_RESTART_QUIET="
set "DOTNET_DL_URL=https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe"
set "DOTNET_PAGE_URL=https://dotnet.microsoft.com/en-us/download/dotnet/8.0"
echo Starting BG3 Save Companion...
if exist "%~dp0bin\Bg3SaveTool.exe" (
  echo [Portable] Built-in save unpacker Bg3SaveTool.exe detected.
  goto START_SERVER
)
set "DOTNET_EXE="
where dotnet >nul 2>nul && set "DOTNET_EXE=dotnet"
if not defined DOTNET_EXE if exist "%ProgramFiles%\dotnet\dotnet.exe" set "DOTNET_EXE=%ProgramFiles%\dotnet\dotnet.exe"
if defined DOTNET_EXE (
  "%DOTNET_EXE%" --list-runtimes 2>nul | findstr /R /C:"Microsoft\.NETCore\.App 8\." /C:"Microsoft\.NETCore\.App 9\." /C:"Microsoft\.NETCore\.App 1[0-9]\." >nul
  if not errorlevel 1 goto START_SERVER
)
echo.
echo [Notice] .NET 8+ Runtime [x64] was not detected.
echo          The workbench will still start and read local saves via its built-in browser engine.
echo          Installing .NET 8 makes large saves parse much faster and unlocks local caching + MCP.
echo          Direct Microsoft installer: %DOTNET_DL_URL%
echo          Official download page:     %DOTNET_PAGE_URL%
echo.
echo   [D] Download Microsoft .NET 8 installer directly in browser (Recommended)
echo   [W] Try automatic install via winget
echo   [S] Skip and launch now (auto-continues in 8s)
echo.
choice /c DWS /n /t 8 /d S /m "Choose [D/W/S]: "
if errorlevel 3 goto START_SERVER
if errorlevel 2 goto INSTALL_WINGET
if errorlevel 1 goto OPEN_DOTNET_DL
goto START_SERVER

:OPEN_DOTNET_DL
echo.
echo Opening Microsoft's .NET 8 direct installer in your browser. Relaunch this window after installing...
start "" "%DOTNET_DL_URL%"
goto START_SERVER

:INSTALL_WINGET
echo.
where winget >nul 2>nul
if errorlevel 1 (
  echo winget not found. Opening Microsoft's direct .NET 8 installer in your browser instead...
  start "" "%DOTNET_DL_URL%"
  goto START_SERVER
)
echo Running winget install Microsoft.DotNet.Runtime.8 ...
winget install --id Microsoft.DotNet.Runtime.8 -e --accept-source-agreements --accept-package-agreements
if errorlevel 1 (
  echo winget install failed. Opening Microsoft's direct .NET 8 installer in your browser instead...
  start "" "%DOTNET_DL_URL%"
) else (
  echo .NET 8 installed! Continuing launch...
)
goto START_SERVER

:START_SERVER
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0bin\server.ps1"
if "%ERRORLEVEL%"=="42" (
  echo.
  echo [Update Complete] Restarting local server to apply the new version...
  set "BG3_RESTART_QUIET=1"
  timeout /t 1 /nobreak >nul 2>nul
  goto START_SERVER
)
pause
