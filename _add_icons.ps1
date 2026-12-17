# -*-*-*-*- 给 12 个侧边栏菜单项添加 SVG 图标 -*-*-*-*-
$path = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html"
$content = [System.IO.File]::ReadAllText($path, [System.Text.UTF8Encoding]::new($false))

# 1. Voltage / Current (闪电)
$bolt = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg></span><span class="psi-label">Voltage / Current Meters</span>'
$content = $content -replace 'Voltage / Current Meters<span class="item-arrow">', ($bolt + '<span class="item-arrow">')

# 2. Power (三相脉冲)
$power = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V12M9 20V6M14 20V12M19 20V8"/></svg></span><span class="psi-label">Power / Multi-Function</span>'
$content = $content -replace 'Power / Multi-Function<span class="item-arrow">', ($power + '<span class="item-arrow">')

# 3. Temperature (温度计)
$temp = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4a2 2 0 0 0-4 0v10.5a4 4 0 1 0 4 0Z"/><circle cx="12" cy="17" r="1.5" fill="currentColor" stroke="none"/></svg></span><span class="psi-label">Temperature Controllers</span>'
$content = $content -replace 'Temperature Controllers<span class="item-arrow">', ($temp + '<span class="item-arrow">')

# 4. Pressure (压力表)
$press = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 12 16 8"/></svg></span><span class="psi-label">Pressure / Vacuum</span>'
$content = $content -replace 'Pressure / Vacuum<span class="item-arrow">', ($press + '<span class="item-arrow">')

# 5. Flow (管道+流动箭头)
$flow = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h3M8 14h3M12 10h3M16 14h3M19 10l-2-2M19 10l-2 2"/></svg></span><span class="psi-label">Flow / Totalizer</span>'
$content = $content -replace 'Flow / Totalizer<span class="item-arrow">', ($flow + '<span class="item-arrow">')

# 6. Counters / RPM (仪表盘)
$counter = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14a9 9 0 1 1 18 0"/><path d="M12 14 16 10"/><path d="M12 14v3"/></svg></span><span class="psi-label">Counters / RPM / Freq</span>'
$content = $content -replace 'Counters / RPM / Freq<span class="item-arrow">', ($counter + '<span class="item-arrow">')

# 7. Signal Isolators (方框+斜线隔离)
$iso = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="7" height="12" rx="1"/><rect x="14" y="6" width="7" height="12" rx="1"/><path d="M10 12h4"/></svg></span><span class="psi-label">Signal Isolators</span>'
$content = $content -replace 'Signal Isolators<span class="item-arrow">', ($iso + '<span class="item-arrow">')

# 8. MODBUS / RS-485 (传输/天线信号)
$comm = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h2M17 12h2M8 8v8M16 8v8M10 6v12M14 6v12"/></svg></span><span class="psi-label">MODBUS / RS-485</span>'
$content = $content -replace 'MODBUS / RS-485<span class="item-arrow">', ($comm + '<span class="item-arrow">')

# 9. Resistance / Potentio (电阻锯齿)
$resist = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h2l2-4 3 8 3-8 3 8 2-4h3"/></svg></span><span class="psi-label">Resistance / Potentio</span>'
$content = $content -replace 'Resistance / Potentio<span class="item-arrow">', ($resist + '<span class="item-arrow">')

# 10. Load Cell (重物)
$load = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v8M6 12h12M8 16l4 4 4-4"/></svg></span><span class="psi-label">Load Cell / Strain</span>'
$content = $content -replace 'Load Cell / Strain<span class="item-arrow">', ($load + '<span class="item-arrow">')

# 11. Dot-Matrix Display (显示屏)
$disp = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="1.5"/><path d="M7 10h2M11 10h2M15 10h2M7 14h2M11 14h2M15 14h2"/></svg></span><span class="psi-label">Dot-Matrix Displays</span>'
$content = $content -replace 'Dot-Matrix Displays<span class="item-arrow">', ($disp + '<span class="item-arrow">')

# 12. Sensors (探测信号)
$sensor = '<span class="psi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><path d="M7 7a7 7 0 0 1 10 0M4 4a11 11 0 0 1 16 0"/></svg></span><span class="psi-label">Sensors &amp; Accessories</span>'
$content = $content -replace 'Sensors &amp; Accessories<span class="item-arrow">', ($sensor + '<span class="item-arrow">')

[System.IO.File]::WriteAllText($path, $content, [System.Text.UTF8Encoding]::new($false))
Write-Output "Done. Verifying icon count..."
([regex]::Matches($content, 'class="psi-icon"')).Count
