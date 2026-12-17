$enc=[System.Text.UTF8Encoding]::new($false)
$hp=[System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html",$enc)
$hp=$hp -replace '&amp;','&'

$hrefRe=[regex]'href="(product-detail\.html\?m=([^&]+)&label=([^&]+)&pdf=([^&]*)&img=([^&]*)")'
$ms=$hrefRe.Matches($hp)
Write-Output "Raw matches: $($ms.Count)"

$result = @{}
foreach($m in $ms){
  $key=$m.Groups[2].Value
  $label=[System.Uri]::UnescapeDataString($m.Groups[3].Value)
  $pdf=[System.Uri]::UnescapeDataString($m.Groups[4].Value)
  $img=[System.Uri]::UnescapeDataString($m.Groups[5].Value)
  if(-not $result.ContainsKey($key)){ $result[$key]=@{ title=$label; pdf=$pdf; img=$img; category='unknown' } }
}
Write-Output "Unique keys: $($result.Count)"

# 找分类
foreach($key in $result.Keys){
  $idx=0; $last=-1
  while(($i=$hp.IndexOf("m=$key&label=", $idx)) -ge 0){ $last=$i; $idx=$i+1 }
  if($last -lt 0){ continue }
  $ai=$hp.LastIndexOf('<article ', $last)
  if($ai -ge 0){
    $id=[regex]::Match($hp.Substring($ai,100),'id="(\w+)"').Groups[1].Value
    if($id){ $result[$key]['category']=$id }
  }
}

$json=$result | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\assets\js\products-manifest.json",$json,$enc)
Write-Output "Saved assets/js/products-manifest.json"

$result.GetEnumerator() | Group-Object {$_.Value.category} | Sort-Object Count -Descending | ForEach-Object { Write-Output "  $($_.Name): $($_.Count)" }
