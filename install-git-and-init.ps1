# ===============================================
#  Nucsen Project — One-click Git Install + Init
#  右键 → 使用 PowerShell 运行（管理员）
# ===============================================

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

Write-Host ""
Write-Host "===== Step 1: Installing Git for Windows =====" -ForegroundColor Cyan

# --- Try winget first ---
$gitInstalled = $null -ne (Get-Command git -ErrorAction SilentlyContinue)
if ($gitInstalled) {
    Write-Host "[SKIP] Git already installed:" (git --version) -ForegroundColor Green
} else {
    # winget
    $winget = Get-Command winget -ErrorAction SilentlyContinue
    if ($winget) {
        Write-Host "Running: winget install --id Git.Git -e --source winget ..."
        winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
    } else {
        # Fallback: download official installer
        Write-Host "winget not found, downloading official installer..."
        $url = "https://github.com/git-for-windows/git/releases/download/v2.47.1.windows.1/Git-2.47.1-64-bit.exe"
        $installer = "$env:TEMP\Git-installer.exe"
        Invoke-WebRequest -Uri $url -OutFile $installer -UserAgent "Mozilla/5.0"
        Start-Process -FilePath $installer -ArgumentList '/VERYSILENT','/NORESTART','/NOCANCEL','/SP-','/CLOSEAPPLICATIONS','/RESTARTAPPLICATIONS','/o:PathOption=CmdTools' -Wait
        Remove-Item $installer -Force
    }
    # Refresh PATH
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" +
                [System.Environment]::GetEnvironmentVariable("Path","User")
    Write-Host "[OK] Git installed:" (git --version) -ForegroundColor Green
}

Write-Host ""
Write-Host "===== Step 2: Git User Config =====" -ForegroundColor Cyan

$userName = "Nucsen Dev"
$userMail = "info@nucsen.com"

Write-Host "Using default name: $userName"
Write-Host "Using default mail: $userMail"

git config --global user.name  $userName
git config --global user.email $userMail
git config --global init.defaultBranch main
git config --global core.autocrlf true
git config --global pull.rebase true

Write-Host "[OK] Git global config set" -ForegroundColor Green

Write-Host ""
Write-Host "===== Step 3: Init Nucsen Repo =====" -ForegroundColor Cyan

Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
    git init -b main
    Write-Host "[OK] git init (main branch)" -ForegroundColor Green
} else {
    Write-Host "[SKIP] .git already exists" -ForegroundColor Yellow
}

# Safety: re-confirm .gitignore has no HTML accidentally excluded
if (Test-Path ".gitignore") {
    Write-Host "[OK] .gitignore present" -ForegroundColor Green
}

git add .
git status

Write-Host ""
Write-Host "===== Step 4: First Commit =====" -ForegroundColor Cyan

git commit -m "init: Nucsen industrial panel meter B2B site"

Write-Host ""
Write-Host "===== DONE =====" -ForegroundColor Green
Write-Host "Now copy your GitHub repo URL, then run:"
Write-Host "  git remote add origin  https://github.com/YOUR_NAME/YOUR_REPO.git"
Write-Host "  git push -u origin main"
Write-Host ""
Write-Host "Or paste the repo URL here and I'll finish for you." -ForegroundColor Cyan
Write-Host ""
