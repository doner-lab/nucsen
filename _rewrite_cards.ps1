
# Products 4-line card rewriter — replace all prod-model + prod-spec with 4 structured lines
$enc = [System.Text.UTF8Encoding]::new($false)
$path = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\products.html"
$h = [System.IO.File]::ReadAllText($path, $enc)

# Model DB — key = current prod-model text (exact match), value = 4 lines: Title | Model | Input | Output
$db = @{}
$db['AMB-A / AMB-D / AMB-M']     = '4 Digits (0.8" LED) Voltage / Current Meter|Model: AMB-A / AMB-D / AMB-M|Input: AC / DC / AC Trms|Output: None'
$db['GA4 - 4-digit Panel']       = '4 Digits (0.8" LED) Voltage / Current Meter|Model: GA4-A / GA4-D / GA4-M|Input: AC / DC / AC Trms|Output: 2 Relay'
$db['GA5 - 5-digit Panel']       = '5 Digits (0.8" LED) Voltage / Current Meter|Model: GA5-A / GA5-D / GA5-M|Input: AC / DC / AC Trms|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['GA6 - 6-digit Panel']       = '6 Digits Voltage / Current Meter|Model: GA6-A / GA6-D / GA6-M|Input: AC / DC / AC Trms|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['AM5H-A (V/I Controller)']   = '5 Digits (0.8") V/I Programmable Controller|Model: AM5H-A-A / AM5H-A-D / AM5H-A-M|Input: AC / DC / AC Trms|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['AM5H-BA / AM5H-BD']         = '5 Digits Dual-Input V/I Controller|Model: AM5H-BA / AM5H-BD|Input: AC / DC / AC Trms x 2|Output: 1-4 Relay / RS-485'
$db['LM5-A / LM5-D / LM5-M']     = '5 Digits (0.8" LED) Industrial V/I Meter|Model: LM5-A / LM5-D / LM5-M|Input: AC / DC / AC Trms|Output: 1-2 Relay / 4-20mA / RS-485'
$db['AM5S-A (24x48 Compact)']    = '5 Digits (0.8") Compact Controller|Model: AM5S-A-A / AM5S-A-D / AM5S-A-M|Input: AC / DC / AC Trms|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['APM — 96x96 Multi-Function']= '96x96 mm 3-Phase Multi-Function Meter|Model: APM|Input: 1P2W / 1P3W / 3P3W / 3P4W|Output: 1-2 Relay / RS-485'
$db['AM5P-W / AM5P-V']           = '4.5 Digits Watt / VAR Controller|Model: AM5P-W / AM5P-V|Input: 1P2W / 1P3W / 3P3W / 3P4W|Output: 1-2 Relay / RS-485'
$db['AM5P-C / AM5P-A']           = '4.5 Digits Power Factor / Phase Angle Meter|Model: AM5P-C / AM5P-A|Input: 1P2W / 1P3W / 3P3W / 3P4W|Output: 1-2 Relay / 0-10V / 4-20mA / RS-485'
$db['AM5P-FW / AM5P-FV']         = '10 Digits Watt-Hour / VAR-Hour Totalizer|Model: AM5P-FW / AM5P-FV|Input: 1P2W / 1P3W / 3P3W / 3P4W|Output: 1-2 Relay / Pulse'
$db['GRVA — 3-Phase Protection Relay'] = '3-Phase Protection Relay|Model: GRVA|Input: 3P3W / 3P4W|Output: Relay / RS-485'
$db['GPVA — 3-Input DC']         = '3-Input DC Multi-Source Meter|Model: GPVA|Input: 3x DC Voltage|Output: Relay / Pulse / RS-485'
$db['AM5H-A-T / AM5H-A-2']       = '5 Digits (0.8") PT-100 Temperature Controller|Model: AM5H-A-T / AM5H-A-2|Input: PT-100 RTD / 4-20mA|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['AM5H-T (Thermocouple)']     = '5 Digits (0.8") Thermocouple Temperature Controller|Model: AM5H-T|Input: TC Type B / E / J / K / R / S / T|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['LM5-T / LM5-2']             = '5 Digits (0.8" LED) Industrial Temp/Vac|Model: LM5-T / LM5-2|Input: PT-100 / 4-20mA|Output: 5 Relay / RS-485'
$db['AM5S-A-T / AM5S-T']         = '5 Digits (0.8") Compact Temperature Meter|Model: AM5S-A-T / AM5S-T|Input: PT-100 / TC|Output: 1-4 Relay / RS-485'
$db['AM5H-DD (Temp/Humidity)']   = 'Dual-Display Temperature & Humidity Controller|Model: AM5H-DD|Input: PT-100 / Humidity Sensor|Output: 1-4 Relay / RS-485'
$db['AMB-T / GA4-T / GA5-T']     = '4/5 Digits Basic Temperature Indicator|Model: AMB-T / GA4-T / GA5-T|Input: PT-100 / 4-20mA|Output: 2 Relay (GA4-T)'
$db['GA4-2 / GA5-2']             = '4/5 Digits Pressure Indicator|Model: GA4-2 / GA5-2|Input: 0-10Vdc / 4-20mAdc|Output: 2 Relay / 1-4 Relay'
$db['AM5H-A-2 / LM5-2']          = '5 Digits (0.8") Pressure Controller|Model: AM5H-A-2 / LM5-2|Input: 0-10Vdc / 4-20mAdc|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['BPS Pressure Transmitter']  = 'Pressure Transmitter -1 to 250 bar|Model: BPS|Input: Pressure sensor|Output: 4-20mA / CE Certified'
$db['GTA / GTR — 10-digit Totalizer'] = '10 Digits Pulse/Analog Totalizer|Model: GTA / GTR|Input: 0-10Vdc / 4-20mAdc|Output: 1-3 Relay / Linear / RS-485'
$db['KFM / GAH — Amp-Hour Controller'] = '5 Digits Amp-Hour / Flow Controller|Model: KFM / GAH|Input: 0-10Vdc / 4-20mAdc|Output: 1-4 Relay / 0-10V'
$db['AM5H-CT / AM5H-CI']         = '5 Digits Programmable Counter|Model: AM5H-CT / AM5H-CI|Input: NPN / PNP / Contact|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['GC6 — 6-digit Counter']     = '6 Digits Programmable Counter|Model: GC6|Input: NPN / PNP / Contact|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['GR5 / GR6 — Frequency & RPM']= '5/6 Digits Frequency / RPM Meter|Model: GR5 / GR6|Input: NPN / PNP / Contact|Output: 2-4 Relay / 0-10V / 4-20mA / RS-485'
$db['AM5H-R — RPM / Line Speed'] = '5 Digits RPM / Line Speed Meter|Model: AM5H-R|Input: NPN / PNP / Contact|Output: 1-2 Relay / 0-10V / 4-20mA / RS-485'
$db['GL — Length Encoder']       = 'Length Encoder with Rotary Input|Model: GL|Input: Encoder ABZ Phase|Output: Single Phase / AB'
$db['GT / GTD — Slim Isolators'] = '12 mm Slim Analog Signal Isolator|Model: GT / GTD|Input: AC / DC / Trms / Pot / Res / PT-100 / LC|Output: 0-10V / 4-20mA (1 or 2 ch)'
$db['AT / ATD — Standard Isolators'] = '23 mm Standard Signal Isolator|Model: AT / ATD|Input: Wide range DC / AC|Output: 0-10V / 4-20mA (1 or 2 ch)'
$db['ATM-A / ATM-R — Display Isolators'] = '5 Digits Display Isolator|Model: ATM-A / ATM-R|Input: Analog / Pulse|Output: 0-10V / 4-20mA / Relay / RS-485'
$db['GMTA — 5-digit Analog Isolator'] = '5 Digits Analog Isolator with Display|Model: GMTA|Input: AC / DC / Trms / PT-100|Output: 0-10V / 4-20mA / Relay / RS-485'
$db['KFT-A — Flow Isolator']     = 'Pulse / Flow Signal Isolator|Model: KFT-A|Input: Pulse / Frequency|Output: 0-10V / 4-20mA'
$db['AM5H-S / AM5H-S01']         = '5 Digits MODBUS RTU Communication Display|Model: AM5H-S / AM5H-S01|Input: AC / DC / AC Trms|Output: 2-4 Alarm / Analog / RS-485 MODBUS'
$db['GMTS — Comm Transmitter']   = 'Isolated MODBUS RTU Transmitter|Model: GMTS|Input: Analog sensor|Output: 0-10V / 4-20mA + RS-485 MODBUS'
$db['AMB-I — Resistance Meter']  = '4 Digits Resistance Meter|Model: AMB-I|Input: Resistance 0.01ohm ~ 10Mohm|Output: 0-10V / 4-20mA / Relay'
$db['AM5H-A-I — Resistance Controller'] = '5 Digits Resistance Controller|Model: AM5H-A-I|Input: Resistance|Output: 1-4 Relay / RS-485 MODBUS'
$db['AMB-P / AM5H-A-P']          = 'Potentiometer 0-100% Indicator / Controller|Model: AMB-P / AM5H-A-P|Input: Potentiometer 0-100%|Output: Relay / 0-10V / RS-485'
$db['AMB-L — Load Cell Meter']   = '4 Digits Load Cell (Strain Gauge) Meter|Model: AMB-L|Input: mV/V Load Cell|Output: 0-10V / 4-20mA'
$db['AM5H-A-L — Load Cell Controller'] = '5 Digits Load Cell Controller|Model: AM5H-A-L|Input: mV/V Load Cell|Output: 1-4 Relay / Peak / Hold / RS-485'
$db['LVDT-M — Displacement Meter'] = '5 Digits LVDT Displacement Meter|Model: LVDT-M|Input: LVDT Transducer|Output: 0-10V / 4-20mA'
$db['GBMA — V/I 10 cm Display']  = '10 cm Large Dot-Matrix V/I Display|Model: GBMA|Input: AC / DC / AC Trms|Output: 1-4 Relay / 0-10V / 4-20mA / RS-485'
$db['GBMT — Thermocouple Display'] = '10 cm Large Dot-Matrix TC Display|Model: GBMT|Input: PT-100 / TC B/E/J/K/R/S/T|Output: Relay / RS-485'
$db['GBMC Counter / GBMR RPM']   = '10 cm Large Dot-Matrix Counter / RPM|Model: GBMC / GBMR|Input: Counter / RPM signal|Output: Relay / RS-485'
$db['GGT — PT-100 / TC Sensors'] = 'Stainless Steel PT-100 / TC Sensors|Model: GGT|Input: PT-100 RTD / TC|Output: Probe cable to controller'
$db['GFS — Impeller Flow Sensor'] = 'PVC Impeller Flow Sensor|Model: GFS|Input: Water flow 1-10 L/min|Output: Pulse signal'
$db['GL — Rotary Encoder / Length'] = 'Rotary Encoder / Length Sensor|Model: GL|Input: Encoder ABZ Phase 100-2500 PPR|Output: Pulse to counter'
$db['SCT — Split-Core Current CT'] = 'Split-Core Current Transformer|Model: SCT|Input: 100-400 A AC|Output: Secondary current to meter'

