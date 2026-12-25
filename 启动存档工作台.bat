@echo off
chcp 65001 >nul
title 《博德之门3》读档查漏助手 / BG3 Save Companion
cd /d "%~dp0"
set "BG3_MANAGED_BY_BAT=1"
set "BG3_RESTART_QUIET="
echo 正在启动《博德之门3》读档查漏助手 (BG3 Save Companion)...
if exist "%~dp0bin\Bg3SaveTool.exe" (
  echo [便携版] 已内置免安装存档解析引擎 Bg3SaveTool.exe
  goto START_SERVER
)
dotnet --list-runtimes 2>nul | findstr /R /C:"Microsoft\.NETCore\.App 8\." /C:"Microsoft\.NETCore\.App 9\." /C:"Microsoft\.NETCore\.App 1[0-9]\." >nul
if not errorlevel 1 goto START_SERVER
echo.
echo [提示] 未检测到 .NET 8+ Runtime（x64），自动解析 .lsv 存档需要 .NET 8 运行时。
echo        工作台仍会启动（可先正常使用全装备图鉴、智能 BD 规划与手动标记）。
echo        如需启用本地存档自动识别，请在终端运行以下命令安装（约十秒）：
echo        winget install Microsoft.DotNet.Runtime.8
echo.
:START_SERVER
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0bin\server.ps1"
if "%ERRORLEVEL%"=="42" (
  echo.
  echo [更新完成] 正在自动重启本地服务以应用新版本...
  set "BG3_RESTART_QUIET=1"
  timeout /t 1 /nobreak >nul 2>nul
  goto START_SERVER
)
pause
