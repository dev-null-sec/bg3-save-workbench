@echo off
chcp 65001 >nul
title BG3 通用 Web 可视化存档工作台
cd /d "%~dp0"
echo 正在启动博德之门3 Web 可视化存档工作台...
if exist "%~dp0bin\Bg3SaveTool.exe" (
  echo [便携版] 已内置免安装存档解析引擎 Bg3SaveTool.exe
  goto START_SERVER
)
dotnet --list-runtimes 2>nul | findstr /C:"Microsoft.NETCore.App 8." >nul
if errorlevel 1 (
  echo.
  echo [提示] 未检测到 .NET 8 Runtime，自动解析 .lsv 存档需要 .NET 8 运行时。
  echo        工作台仍会启动（可先正常使用全装备图鉴、4人配装沙盘与手动标记）。
  echo        如需启用本地存档自动识别，请安装 .NET 8 Runtime 或从 GitHub Releases 下载便携版：
  echo        winget install Microsoft.DotNet.Runtime.8
  echo.
)
:START_SERVER
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0bin\server.ps1"
pause
