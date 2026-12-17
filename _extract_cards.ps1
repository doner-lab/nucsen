$enc=[System.Text.UTF8Encoding]::new($false)
$prd=[System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html",$enc)

# 简化：直接找所有 <a class="prod-card" href="..."> 行
$hrefs = [regex]::Matches($prd,'<a class="prod-card" href="([^"]+)"',
  [System.Text.RegularExpressions.RegexOptions]::Singleline)
Write-Output "prod-card hrefs: $($hrefs.Count)"

$result = @()
$articleIds = [regex]::Matches($prd,'<article id="(\w+)"') | ForEach-Object { $_.Groups[1].Value }
Write-Output "Article sections: $($articleIds -join ', ')"

foreach ($m in $hrefs) {
  $href = $m.Groups[1].Value
  if ($href -match 'm=([^&]+)') { $key = $Matches[1] } else { continue }
  if ($href -match 'label=([^&]+)') { $label = [System.Uri]::UnescapeDataString($Matches[1]) } else { $label = '' }
  if ($href -match 'pdf=([^&]+)') { $pdf = [System.Uri]::UnescapeDataString($Matches[1]) } else { $pdf = '' }
  if ($href -match 'img=([^&]+)') { $img = [System.Uri]::UnescapeDataString($Matches[1]) } else { $img = '' }

  # 找分类：从 href 的位置往上找最近的 article id
  $pos = $m.Index
  $cat = 'unknown'
  foreach ($aid in $articleIds) {
    $idx = $prd.LastIndexOf("<article id=\"$aid\"", $pos)
    if ($idx -ge 0) { $cat = $aid; break }
  }

  # 找输入输出文本（在这个 <a> 标签内部）
  $cardStart = $pos
  $cardEnd = $prd.IndexOf('</a>', $cardStart)
  $cardHtml = if ($cardEnd -gt 0) { $prd.Substring($cardStart, $cardEnd - $cardStart + 4) } else { '' }

  $infos = [regex]::Matches($cardHtml,'class="prod-info"[^>]*>\s*([^<]+?)\s*<')
  $infoList = @()
  foreach ($info in $infos) { $infoList += $info.Groups[1].Value.Trim() }

  $prodModel = [regex]::Match($cardHtml,'class="prod-model"[^>]*>([^<]+)').Groups[1].Value.Trim()

  $result += [PSCustomObject]@{
    key = $key
    label = $label
    modelOnCard = $prodModel
    category = $cat
    inputField = if ($infoList.Count -ge 2) { $infoList[1] } else { '' }
    outputField = if ($infoList.Count -ge 3) { $infoList[2] } else { '' }
    img = $img
    pdf = $pdf
  }
}

Write-Output ""
Write-Output "Total extracted: $($result.Count)"
$clean = $result | Sort-Object key -Unique
Write-Output "After dedupe: $($clean.Count)"

# 导出
$json = $clean | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\_cards.json", $json, $enc)
Write-Output "Saved to _cards.json"

Write-Output ""
Write-Output "=== 预览前 5 ==="
$clean | Select-Object -First 5 | ForEach-Object { Write-Output "  $($_.key) [$($_.category)] $($_.label)" }
