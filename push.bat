@echo off
chcp 65001 > nul
REM Three-Outlook Quiz · 一键 push 到 GitHub
REM 前提：已安装 git（https://git-scm.com/download/win）
REM 第一次运行：会要求登录 GitHub，按提示用浏览器登录即可

cd /d "%~dp0"

echo.
echo ===== Three-Outlook Quiz · GitHub 一键上传 =====
echo.

where git >nul 2>&1
if errorlevel 1 (
  echo [错误] 未检测到 git，请先安装：
  echo https://git-scm.com/download/win
  pause
  exit /b 1
)

if not exist ".git" (
  echo [1/5] 初始化仓库...
  git init -b main
  git config user.name "ocean88mm"
  git config user.email "ocean88mm@users.noreply.github.com"
  git remote add origin https://github.com/ocean88mm/Three-Outlook-Quiz.git
)

echo [2/5] 暂存所有文件...
git add .

echo [3/5] 提交变更...
git commit -m "Initial commit: Three-Outlook Quiz v1.0 (27 types + 14 dimensions, dual mode)" 2>nul
if errorlevel 1 (
  echo (没有需要提交的变更，跳过)
)

echo [4/5] 推送到 GitHub...
git push -u origin main
if errorlevel 1 (
  echo.
  echo [失败] push 失败。可能原因：
  echo   - 仓库还没在 GitHub 上创建，请先去 https://github.com/new 创建
  echo   - 第一次 push 需要登录授权，按提示用浏览器登录后再试一次
  echo.
  pause
  exit /b 1
)

echo.
echo [完成] 上传成功！
echo 仓库地址：https://github.com/ocean88mm/Three-Outlook-Quiz
echo Pages 部署后访问：https://ocean88mm.github.io/Three-Outlook-Quiz/
echo.
pause
