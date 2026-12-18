# Nucsen 一键发布脚本
# 改完任何文件后双击运行：自动 commit + push → GitHub Pages
# v2 — 简洁版，智能识别改动

$ErrorActionPreference = "Continue"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

# 确保 git 在 PATH
$toolsGit = "$root\.tools\git\cmd\git.exe"
if(Test-Path $toolsGit){
  $env:PATH = "$root\.tools\git\cmd;$root\.tools\git\mingw64\bin;$root\.tools\git\usr\bin;" + $env:PATH
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  🚀 Nucsen 一键发布到 GitHub Pages" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. 检查 git 改动
$status = git status --porcelain 2>&1
$changed = ($status | Where-Object { $_ -notmatch '^\?\? _tmp/' -and $_ -notmatch '^\?\? \.trae-html-share-packages/' -and $_ -notmatch '^\.trae-html-share-packages/' })
if(-not $changed){
  Write-Host "✅ 没有需要提交的改动" -ForegroundColor DarkGreen
  Write-Host ""
  Write-Host "站点: https://doner-lab.github.io/nucsen/" -ForegroundColor Yellow
  Write-Host ""
  Read-Host "按回车退出"
  return
}

# 2. 显示改动
Write-Host "📋 检测到的改动:" -ForegroundColor White
git status --short 2>&1 | Where-Object { $_ -notmatch '^\?\? _tmp/' -and $_ -notmatch '^\?\? \.trae-html-share-packages/' } | ForEach-Object { Write-Host "   $_" }
Write-Host ""

# 3. 自动 add 所有（_tmp 和备份 zip 被 .gitignore 忽略了）
git add -A 2>&1 | Out-Null

# 4. 自动生成 commit message
$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
$firstChange = ($changed | Where-Object { $_ -match '^[MADR]' } | Select-Object -First 1)
if($firstChange -match 'html-tweaker'){
  $msg = "visual-tweaker 装修 ($ts)"
}elseif($firstChange -match '\.html'){
  $msg = "前端页面修改 ($ts)"
}elseif($firstChange -match '\.css'){
  $msg = "样式调整 ($ts)"
}else{
  $msg = "站点更新 ($ts)"
}

Write-Host "📝 Commit: $msg" -ForegroundColor Yellow
git commit -m $msg 2>&1 | Out-Null

# 5. Push
Write-Host ""
Write-Host "📤 推送到 GitHub..." -ForegroundColor Yellow
git push origin main 2>&1 | ForEach-Object { Write-Host "   $_" }

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ 发布完成！" -ForegroundColor Green
Write-Host "  等 30-60 秒 GitHub Pages 生效" -ForegroundColor Green
Write-Host "  站点: https://doner-lab.github.io/nucsen/" -ForegroundColor Yellow
Write-Host "  按 Ctrl+Shift+R 硬刷新看效果" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Read-Host "按回车退出"
