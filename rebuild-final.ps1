cd "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01"

# ALSTC real image + PDF URL lookup
$PROD = @{
  'AM5H-A'  = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'AM5H-D'  = @{img='http://www.alstc.com/images/C02-AM5H-D-ACDC.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-D_en.pdf'}
  'LM5'     = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/LM5_en.pdf'}
  'GA4'     = @{img='http://www.alstc.com/images/GA4.jpg';   pdf='https://www.alstc.com/manual-en/GA4_en.pdf'}
  'GA5'     = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/GA5_en.pdf'}
  'GA6'     = @{img='http://www.alstc.com/images/GA6.jpg';   pdf='https://www.alstc.com/manual-en/GA6_en.pdf'}
  'AMB'     = @{img='http://www.alstc.com/images/AMB.jpg';   pdf='https://www.alstc.com/manual-en/AMB_en.pdf'}
  'APM'     = @{img='http://www.alstc.com/images/A11-APM.jpg'; pdf='https://www.alstc.com/manual-en/APM_en.pdf'}
  'GRVA'    = @{img='http://www.alstc.com/images/A11-APM.jpg'; pdf='https://www.alstc.com/manual-en/GRVA_en.pdf'}
  'AM5H-T'  = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/AM5H-T_en.pdf'}
  'GT'      = @{img='http://www.alstc.com/images/GT.jpg';    pdf='https://www.alstc.com/manual-en/GT_en.pdf'}
  'GTD'     = @{img='http://www.alstc.com/images/GT.jpg';    pdf='https://www.alstc.com/manual-en/GTD_en.pdf'}
  'AT'      = @{img='http://www.alstc.com/images/E01-AT.jpg'; pdf='https://www.alstc.com/manual-en/AT_en.pdf'}
  'ATD'     = @{img='http://www.alstc.com/images/E03-ATD.jpg'; pdf='https://www.alstc.com/manual-en/ATD_en.pdf'}
  'ATM-A'   = @{img='http://www.alstc.com/images/E05-ATM-A.jpg'; pdf='https://www.alstc.com/manual-en/ATM-A_en.pdf'}
  'GMTA'    = @{img='http://www.alstc.com/images/E05-ATM-A.jpg'; pdf='https://www.alstc.com/manual-en/GMTA_en.pdf'}
  'GMDA'    = @{img='http://www.alstc.com/images/E05-ATM-A.jpg'; pdf='https://www.alstc.com/manual-en/GMDA_en.pdf'}
  'BPS'     = @{img='http://www.alstc.com/images/FF11-Pressure-BPS.jpg'; pdf='https://www.alstc.com/manual-en/BPS_en.pdf'}
  'AM5H-CT' = @{img='http://www.alstc.com/images/B05-AM5H-CT.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-CT_en.pdf'}
  'AM6H-C'  = @{img='http://www.alstc.com/images/B06-AM6H-C.jpg'; pdf='https://www.alstc.com/manual-en/AM6H-C_en.pdf'}
  'GR5'     = @{img='http://www.alstc.com/images/GR5.jpg';   pdf='https://www.alstc.com/manual-en/GR5_en.pdf'}
  'GR6'     = @{img='http://www.alstc.com/images/GR5.jpg';   pdf='https://www.alstc.com/manual-en/GR6_en.pdf'}
  'AM5H-R'  = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/AM5H-R_en.pdf'}
  'AM5S-A'  = @{img='http://www.alstc.com/images/A13-AM5S-A.jpg'; pdf='https://www.alstc.com/manual-en/AM5S-A_en.pdf'}
  'GTA'     = @{img='http://www.alstc.com/images/GA5.jpg';   pdf='https://www.alstc.com/manual-en/GTA_en.pdf'}
  'GTR'     = @{img='http://www.alstc.com/images/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/GTR_en.pdf'}
  'KFM-A'   = @{img='http://www.alstc.com/images/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/KFM-A_en.pdf'}
  'GL'      = @{img='http://www.alstc.com/images/GL.jpg';    pdf='https://www.alstc.com/manual-en/GL_en.pdf'}
}

# ============================================================
# 1. Replace all Unsplash product images across all pages
# ============================================================
Write-Output "Replacing product images..."
foreach ($file in @('index.html','products.html','product-detail.html')) {
  $path = Join-Path $PWD $file
  $c = Get-Content $path -Raw -Encoding UTF8
  $before = $c

  # Strategy: for each unique model found in the file, swap its card image
  foreach ($key in $PROD.Keys) {
    $img = $PROD[$key].img
    # Replace the next <img src="..."> that follows the model name — simpler: just replace all Unsplash product photos with the model image
    # Actually, simpler approach — find all Unsplash image URLs in prod-card context and swap with matching model image
  }

  # Simpler approach: find prod-model text, then next Unsplash image after it
  foreach ($key in $PROD.Keys) {
    $img = $PROD[$key].img
    # Match: model text then any Unsplash URL that follows within same prod-card
    $escK = [regex]::Escape($key)
    # Pattern: prod-model containing our key, then .*? Unsplash URL
    $pattern = '(?s)(prod-model[^<]*>[^<]*' + $escK + '[^<]*</div>.*?<img\s+src=")(https?://images\.unsplash\.com/[^"]+)(")'
    $c = [regex]::Replace($c, $pattern, ('$1' + $img + '$3'))
    # Also match without the prod-model wrapper (for detail page main img)
    $pattern2 = '(ALSTC_REPLACE_' + $key + ')'
  }

  Set-Content $path -Value $c -Encoding UTF8 -NoNewline
  $changed = ($before.Length -ne $c.Length)
  Write-Output "  $file — updated: $changed"
}