# Regex to find each card's prod-model + prod-spec and replace with 4-line
# Pattern: <div class="prod-model">TEXT</div><div class="prod-spec">TEXT</div>
$pattern = '<div class="prod-model">([^<]+)</div><div class="prod-spec">([^<]*)</div>'

$matches = [regex]::Matches($h, $pattern)
Write-Output "Found $($matches.Count) cards to rewrite"

$replaceCount = 0
foreach ($m in $matches) {
  $modelText = $m.Groups[1].Value.Trim()
  $specText  = $m.Groups[2].Value.Trim()
  
  if ($db.ContainsKey($modelText)) {
    $lines = $db[$modelText] -split '\|'
    $newHtml = "<div class=""prod-model"">$($lines[0])</div>" +
               "<div class=""prod-info""><span>Model:</span> $($lines[1])</div>" +
               "<div class=""prod-info""><span>Input:</span> $($lines[2])</div>" +
               "<div class=""prod-info""><span>Output:</span> $($lines[3])</div>"
    $h = $h.Replace($m.Value, $newHtml)
    $replaceCount++
  } else {
    Write-Output "  NO MATCH in DB: [$modelText]"
  }
}

Write-Output "Replaced: $replaceCount / $($matches.Count)"

[System.IO.File]::WriteAllText($path, $h, $enc)

# Add CSS for prod-info line
$cssPath = "C:\Users\Administrator\Documents\Trae-CN\temp_20261216_01\assets\css\style.css"
$css = [System.IO.File]::ReadAllText($cssPath, $enc)
if (-not $css.Contains('.prod-info')) {
  $cssAdd = @"

/* 4-line product card info */
.prod-card-body .prod-info {
  font-size: 12px;
  color: #555;
  line-height: 1.6;
  display: block;
}
.prod-card-body .prod-info span {
  font-weight: 700;
  color: #2E3133;
  display: inline-block;
  min-width: 54px;
}
"@
  # Insert before .prod-more rule if exists, else append
  if ($css.Contains('.prod-more')) {
    $css = $css -replace '(\.prod-more[^{]*\{[^}]*\})', ($cssAdd + "`r`n`$1")
  } else {
    $css += "`r`n" + $cssAdd
  }
  [System.IO.File]::WriteAllText($cssPath, $css, $enc)
  Write-Output "Added CSS for .prod-info"
}
Write-Output "Done!"
