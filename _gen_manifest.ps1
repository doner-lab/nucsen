$enc=[System.Text.UTF8Encoding]::new($false)
$hp=[System.IO.File]::ReadAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html",$enc)
$hp=$hp -replace '&amp;','&'
$re=[regex]'<a class="prod-card" href="([^"]+)"'
$anchors=$re.Matches($hp)
$result=@{}
foreach($a in $anchors){
  $href=$a.Groups[1].Value; if(-not $href.Contains('product-detail.html')){continue}
  $qs=$href.Split('?')[1]; $params=@{}
  foreach($p in $qs.Split('&')){ $kv=$p.Split('=',2); if($kv.Count -ge 2){$params[$kv[0]]=$kv[1]} }
  $uk=[System.Uri]::UnescapeDataString($params['uk']); if(-not $uk){continue}
  $m=$params['m']; $idx=$a.Index; $ai=$hp.LastIndexOf('<article ',$idx)
  $cat='unknown'; if($ai -ge 0){$cat=[regex]::Match($hp.Substring($ai,100),'id="(\w+)"').Groups[1].Value}
  $result[$uk]=@{
    key=$m
    title=[System.Uri]::UnescapeDataString($params['label'])
    pdf=[System.Uri]::UnescapeDataString($params['pdf'])
    img=[System.Uri]::UnescapeDataString($params['img'])
    category=$cat
  }
}
$json=$result | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText("C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\assets\js\products-manifest.json",$json,$enc)
Write-Output "52 unique keys in manifest."
Write-Output "Sample:"
$result.GetEnumerator() | Select-Object -First 5 | ForEach-Object {Write-Output "  $($_.Key) → m=$($_.Value.key) cat=$($_.Value.category)"}
Write-Output ""
Write-Output "Last 3:"
$result.GetEnumerator() | Select-Object -Last 3 | ForEach-Object {Write-Output "  $($_.Key) → m=$($_.Value.key) cat=$($_.Value.category)"}