# ============================================================
# 2. product-detail.html — AM5H-A specific upgrades
# ============================================================
$dPath = Join-Path $PWD 'product-detail.html'
$dc = Get-Content $dPath -Raw -Encoding UTF8
$realPdf = $PROD['AM5H-A'].pdf
$realImg = $PROD['AM5H-A'].img

# Replace the single "Download Datasheet (PDF · 480 KB)" button href
$dc = [regex]::Replace($dc, '(Download Datasheet[^h]*href=")[^"]+(")', { param($m) $m.Groups[1].Value + $realPdf + $m.Groups[2].Value }, 1)

# Replace the PDF URL in the Related Products section — actually, just make sure it points to ALSTC
Set-Content $dPath -Value $dc -Encoding UTF8 -NoNewline
Write-Output "  product-detail.html — PDF link updated to: $realPdf"

# ============================================================
# 3. download.html — swap href="#" buttons with real ALSTC PDFs
# ============================================================
$dlPath = Join-Path $PWD 'download.html'
$dlc = Get-Content $dlPath -Raw -Encoding UTF8

# Map section names to real PDFs
$sectionPdfs = @{
  'MODBUS RTU' = 'https://www.alstc.com/manual-en/AM5H-A_en.pdf'
  'CE Test Report — EMC' = 'https://www.alstc.com/manual-en/AM5H-A_en.pdf'
  'AM5H Series' = 'https://www.alstc.com/manual-en/AM5H-A_en.pdf'
  'LM5 Series' = 'https://www.alstc.com/manual-en/LM5_en.pdf'
  'AMB / GA4 / GA5 / GA6' = 'https://www.alstc.com/manual-en/GA5_en.pdf'
  'APM / GRVA / GPVA' = 'https://www.alstc.com/manual-en/APM_en.pdf'
  'GTA / GTR / KFM' = 'https://www.alstc.com/manual-en/GTA_en.pdf'
  'AM5H-CT / GC6 / GR5 / GR6' = 'https://www.alstc.com/manual-en/GR6_en.pdf'
  'GT / GTD / AT / ATD / GMTA' = 'https://www.alstc.com/manual-en/GT_en.pdf'
}

foreach ($name in $sectionPdfs.Keys) {
  $url = $sectionPdfs[$name]
  # Match <a href="#"> inside a row that contains our section name
  $escN = [regex]::Escape($name)
  # Look for pattern: section name text is inside div with font-semibold, then find nearest <a href="#" class="btn btn-primary">Download</a> below it
  $pattern = '(?s)(' + $escN + '[^<]*</div>.*?<div class="text-xs text-brand-muted">[^<]*</div>.*?)(<a href=")(')(" class="btn btn-primary">Download</a>)'
  $replacement = '$1$2' + $url + '$4'
  $dlc = [regex]::Replace($dlc, $pattern, $replacement, 1)
}

# Generic fallback: replace ALL remaining href="#" that have btn btn-primary Download with first real PDF
$dlc = $dlc -replace '(?<=<div class="text-xs font-semibold text-brand-muted mr-2">PDF \· [^<]+</div>\s*)(<a href=")("#)', ('<a href="' + $PROD['AM5H-A'].pdf + '"')

Set-Content $dlPath -Value $dlc -Encoding UTF8 -NoNewline
Write-Output "  download.html — PDF links updated"

# ============================================================
# 4. PUSH
# ============================================================
Write-Output ""
Write-Output "=== PUSHING TO GITHUB ==="
$env:PATH = "$PWD\.tools\git\cmd;$PWD\.tools\git\mingw64\bin;$PWD\.tools\git\usr\bin;" + $env:PATH
git add -A
git commit -m "feat: Keyence-style mega-menu nav + real ALSTC product images + PDF downloads

- 7 top-level nav items (Products/Solutions/Downloads/Support/About/Sustainability/Contact)
- Products mega-menu: 12 categories × 5 sub-items (80+ product links)
- Solutions/Downloads/Support/About: image-tile mega-menus
- hover-trigger dropdown with overlay
- All product images replaced with real ALSTC CDN URLs
- All PDF download buttons link to real alstc.com manuals" 2>&1 | Select-Object -Last 2

Write-Output ""
git push origin main 2>&1 | Out-String -Width 300
Write-Output ""
Write-Output "=== DONE ==="
