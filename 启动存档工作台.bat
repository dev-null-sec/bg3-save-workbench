@echo off
chcp 65001 >nul
title 《博德之门3》读档查漏助手 / BG3 Save Companion
cd /d "%~dp0"
set "BG3_MANAGED_BY_BAT=1"
set "BG3_RESTART_QUIET="
set "DOTNET_DL_URL=https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe"
set "DOTNET_PAGE_URL=https://dotnet.microsoft.com/zh-cn/download/dotnet/8.0"
echo 正在启动《博德之门3》读档查漏助手 (BG3 Save Companion)...
if exist "%~dp0bin\Bg3SaveTool.exe" (
  echo [便携版] 已内置免安装存档解析引擎 Bg3SaveTool.exe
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
echo [提示] 未检测到 .NET 8+ Runtime（x64）。
echo        工作台仍可直接启动并自动改用内置浏览器引擎读取本地存档；
echo        安装 .NET 8 后大存档解析速度快很多，并可启用本地缓存对比与本地 MCP。
echo        微软官方一键直达安装包：%DOTNET_DL_URL%
echo        微软官方下载页（备用）：%DOTNET_PAGE_URL%
echo.
echo   [D] 立即用浏览器直达下载 .NET 8 安装包（推荐）
echo   [W] 尝试通过 winget 自动安装 .NET 8
echo   [S] 暂不安装，立即启动工作台（8 秒后自动继续）
echo.
choice /c DWS /n /t 8 /d S /m "请选择 [D/W/S]："
if errorlevel 3 goto START_SERVER
if errorlevel 2 goto INSTALL_WINGET
if errorlevel 1 goto OPEN_DOTNET_DL
goto START_SERVER

:OPEN_DOTNET_DL
echo.
echo 正在用默认浏览器打开微软官方 .NET 8 安装包下载链接，安装完成后关闭黑框重开即可生效...
start "" "%DOTNET_DL_URL%"
goto START_SERVER

:INSTALL_WINGET
echo.
where winget >nul 2>nul
if errorlevel 1 (
  echo 未检测到 winget，自动改用浏览器打开微软官方直达安装包链接...
  start "" "%DOTNET_DL_URL%"
  goto START_SERVER
)
echo 正在调用 winget 安装 Microsoft.DotNet.Runtime.8 ...
winget install --id Microsoft.DotNet.Runtime.8 -e --accept-source-agreements --accept-package-agreements
if errorlevel 1 (
  echo winget 安装未成功，自动改用浏览器打开微软官方直达安装包链接...
  start "" "%DOTNET_DL_URL%"
) else (
  echo .NET 8 安装完成！即将继续启动工作台...
)
goto START_SERVER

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
