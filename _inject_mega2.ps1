# -*-*-*- 精准替换 Products mega-menu：用侧边栏的 12 个带图标类目 -*-*-*-
$enc = [System.Text.UTF8Encoding]::new($false)

# ===== Step 1: 从 products.html 提取侧边栏的 12 个 psi-icon + label =====
$productsPath = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html"
$detailPath   = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\product-detail.html"

$productsRaw = [System.IO.File]::ReadAllText($productsPath, $enc)

# 提取 aside 块
$asideStart = $productsRaw.IndexOf('<aside>')
$asideEnd   = $productsRaw.IndexOf('</aside>', $asideStart) + '</aside>'.Length
$asideBlock = $productsRaw.Substring($asideStart, $asideEnd - $asideStart)

# 把 aside 内 href="#xxx" 改成 products.html#xxx（mega-menu 里用 products.html 绝对锚点）
$asideForMega = $asideBlock -replace 'href="#', 'href="products.html#'

# 提取每个 sidebar-link 的 icon + label + href
$linkPattern = '<a href="(?<href>products\.html#[^"]+)" class="prod-sidebar-link"[^>]*>\s*(?<icon><span class="psi-icon"[\s\S]*?</span>)?\s*<span class="psi-label">(?<label>[^<]+)</span>'
$matches     = [regex]::Matches($asideForMega, $linkPattern)
Write-Output "Found $($matches.Count) sidebar links"

# ===== Step 2: 生成新的 mega-menu 类目 grid =====
# 12 个分类 → 3 列 × 4 行
$cols = @(@(), @(), @())
for ($i = 0; $i -lt $matches.Count; $i++) { $cols[$i % 3] += $matches[$i] }

function New-ColHtml($colMatches) {
  $rows = @()
  foreach ($m in $colMatches) {
    $icon  = $m.Groups['icon'].Value
    $href  = $m.Groups['href'].Value
    $label = $m.Groups['label'].Value
    $rows += @"
                      <div>
                        <a href="$href" class="mega-heading mega-with-icon">
                          <span class="mega-ic">$icon</span>$label
                        </a>
                      </div>
"@
  }
  return ($rows -join "`n")
}

$col1 = New-ColHtml $cols[0]
$col2 = New-ColHtml $cols[1]
$col3 = New-ColHtml $cols[2]

$newMegaBlock = @"
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-8">
                    <div class="mega-3col">
$col1
$col2
$col3
                    </div>
                  </div>
                </div>
              </div>
"@

# ===== Step 3: 精准替换每个文件里的 Products mega-menu =====
function Replace-ProductsMegaMenu($path) {
  $raw = [System.IO.File]::ReadAllText($path, $enc)

  # Products mega-menu 起始: <a class="nav-trigger" href="products.html">Products
  # Products mega-menu 结束: </div> <!-- next nav-item --> 或紧随其后的导航项前
  # 策略：找 "class="nav-trigger" href="products.html"" 所在的 nav-item，
  # 然后用 Products mega-menu 的 <div class="mega-menu">...</div> 替换。

  # 定位 Products mega-menu 的 <div class="mega-menu">
  $triggerIdx = $raw.IndexOf('class="nav-trigger" href="products.html">Products')
  if ($triggerIdx -lt 0) { Write-Error "$path: Products trigger not found"; return }

  # 从 trigger 往后找 Products 的 <div class="mega-menu"> 开始
  $megaStart = $raw.IndexOf('<div class="mega-menu">', $triggerIdx)
  # 然后找这个 mega-menu 的结束 —— 即下一个 </div> 后紧邻其他 nav-item
  # 简单方法：找 trigger + 10000 chars 内的下一个 nav-item 的 <li class="nav-item">
  $nextNavItemIdx = $raw.IndexOf('<li class="nav-item"', $triggerIdx + 500)
  if ($nextNavItemIdx -lt 0) { Write-Error "$path: next nav-item not found"; return }

  # 找 mega-menu 的起始 div 位置（在 trigger 和 next nav-item 之间）
  $sectionStart = $raw.LastIndexOf('<li class="nav-item">', $nextNavItemIdx - 1) + '<li class="nav-item">'.Length
  # 其实我们要替换的是 Products nav-item 的整个内容（从 <li class="nav-item"> 开始到下一个 <li class="nav-item"> 之前）
  # 更精确：取 trigger 前的 li 标签开始
  $liStart = $raw.LastIndexOf('<li class="nav-item">', $triggerIdx)
  if ($liStart -lt 0) { Write-Error "$path: li start not found"; return }

  # Products nav-item 的结构：
  # <li class="nav-item">
  #   <a class="nav-trigger" href="products.html">Products<span class="nav-arrow">▾</span></a>
  #   <div class="mega-menu">
  #     <div class="mega-menu-body">
  #       ...
  #     </div>
  #   </div>
  # </li>
  #
  # 替换策略：把整个 Products nav-item 替换成带新 mega-menu 的版本

  # 取到下一个 li 开始之前
  $oldBlock = $raw.Substring($liStart, $nextNavItemIdx - $liStart)

  # 生成新的 Products nav-item
  $triggerInner = 'Products<span class="nav-arrow">▾</span>'
  $newBlock = "            <li class=`"nav-item`">`n              <a class=`"nav-trigger`" href=`"products.html`">$triggerInner</a>`n$($newMegaBlock.TrimStart())`n            </li>"

  $newRaw = $raw.Replace($oldBlock, $newBlock)
  if ($newRaw -eq $raw) { Write-Error "$path: no replacement made"; return }

  [System.IO.File]::WriteAllText($path, $newRaw, $enc)
  Write-Output "OK: $path"
}

Replace-ProductsMegaMenu -Path $productsPath
Replace-ProductsMegaMenu -Path $detailPath
Write-Output "All done"
