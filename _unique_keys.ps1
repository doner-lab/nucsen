$enc=[System.Text.UTF8Encoding]::new($false)
$hp=[System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html",$enc)
# 保留原始 backup
[System.IO.File]::WriteAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html.bak",$hp,$enc)
$hp=$hp -replace '&amp;','&'

$re=[regex]'<a class="prod-card" href="([^"]+)"'
$anchors=$re.Matches($hp)
$i=0
foreach($a in $anchors){
  $href=$a.Groups[1].Value; if(-not $href.Contains('product-detail.html')){continue}
  $i++
  $qs=$href.Split('?')[1]
  $m=[regex]::Match($qs,'m=([^&]+)').Groups[1].Value
  $idx=$a.Index; $ai=$hp.LastIndexOf('<article ',$idx)
  $cat='unknown'; if($ai -ge 0){$cat=[regex]::Match($hp.Substring($ai,100),'id="(\w+)"').Groups[1].Value}
  # 唯一 key: 序号_分类_型号
  $uk = "{0:D2}_{1}_{2}" -f $i, $cat, $m
  $newHref = $href + "&uk=" + [System.Uri]::EscapeDataString($uk)
  # 在原字符串里替换
  $oldAnchor = $a.Value
  $newAnchor = $oldAnchor.Replace($href, $newHref)
  $hp = $hp.Substring(0,$a.Index) + $newAnchor + $hp.Substring($a.Index + $a.Length)
}

# 恢复 &
$hp=$hp -replace '&','&'
[System.IO.File]::WriteAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html",$hp,$enc)
Write-Output "Done. Modified $i anchors."
Write-Output ""
Write-Output "Preview first 3:"
$anchors2=[regex]::Matches($hp,'<a class="prod-card" href="([^"]+)"') | Select-Object -First 3
foreach($a in $anchors2){Write-Output "  $($a.Groups[1].Value)"}
