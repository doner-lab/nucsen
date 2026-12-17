cd "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01"

# ============================================
# Step 1: Replace old sidebar CSS with new popover CSS
# ============================================
Write-Output "=== Step 1: CSS ==="

$css = @'

/* ============================================
   Products Page — Hover-Popover Sidebar
   Keyence-style left menu + right pop panels
   ============================================ */

.prod-layout {
  display: flex;
  gap: 0;
  align-items: flex-start;
  position: relative;
}

/* ===== LEFT SIDEBAR ===== */
.prod-sidebar {
  width: 260px;
  flex-shrink: 0;
  position: sticky;
  top: 80px;
  height: calc(100vh - 100px);
  overflow-y: auto;
  overflow-x: visible;   /* allow popover to overflow */
  border-right: 1px solid var(--brand-line);
  background: #fff;
  padding-right: 0;
  scrollbar-width: thin;
  list-style: none;
}
.prod-sidebar::-webkit-scrollbar { width: 6px; }
.prod-sidebar::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }

.prod-sidebar-item {
  position: relative;
}

.prod-sidebar-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 13px 16px;
  font-weight: 700;
  font-size: 14px;
  color: var(--brand-charcoal);
  text-decoration: none;
  border-left: 3px solid transparent;
  border-bottom: 1px solid var(--brand-line);
  transition: all .12s ease;
  cursor: pointer;
  white-space: nowrap;
}
.prod-sidebar-link:hover {
  background: var(--brand-soft);
  color: var(--brand-red);
  border-left-color: var(--brand-red);
}
.prod-sidebar-link .item-arrow {
  font-size: 12px;
  color: var(--brand-muted);
  transition: transform .15s;
}
.prod-sidebar-item:hover .prod-sidebar-link .item-arrow {
  color: var(--brand-red);
  transform: translateX(2px);
}

/* ===== POPOVER PANEL ===== */
.prod-popover {
  position: absolute;
  left: 100%;
  top: 0;
  width: 420px;
  background: #fff;
  border: 1px solid var(--brand-line);
  border-radius: 2px;
  box-shadow: 0 12px 32px rgba(0,0,0,.12), 0 2px 6px rgba(0,0,0,.06);
  z-index: 100;
  opacity: 0;
  visibility: hidden;
  transform: translateX(-8px);
  transition: opacity .18s ease, transform .18s ease, visibility .18s;
  padding: 0;
  pointer-events: none;
}
.prod-sidebar-item:hover .prod-popover,
.prod-popover:hover {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
  pointer-events: auto;
}

/* Arrow pointer */
.prod-popover::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 20px;
  width: 12px;
  height: 12px;
  background: #fff;
  border-left: 1px solid var(--brand-line);
  border-top: 1px solid var(--brand-line);
  transform: rotate(-45deg);
}

/* Popover sections */
.popover-section { padding: 18px 20px 20px; }
.popover-section + .popover-section { border-top: 1px solid var(--brand-line); }

.popover-title {
  font-weight: 800;
  font-size: 15px;
  color: var(--brand-charcoal);
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--brand-red);
  display: inline-block;
}

.popover-subtitle {
  font-weight: 700;
  font-size: 12px;
  color: var(--brand-muted);
  text-transform: uppercase;
  letter-spacing: .06em;
  margin: 10px 0 6px;
}

.popover-list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 12px;
}
.popover-list li { margin: 0; }
.popover-list a {
  display: block;
  padding: 7px 10px;
  font-size: 13px;
  color: var(--brand-mid);
  text-decoration: none;
  border-left: 2px solid transparent;
  transition: all .12s;
  line-height: 1.4;
  border-radius: 1px;
}
.popover-list a:hover {
  background: var(--brand-soft);
  color: var(--brand-red);
  border-left-color: var(--brand-red);
  padding-left: 14px;
}

