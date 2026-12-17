# ================================================
#  Push Nucsen repo to GitHub — one-click
#  Run in Trae Terminal or normal PowerShell
#  Location: C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01
# ================================================

$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

# 1. Point to the portable Git we downloaded
$gitDir = Join-Path $PWD ".tools\git\cmd"
if (-not (Test-Path (Join-Path $gitDir "git.exe"))) {
    Write-Host "[ERROR] Portable Git missing. Run install-git-and-init.ps1 first." -ForegroundColor Red
    exit 1
}
$env:PATH = "$gitDir;$PWD\.tools\git\mingw64\bin;" + $env:PATH

# 2. Quick sanity
Write-Host "Git version:" (git --version) -ForegroundColor Cyan
Write-Host "Repo state:" (git status --short | Measure-Object).Count "changed files" -ForegroundColor Cyan
git log --oneline -1

# 3. Ensure remote
$remote = git remote 2>$null
if ($LASTEXITCODE -ne 0 -or ($remote -notmatch "origin")) {
    Write-Host "Adding remote origin..." -ForegroundColor Yellow
    git remote add origin https://github.com/doner-lab/nucsen.git
} else {
    Write-Host "Remote origin already set." -ForegroundColor Green
}
git remote -v | Select-String origin

# 4. Push (force-with-lease is safe — won't overwrite if remote has new commits)
Write-Host ""
Write-Host ">>> PUSHING to GitHub (https://github.com/doner-lab/nucsen.git) <<<" -ForegroundColor Cyan

git push -u origin main --force-with-lease

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ SUCCESS!" -ForegroundColor Green
    Write-Host "   Visit: https://github.com/doner-lab/nucsen"
    Write-Host "   Enable Pages: repo Settings -> Pages -> main / root -> Save"
} else {
    Write-Host ""
    Write-Host "❌ Push failed. See errors above." -ForegroundColor Red
    Write-Host "   If asked for GitHub credentials, log in via browser or use a PAT token."
}
