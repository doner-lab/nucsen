$enc = [System.Text.UTF8Encoding]::new($false)

# 从 products.html 取正版 block
$prd = [System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html", $enc)
$blockMatch = [regex]::Match($prd, '<li class="nav-item nav-products">[\s\S]*?</li>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
if (-not $blockMatch.Success) { Write-Output "FAIL: products.html block not found"; exit }
$newBlock = $blockMatch.Value
Write-Output "New block length: $($newBlock.Length)"
Write-Output "First 80: $($newBlock.Substring(0,80))"
Write-Output "Last 80: $($newBlock.Substring($newBlock.Length-80))"
Write-Output ""

# 批量替换
$files = @("index.html","about.html","contact.html","download.html")
foreach ($f in $files) {
  $p = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\$f"
  $h = [System.IO.File]::ReadAllText($p, $enc)
  $oldMatch = [regex]::Match($h, '<li class="nav-item nav-products">[\s\S]*?</li>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
  if (-not $oldMatch.Success) { Write-Output "SKIP $f - no nav-products block"; continue }
  if ($oldMatch.Value -eq $newBlock) { Write-Output "OK $f - already synced"; continue }
  $newH = $h.Substring(0, $oldMatch.Index) + $newBlock + $h.Substring($oldMatch.Index + $oldMatch.Length)
  [System.IO.File]::WriteAllText($p, $newH, $enc)
  Write-Output "OK $f - replaced ($($oldMatch.Value.Length) -> $($newBlock.Length))"
}