/* Overview banner inside popover */
.popover-overview {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background: var(--brand-soft);
  border-bottom: 1px solid var(--brand-line);
  font-weight: 700;
  font-size: 13px;
  color: var(--brand-charcoal);
  text-decoration: none;
  transition: background .12s;
}
.popover-overview:hover { background: #F0F0F0; color: var(--brand-red); }
.popover-overview .ov-arrow { color: var(--brand-muted); font-size: 14px; }

/* ===== RIGHT CONTENT AREA ===== */
.prod-content {
  flex: 1;
  min-width: 0;
  padding-left: 48px;
}

/* ===== MOBILE ===== */
@media (max-width: 968px) {
  .prod-layout { flex-direction: column; }
  .prod-sidebar {
    position: static;
    width: 100%;
    height: auto;
    max-height: none;
    border-right: none;
    border-bottom: 1px solid var(--brand-line);
  }
  .prod-popover {
    position: static;
    width: 100%;
    border: none;
    box-shadow: none;
    border-radius: 0;
    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
    display: none;
  }
  .prod-sidebar-item.open .prod-popover { display: block; }
  .prod-popover::before { display: none; }
  .prod-content { padding-left: 0; }
}
'@

# Replace the old sidebar CSS block — find first occurrence of "Products Page — Left Sidebar Navigation" and replace until the next major section
$c = Get-Content "assets\css\style.css" -Raw -Encoding UTF8
$pattern = '(?s)/\* ={10,}\s*\n\s*Products Page.*?@media \(max-width: 968px\) \{[\s\S]*?\}\s*\}\s*\}'
if ($c -match [regex]::Escape("Products Page — Left Sidebar Navigation")) {
  $c = [regex]::Replace($c, $pattern, $css)
  Write-Output "  ✓ Replaced old sidebar CSS block"
} else {
  # Just append
  $c = $c + $css
  Write-Output "  ✓ Appended new CSS (old not found)"
}
Set-Content "assets\css\style.css" -Value $c -Encoding UTF8 -NoNewline

# ============================================
# Step 2: Replace old sidebar HTML
# ============================================
Write-Output "=== Step 2: HTML Sidebar ==="

# Mapping for all 9 groups — model → real image + real ALSTC PDF
$MODEL = @{
  'AMB'    = @{img='assets/images/products/AMB.jpg'; pdf='https://www.alstc.com/manual-en/AMB_en.pdf'}
  'GA4'    = @{img='assets/images/products/GA4.jpg'; pdf='https://www.alstc.com/manual-en/GA4_en.pdf'}
  'GA5'    = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/GA5_en.pdf'}
  'GA6'    = @{img='assets/images/products/GA6.jpg'; pdf='https://www.alstc.com/manual-en/GA6_en.pdf'}
  'AM5H-A' = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'AM5H-B' = @{img='assets/images/products/C02-AM5H-D-ACDC.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-D_en.pdf'}
  'LM5'    = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/LM5_en.pdf'}
  'AM5S-A' = @{img='assets/images/products/A13-AM5S-A.jpg'; pdf='https://www.alstc.com/manual-en/AM5S-A_en.pdf'}
  'APM'    = @{img='assets/images/products/A11-APM.jpg'; pdf='https://www.alstc.com/manual-en/APM_en.pdf'}
  'AM5P-W' = @{img='assets/images/products/A07-AM5P-Watt.jpg'; pdf='https://www.alstc.com/manual-en/AM5P-W_en.pdf'}
  'AM5P-F' = @{img='assets/images/products/A09-AM5P-F.jpg'; pdf='https://www.alstc.com/manual-en/AM5P-F_en.pdf'}
  'GRVA'   = @{img='assets/images/products/A11-APM.jpg'; pdf='https://www.alstc.com/manual-en/APM_en.pdf'}
  'GPVA'   = @{img='assets/images/products/A11-APM.jpg'; pdf='https://www.alstc.com/manual-en/APM_en.pdf'}
  'AM5H-T' = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'AM5H-DD'= @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-D_en.pdf'}
  'LM5-T'  = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/LM5_en.pdf'}
  'BPS'    = @{img='assets/images/products/FF11-Pressure-BPS.jpg'; pdf='https://www.alstc.com/manual-en/BPS_en.pdf'}
  'GTA'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/GTA_en.pdf'}
  'KFM'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'KFS'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/AM5S-A_en.pdf'}
  'GAH'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/GTA_en.pdf'}
  'GFS'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/BPS_en.pdf'}
  'AM5H-CT'= @{img='assets/images/products/B05-AM5H-CT.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-CT_en.pdf'}
  'GC6'    = @{img='assets/images/products/B06-AM6H-C.jpg'; pdf='https://www.alstc.com/manual-en/AM6H-C_en.pdf'}
  'GR5'    = @{img='assets/images/products/GR5.jpg'; pdf='https://www.alstc.com/manual-en/GR5_en.pdf'}
  'GR6'    = @{img='assets/images/products/GR5.jpg'; pdf='https://www.alstc.com/manual-en/GR6_en.pdf'}
  'GL'     = @{img='assets/images/products/GL.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-CT_en.pdf'}
  'GBMC'   = @{img='assets/images/products/GR5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-CT_en.pdf'}
  'GT'     = @{img='assets/images/products/GT.jpg'; pdf='https://www.alstc.com/manual-en/GT_en.pdf'}
  'AT'     = @{img='assets/images/products/E01-AT.jpg'; pdf='https://www.alstc.com/manual-en/AT_en.pdf'}
  'ATM-A'  = @{img='assets/images/products/E05-ATM-A.jpg'; pdf='https://www.alstc.com/manual-en/ATM-A_en.pdf'}
  'KFT'    = @{img='assets/images/products/D01-AM5H-F.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'AM5H-S' = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'AM5H-S01'= @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
  'GMTS'   = @{img='assets/images/products/GA5.jpg'; pdf='https://www.alstc.com/manual-en/AM5H-A_en.pdf'}
}

# Helper function to generate product link entry
function ProdLink($model, $label) {
  $m = $MODEL[$model]
  if (-not $m) { $m = $MODEL['AM5H-A'] }
  return "<li><a href=`"product-detail.html?m=$model&label=$([uri]::EscapeDataString($label))&pdf=$([uri]::EscapeDataString($m.pdf))&img=$([uri]::EscapeDataString($m.img))`" target=`"_self`">$label</a></li>"
}

# Generate the full sidebar list
$sb = @"
    <aside>
      <ul class="prod-sidebar" data-prod-sidebar>
"@

# 9 groups — each: sidebar trigger + popover panel

# Group 1: Voltage / Current
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#vi" class="prod-sidebar-link" data-scroll="vi">
            Voltage / Current Meters<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#vi" class="popover-overview" data-scroll="vi">
              <span>View All Voltage / Current Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Voltage / Current Meters</div>
              <div class="popover-subtitle">Basic Indicators</div>
              <ul class="popover-list">
$(ProdLink 'AMB' 'AMB-A · 4-digit Basic')
$(ProdLink 'GA4' 'GA4 · 4-digit Panel')
$(ProdLink 'GA5' 'GA5 · 5-digit Panel')
$(ProdLink 'GA6' 'GA6 · 6-digit Panel')
              </ul>
              <div class="popover-subtitle">Programmable Controllers</div>
              <ul class="popover-list">
$(ProdLink 'AM5H-A' 'AM5H-A · V/I Controller')
$(ProdLink 'AM5H-B' 'AM5H-BA/BD · Dual-Input')
$(ProdLink 'LM5' 'LM5 · Industrial 5-Alarm')
$(ProdLink 'AM5S-A' 'AM5S-A · 24×48 Compact')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 2: Power
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#power" class="prod-sidebar-link" data-scroll="power">
            Power / Multi-Function<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#power" class="popover-overview" data-scroll="power">
              <span>View All Power Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Power / Multi-Function</div>
              <div class="popover-subtitle">Multi-Function Panel</div>
              <ul class="popover-list">
$(ProdLink 'APM' 'APM · 96×96 3-Phase')
$(ProdLink 'GPVA' 'GPVA · 3-Input DC')
$(ProdLink 'GRVA' 'GRVA · V/I Protection Relay')
              </ul>
              <div class="popover-subtitle">Watt / VAR / PF Controllers</div>
              <ul class="popover-list">
$(ProdLink 'AM5P-W' 'AM5P-W · 4½-digit Watt')
$(ProdLink 'AM5P-W' 'AM5P-V · VAR Controller')
$(ProdLink 'AM5P-W' 'AM5P-C · Power Factor')
$(ProdLink 'AM5P-F' 'AM5P-FW · 10-digit Watt-Hour')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 3: Temperature
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#temp" class="prod-sidebar-link" data-scroll="temp">
            Temperature Controllers<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#temp" class="popover-overview" data-scroll="temp">
              <span>View All Temp Controllers</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Temperature Controllers</div>
              <div class="popover-subtitle">PT-100 RTD Input</div>
              <ul class="popover-list">
$(ProdLink 'AM5H-A' 'AM5H-A-T · PT-100 Controller')
$(ProdLink 'AM5S-A' 'AM5S-A-T · 24×48 Compact')
$(ProdLink 'LM5-T' 'LM5-T · Industrial 5-Alarm')
$(ProdLink 'AM5H-DD' 'AM5H-DD · Temp/Humidity')
              </ul>
              <div class="popover-subtitle">Thermocouple Input</div>
              <ul class="popover-list">
$(ProdLink 'AM5H-T' 'AM5H-T · TC B/E/J/K/R/S/T')
$(ProdLink 'AM5H-A' 'AM5H-A-2 · Thermocouple')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 4: Pressure
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#press" class="prod-sidebar-link" data-scroll="press">
            Pressure / Vacuum<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#press" class="popover-overview" data-scroll="press">
              <span>View All Pressure Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Pressure / Vacuum Controllers</div>
              <div class="popover-subtitle">Panel Controllers</div>
              <ul class="popover-list">
$(ProdLink 'GA4' 'GA4-2 · 4-digit Pressure')
$(ProdLink 'GA5' 'GA5-2 · 5-digit Pressure')
$(ProdLink 'AM5H-A' 'AM5H-A-2 · Pressure Controller')
$(ProdLink 'AM5H-B' 'AM5H-BD/DD · Dual-Input')
$(ProdLink 'LM5' 'LM5-2 · Industrial 5-Alarm')
$(ProdLink 'AM5S-A' 'AM5S-A-2 · 24×48 Compact')
              </ul>
              <div class="popover-subtitle">Pressure Transmitters</div>
              <ul class="popover-list">
$(ProdLink 'BPS' 'BPS · -1~250 bar · 4-20mA')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 5: Flow
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#flow" class="prod-sidebar-link" data-scroll="flow">
            Flow / Totalizers<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#flow" class="popover-overview" data-scroll="flow">
              <span>View All Flow Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Flow Totalizers &amp; Amp-Hour</div>
              <div class="popover-subtitle">10-Digit Totalizers</div>
              <ul class="popover-list">
$(ProdLink 'GTA' 'GTA · 10-digit Pulse/Analog')
$(ProdLink 'GTA' 'GTR · 10-digit with RS-485')
$(ProdLink 'GTA' 'KFM-CT · 10-digit Batch')
              </ul>
              <div class="popover-subtitle">5-Digit Indicators &amp; Sensors</div>
              <ul class="popover-list">
$(ProdLink 'KFM' 'KFM-A · Analog Flow')
$(ProdLink 'KFM' 'KFM-R · Pulse Flow')
$(ProdLink 'KFS' 'KFS · 24×48 Compact')
$(ProdLink 'GAH' 'GAH · Amp-Hour Controller')
$(ProdLink 'GFS' 'GFS · Impeller Flow Sensor')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 6: Counters / RPM
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#counter" class="prod-sidebar-link" data-scroll="counter">
            Counters / RPM / Freq<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#counter" class="popover-overview" data-scroll="counter">
              <span>View All Counter Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Counters / RPM / Frequency</div>
              <div class="popover-subtitle">Programmable Counters</div>
              <ul class="popover-list">
$(ProdLink 'AM5H-CT' 'AM5H-CT · 5-digit Counter')
$(ProdLink 'GC6' 'GC6 · 6-digit Counter')
$(ProdLink 'AM5H-CT' 'AM6H-C · 6-digit Batch')
$(ProdLink 'AM5S-A' 'AM5S-C · 24×48 Compact')
              </ul>
              <div class="popover-subtitle">Frequency / RPM</div>
              <ul class="popover-list">
$(ProdLink 'GR5' 'GR5 · 5-digit Frequency')
$(ProdLink 'GR6' 'GR6 · 6-digit Frequency')
$(ProdLink 'GR5' 'AM5H-R · RPM / Line Speed')
$(ProdLink 'GL' 'GL · Length Encoder')
$(ProdLink 'GBMC' 'GBMC · 4" Large Digit Counter')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 7: Special Inputs
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#special" class="prod-sidebar-link" data-scroll="special">
            Special Input Meters<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#special" class="popover-overview" data-scroll="special">
              <span>View All Special Inputs</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Special Input Meters</div>
              <div class="popover-subtitle">Resistance / Potentiometer</div>
              <ul class="popover-list">
$(ProdLink 'AMB' 'AMB-I · Resistance Meter')
$(ProdLink 'GA5' 'GA4/5/6-I · Resistance')
$(ProdLink 'AM5H-A' 'AM5H-A-I · Resistance Controller')
$(ProdLink 'AMB' 'AMB-P · Potentiometer Meter')
$(ProdLink 'AM5H-A' 'AM5H-A-P · Potentiometer Ctrl')
              </ul>
              <div class="popover-subtitle">Load Cell / LVDT / Other</div>
              <ul class="popover-list">
$(ProdLink 'AMB' 'AMB-L · Load Cell Meter')
$(ProdLink 'AM5H-A' 'AM5H-A-L · Load Cell Controller')
$(ProdLink 'AM5H-A' 'LVDT-M · Displacement')
$(ProdLink 'BPS' 'SCT · Split-Core CT')
$(ProdLink 'AMB' 'BST · DC Current Shunt')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 8: Isolators
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#iso" class="prod-sidebar-link" data-scroll="iso">
            Signal Isolators<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#iso" class="popover-overview" data-scroll="iso">
              <span>View All Isolator Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">Signal Isolators &amp; Transmitters</div>
              <div class="popover-subtitle">Slim Analog Isolators</div>
              <ul class="popover-list">
$(ProdLink 'GT' 'GT · Slim Single-Channel')
$(ProdLink 'GT' 'GTD · Slim Dual-Output')
$(ProdLink 'AT' 'AT · Standard Analog')
$(ProdLink 'AT' 'ATD · Standard Dual')
              </ul>
              <div class="popover-subtitle">Display / Math Isolators</div>
              <ul class="popover-list">
$(ProdLink 'ATM-A' 'ATM-A · Analog Display')
$(ProdLink 'ATM-A' 'ATM-R · Pulse Display')
$(ProdLink 'ATM-A' 'ATM-T · TC Display')
$(ProdLink 'ATM-A' 'ATM-M · Dual-Input Math')
$(ProdLink 'ATM-A' 'GMTA · 5-digit Analog')
$(ProdLink 'ATM-A' 'GMDA · 5-digit Math')
$(ProdLink 'KFT' 'KFT-A · Flow Isolator')
              </ul>
            </div>
          </div>
        </li>
"@

# Group 9: MODBUS
$sb += @"
        <li class="prod-sidebar-item" data-popover>
          <a href="#comm" class="prod-sidebar-link" data-scroll="comm">
            MODBUS / RS-485<span class="item-arrow">›</span>
          </a>
          <div class="prod-popover">
            <a href="#comm" class="popover-overview" data-scroll="comm">
              <span>View All MODBUS Models</span><span class="ov-arrow">→</span>
            </a>
            <div class="popover-section">
              <div class="popover-title">MODBUS RTU / RS-485</div>
              <ul class="popover-list">
$(ProdLink 'AM5H-S' 'AM5H-S · Comm Display')
$(ProdLink 'AM5H-S01' 'AM5H-S01 · Multi-Function')
$(ProdLink 'GMTS' 'GMTS · Comm Transmitter')
$(ProdLink 'AM5H-A' 'All Models · RS-485 Option')
              </ul>
            </div>
          </div>
        </li>
"@

$sb += @"
      </ul>
    </aside>
"@

# Now replace the old aside block in products.html
$f = 'products.html'
$c = Get-Content $f -Raw -Encoding UTF8

# Find old sidebar: from <aside class="prod-sidebar" data-prod-sidebar> to closing </aside>
$pattern = '(?s)\s*<!-- LEFT SIDEBAR -->\s*<aside class="prod-sidebar" data-prod-sidebar>.*?</aside>\s*\n\s*<!-- RIGHT CONTENT AREA -->'
$replacement = "`n" + $sb + "`n`n    <!-- RIGHT CONTENT AREA -->"
$before = $c
$c = [regex]::Replace($c, $pattern, $replacement, 1)

if ($c -ne $before) {
  Set-Content $f -Value $c -Encoding UTF8 -NoNewline
  Write-Output "  ✓ Replaced old sidebar HTML with hover-popover version"
  Write-Output "  Popover groups: $(([regex]::Matches($c, 'data-popover')).Count)"
  Write-Output "  Popover items: $(([regex]::Matches($c, 'prod-popover')).Count)"
} else {
  Write-Output "  ✗ Pattern not found in HTML — trying alternate match"
  # fallback: just find any <aside> with prod-sidebar
  $pattern2 = '(?s)\s*<aside class="prod-sidebar"[^>]*>.*?</aside>\s*\n\s*<!-- RIGHT CONTENT AREA -->'
  $c2 = [regex]::Replace($before, $pattern2, $replacement, 1)
  if ($c2 -ne $before) {
    Set-Content $f -Value $c2 -Encoding UTF8 -NoNewline
    Write-Output "  ✓ Fallback match succeeded"
  } else {
    Write-Output "  ✗ No match — aborting HTML change"
  }
}

Write-Output ""
Write-Output "=== All done. Verify with grep. ==="
Write-Output "  popover: $(($c -match 'prod-popover'))"
Write-Output "  item-hover: $(($c -match 'data-popover'))"
