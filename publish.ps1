# Nucsen one-click deploy script
# Double-click publish.bat (or run: powershell -ExecutionPolicy Bypass -File publish.ps1)
# Auto-detect changes -> commit -> push -> GitHub Pages

$ErrorActionPreference = "Continue"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$gitExe = "$root\.tools\git\cmd\git.exe"
if(-not (Test-Path $gitExe)) { $gitExe = "git" }

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Nucsen -> GitHub Pages Deploy" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check changes (exclude noise)
$raw = & $gitExe status --porcelain 2>&1
$changed = @($raw | Where-Object {
  $_ -notmatch '^\?\? _tmp/' -and
  $_ -notmatch '^\?\? \.trae-html-share-packages/' -and
  $_ -notmatch '^\.trae-html-share-packages/'
})

if($changed.Count -eq 0){
  Write-Host "No changes to deploy." -ForegroundColor DarkGreen
  Write-Host ""
  Write-Host "Site: https://doner-lab.github.io/nucsen/" -ForegroundColor Yellow
  Write-Host ""
  Read-Host "Press Enter to exit"
  exit 0
}

# Show changes
Write-Host "Changed files:" -ForegroundColor White
$changed | ForEach-Object { Write-Host "   $_" }
Write-Host ""

# Stage all
& $gitExe add -A 2>&1 | Out-Null

# Auto commit message
$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
$first = $changed | Where-Object { $_ -match '^[MADR]' } | Select-Object -First 1
if($first -match 'html-tweaker'){ $msg = "visual-tweaker edit ($ts)" }
elseif($first -match '\.html'){ $msg = "page update ($ts)" }
elseif($first -match '\.css'){ $msg = "style update ($ts)" }
else{ $msg = "site update ($ts)" }

Write-Host "Commit: $msg" -ForegroundColor Yellow
& $gitExe commit -m $msg 2>&1 | Out-Null

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
& $gitExe push origin main 2>&1 | ForEach-Object { Write-Host "   $_" }

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DONE! Wait 30-60s for Pages." -ForegroundColor Green
Write-Host "  https://doner-lab.github.io/nucsen/" -ForegroundColor Yellow
Write-Host "  Ctrl+Shift+R to hard refresh" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Read-Host "Press Enter to exit"
