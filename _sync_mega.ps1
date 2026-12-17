$enc = [System.Text.UTF8Encoding]::new($false)
$newBlock = [System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\_new_mega.txt", $enc)

$files = @("index.html","about.html","contact.html","download.html","404.html")

foreach ($f in $files) {
  $p = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\$f"
  if (-not (Test-Path $p)) { Write-Output "SKIP $f"; continue }
  $h = [System.IO.File]::ReadAllText($p, $enc)
  
  # 找到 Products trigger
  $triggerMatch = [regex]::Match($h, '<a class="nav-trigger"[^>]*href="products\.html"[^>]*>Products')
  if (-not $triggerMatch.Success) { Write-Output "SKIP $f - no Products trigger"; continue }
  
  # 找 trigger 之后的第一个 mega-menu div
  $mmStart = $h.IndexOf('<div class="mega-menu">', $triggerMatch.Index)
  if ($mmStart -lt 0) { Write-Output "SKIP $f - no mega-menu after trigger"; continue }
  
  # 深度匹配找闭合
  $depth = 0; $pos = $mmStart; $mmEnd = -1
  while ($pos -lt $h.Length) {
    if ($h.Substring($pos,5) -eq '<div ') { $depth++ }
    elseif ($h.Substring($pos,6) -eq '</div>') { $depth--; if ($depth -eq 0) { $mmEnd = $pos + 6; break } }
    $pos++
  }
  
  if ($mmEnd -lt 0) { Write-Output "FAIL $f - no closing tag"; continue }
  
  $oldBlock = $h.Substring($mmStart, $mmEnd - $mmStart)
  if ($oldBlock.Length -eq $newBlock.Length -and $oldBlock -eq $newBlock) {
    Write-Output "OK $f - already synced"; continue
  }
  
  $newH = $h.Substring(0, $mmStart) + $newBlock + $h.Substring($mmEnd)
  [System.IO.File]::WriteAllText($p, $newH, $enc)
  Write-Output "OK $f - replaced old ($($oldBlock.Length) chars) → new ($($newBlock.Length) chars)"
}

# 清理临时文件
Remove-Item "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\_new_mega.txt" -ErrorAction SilentlyContinue
