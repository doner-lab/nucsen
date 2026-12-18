@echo off
REM Nucsen deploy - CMD version (most reliable)
cd /d "%~dp0"
echo ========================================
echo   Nucsen - GitHub Pages Deploy
echo ========================================
echo.

REM Check for git
set PATH=%~dp0.tools\git\cmd;%~dp0.tools\git\mingw64\bin;%~dp0.tools\git\usr\bin;%PATH%

git status --porcelain 2>nul | findstr /v "_tmp" | findstr /v "trae-html-share"
if %errorlevel%==1 (
  echo No changes to deploy.
  goto end
)

echo.
echo Committing...
git add -A
git commit -m "site update (%date% %time%)"
echo.
echo Pushing to GitHub...
git push origin main
echo.

:end
echo.
echo ========================================
echo   DONE! Wait 30-60s, then Ctrl+Shift+R
echo   https://doner-lab.github.io/nucsen/
echo ========================================
pause
