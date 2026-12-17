# -*-*-*- 把侧边栏 12 个带图标的菜单注入 Products mega-menu -*-*-*-
$enc = [System.Text.UTF8Encoding]::new($false)

function Inject-MegaMenu {
  param([string]$Path, [string]$SidebarHtml)
  $html = [System.IO.File]::ReadAllText($Path, $enc)

  # 从侧边栏提取每个 prod-sidebar-link 的 图标 + 标签 + href（锚点已改成 products.html#xxx）
  $pattern = '<a href="(?<href>[^"]+)" class="prod-sidebar-link"[^>]*>\s*(?<span><span class="psi-icon"[\s\S]*?</span>)?\s*<span class="psi-label">(?<label>[^<]+)</span>'
  $mxs = [regex]::Matches($SidebarHtml, $pattern)

  $cats = @()
  foreach ($m in $mxs) {
    $cats += [pscustomobject]@{
      Href  = $m.Groups['href'].Value
      Icon  = $m.Groups['span'].Value  # <span class="psi-icon">...</span>
      Label = $m.Groups['label'].Value
    }
  }

  # 现在提取每个分类下面 prod-popover 里的产品链接（前 4 个即可）
  # 用正则找 href 对应的 popover 区域：
  # 先把 SidebarHtml 按 prod-sidebar-link 分块
  $blocks = [regex]::Split($SidebarHtml, '(?=<a href="products\.html#)')
  $catBlocks = @()
  foreach ($b in $blocks) {
    if ($b -match 'class="prod-sidebar-link"') {
      $catBlocks += $b
    }
  }

  $megaCols = @()
  for ($i = 0; $i -lt $cats.Count; $i++) {
    $c = $cats[$i]
    $block = if ($i -lt $catBlocks.Count) { $catBlocks[$i] } else { '' }

    # 提取 popover 里的产品链接（取前 4 个）
    $subLinks = [regex]::Matches($block, '<li><a href="product-detail\.html\?m=[^"]+">(?<txt>[^<]+)</a></li>')
    $subs = @()
    foreach ($s in $subLinks) {
      $subs += $s.Groups['txt'].Value
      if ($subs.Count -ge 4) { break }
    }

    $subHtml = ''
    if ($subs.Count -gt 0) {
      $subItems = ($subs | ForEach-Object {
        '<li><a href="' + $c.Href + '">' + $_ + '</a></li>'
      }) -join "`n"
      $subHtml = "<ul class=`"mega-sub space-y-1.5 mt-3 text-[13px] text-brand-mid`">$subItems</ul>"
    }

    $iconHtml = if ($c.Icon) { $c.Icon } else { '' }
    $megaCols += @"
      <div class="mega-cat-col">
        <a href="$($c.Href)" class="mega-heading mega-icon-link">
          <span class="mega-cat-icon">$iconHtml</span>
          <span>$($c.Label)</span>
        </a>
        $subHtml
      </div>
"@
  }

  $newMegaGrid = @"
                <div class="mega-cat-grid">
$($megaCols -join "`n")
                </div>
"@

  # 替换 Products mega-menu 的 grid grid-cols-4 部分
  $replacement = $html -replace '(?s)<!-- PRODUCTS MEGA[\s\S]*?<div class="mega-menu-body">\s*<div class="container-n py-8">\s*<div class="grid grid-cols-4 gap-6">[\s\S]*?</div>\s*</div>\s*</div>\s*</div>',
    ("<!-- PRODUCTS MEGA — with sidebar icons -->`n                <div class=`"mega-menu-body`">`n                  <div class=`"container-n py-8`">" + $newMegaGrid + "`n                  </div>`n                </div>")

  if ($replacement -eq $html) {
    Write-Error "Products mega-menu grid NOT replaced in $Path"
    return
  }

  [System.IO.File]::WriteAllText($Path, $replacement, $enc)
  Write-Output "OK: $Path — $($cats.Count) categories injected"
}

# 先读 products.html 的 aside
$productsPath = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html"
$detailPath   = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\product-detail.html"

$sidebarHtml = [regex]::Match(
  [System.IO.File]::ReadAllText($productsPath, $enc),
  '<aside>[\s\S]*?</aside>'
).Value

# 侧边栏里的 href="#xxx" 改成 products.html#xxx（已经是了，确认一下）
if ($sidebarHtml -notmatch 'href="products\.html#') {
  # 如果还是 #xxx，先改
  $sidebarHtml = $sidebarHtml -replace '(<aside>[\s\S]*?)href="#', '${1}href="products.html#'
}

Inject-MegaMenu -Path $productsPath -SidebarHtml $sidebarHtml
Inject-MegaMenu -Path $detailPath   -SidebarHtml $sidebarHtml

Write-Output "done"
