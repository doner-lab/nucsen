/* Nucsen product data + dynamic detail renderer */
window.NUCSEN_DB = {
  "01_vi_AMB": {
    mkey: "AMB",
    title: "4-digit Voltage / Current Indicator",
    subtitle: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell — 6-in-1 input",
    sku: "AMB-A / AMB-D / AMB-M",
    category: "vi",
    input: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell",
    digits: "4-digit 0.8\" RED LED · -9999 ~ 9999",
    alarms: "2 Relay SPST (suffix -M)",
    retrans: "None",
    comm: "—",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/AMB.jpg",
    pdf: "https://www.alstc.com/manual-en/AMB_en.pdf",
    features: ["Multiple Input types / display selectable","CE approved","Max. Hold / Data Hold / Reset functions","High stability · non-flammable PC case (high safety)","0.8\" high-brightness RED LED · range -9999 ~ 9999 · decimal point selectable","Measures: AC/DC Voltage, AC/DC Current, Potentiometer, Resistor, PT-100 RTD, Load Cell","Accuracy: ±0.1% FS ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell) · ±0.2% FS ±1 digit (AC)","Waterproof version available — IP 65"],
    specs1: [["Accuracy DC","±0.1% F.S. ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell)"],["Accuracy AC","±0.2% F.S. ±1 digit"],["Display","High-brightness RED LED · 20.3 mm (0.8\")"],["Sampling Time","16 cycles / sec"],["Display Range","-9999 ~ 9999"],["Zero Adjustment","-9999 ~ 9999"],["Over Range Indication","doFL or -doFL / -iOFL"],["Polarity Indication","Automatic with ± indication"],["Parameters Setting","Push buttons"],["Back-Up Memory","EEPROM"],["Temperature Coefficient","100 ppm / °C (0 ~ 60°C)"],["Input Impedance","Voltage: >2 V for 20 kΩ/V · ≤2 V for 200 MΩ · Current: ≤0.2 A at 100 mV · ≤0.2 A at 1 V"],["Relay","6C 2 Relays (no relay 3 A)"]],
    specs2: [["Operating Temp / Humidity","-10°C ~ +60°C · 20~90% RH (non-condensing)"],["Storage Temp / Humidity","-40°C ~ +80°C · 20~90% RH (non-condensing)"],["Power Supply","AC/DC 100~240 V · AC/DC 22~60 V"],["Power Consumption","≤ 5 VA"],["Withstand Voltage","2 kVac / 1 min (Input / Power)"],["Gross Weight","< 0.3 kg"]],
    variants: [{"code":"AMB-A","note":"AC input"},{"code":"AMB-D","note":"DC input"},{"code":"AMB-M","note":"True RMS + 2 relays"}]
  },
  "02_vi_GA4": {
    mkey: "GA4",
    title: "4-digit Panel Meter",
    subtitle: "4-digit AC / DC / True RMS voltage / current panel meter · basic series",
    sku: "GA4-A / GA4-D / GA4-M / GA4-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "4-digit 0.8\" RED LED",
    alarms: "2 Relay SPST 3A",
    retrans: "—",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA4.jpg",
    pdf: "https://www.alstc.com/manual-en/GA4_en.pdf",
    features: ["<strong>GA basic series</strong> — factory-direct OEM · competitive pricing","<strong>12 mm shorter depth</strong> than AMB · for space-constrained panels","<strong>Common pinout with GA5/GA6</strong> — easy family upgrade path","<strong>Available as pressure (GA4-2)</strong> or temperature (GA4-T) variant"],
    specs1: [["Display","4-digit 0.8\" RED LED"],["Input","AC / DC / AC True RMS · Voltage / Current"],["Accuracy","±(0.15% rdg + 0.1% FS)"],["Alarms","2 Relay SPST 250 VAC / 3A"],["Sampling","5 Hz"],["Isolation","1,500 VAC/min Input-Power"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 4 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 72 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA4-A","note":"AC"},{"code":"GA4-D","note":"DC"},{"code":"GA4-M","note":"True RMS"},{"code":"GA4-2","note":"Pressure variant"}]
  },
  "03_vi_GA5": {
    mkey: "GA5",
    title: "5-digit Panel Meter",
    subtitle: "5-digit AC / DC / True RMS panel meter · 1-4 relay · retransmission optional",
    sku: "GA5-A / GA5-D / GA5-M / GA5-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolable",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/GA5_en.pdf",
    features: ["<strong>1-digit higher resolution</strong> than GA4 — 5-digit readout for precision","<strong>1~4 relay outputs</strong> configurable independently","<strong>Isolated retransmission</strong> 0~10 Vdc or 4~20 mAdc","<strong>GA5-2 pressure variant</strong> 4~20 mA input standard","<strong>CT 5A input</strong> supported for high-current applications"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Ranges","V: 0~500 V · A: 0~5 A · CT 5A"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA · Isolated 2 kV"],["Sampling","8 Hz"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 80 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA5-A","note":"AC"},{"code":"GA5-D","note":"DC"},{"code":"GA5-M","note":"True RMS"},{"code":"GA5-2","note":"Pressure"}]
  },
  "04_vi_GA6": {
    mkey: "GA6",
    title: "6-digit High-Resolution Panel Meter",
    subtitle: "6-digit highest-resolution AC / DC / True RMS panel meter",
    sku: "GA6-A / GA6-D / GA6-M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "6-digit RED LED",
    alarms: "1~4 Relay",
    retrans: "0~10V / 4~20mA",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA6.jpg",
    pdf: "https://www.alstc.com/manual-en/GA6_en.pdf",
    features: ["<strong>6-digit resolution</strong> — industry-leading precision for research & lab","<strong>Selectable decimal point</strong> — 000.000 / 00000.0 etc.","<strong>Same footprint as GA4/GA5</strong> — drop-in upgrade"],
    specs1: [["Display","6-digit RED LED"],["Accuracy","±(0.08% rdg + 0.05% FS)"],["Alarms","1~4 Relay SPST"],["Retrans","0~10V / 4~20mA isolated"],["Sampling","10 Hz"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 6 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA6-A","note":"AC"},{"code":"GA6-D","note":"DC"},{"code":"GA6-M","note":"True RMS"}]
  },
  "05_vi_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "06_vi_AM5H-B": {
    mkey: "AM5H-B",
    title: "AM5H-BA/BD Dual-Input",
    sku: "AM5H-B",
    category: "vi",
    img: "assets/images/products/C02-AM5H-D-ACDC.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-B_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "07_vi_LM5": {
    mkey: "LM5",
    title: "5-digit Industrial Controller",
    subtitle: "Heavy-duty industrial controller · 5 alarms · wide supply",
    sku: "LM5-A / LM5-D / LM5-M / LM5-2 (Pressure) / LM5-T (Temp)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "5 Relay SPST 5A (suffixes -M)",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/LM5_en.pdf",
    features: ["<strong>Industrial 5-alarm model</strong> — more alarm capacity than AM5H series","<strong>Wide supply AC 85~265 V</strong> — covers all global factories","<strong>Optional second input</strong> (LM5-2 / LM5-T) — dual-channel monitoring","<strong>5 A relay contacts</strong> — heavier loads than standard 3A","<strong>Corrosion-resistant terminals</strong> — industrial environment ready"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","5 Relay SPST 250 VAC / 5A"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"],["Sampling","10 Hz"]],
    specs2: [["Supply","AC 85~265 V ±10%"],["Power","≤ 7 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"LM5-A","note":"AC · 5 alarms"},{"code":"LM5-D","note":"DC · 5 alarms"},{"code":"LM5-M","note":"True RMS · 5 alarms"},{"code":"LM5-T","note":"PT-100 / Temp input"},{"code":"LM5-2","note":"4~20mA Pressure"}]
  },
  "08_vi_AM5S-A": {
    mkey: "AM5S-A",
    title: "5-digit 24×48 Compact Controller",
    subtitle: "Super-slim DIN-rail mountable 24×48 panel controller",
    sku: "AM5S-A / AM5S-A-T (Temp)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "22×45 mm (24×48 panel)",
    img: "assets/images/products/A13-AM5S-A.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5S-A_en.pdf",
    features: ["<strong>Compact 24×48 form factor</strong> — fits smallest DIN rails and control panels","<strong>Half-width footprint of 48×96 meters</strong> — side-by-side installation","<strong>Same software as AM5H series</strong> — same programming cable and MODBUS map"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Accuracy","±(0.15% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"],["Sampling","8 Hz"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 4 VA"],["Temp","-10°C ~ +70°C"],["Cutout","22 × 45 mm"],["Dimensions","24 × 48 × 80 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5S-A","note":"AC/DC V/I controller"},{"code":"AM5S-A-T","note":"PT-100 temperature"},{"code":"AM5S-C","note":"Compact Counter"}]
  },
  "09_power_APM": {
    mkey: "APM",
    title: "96×96 mm 3-Phase Multi-Function Power Meter",
    subtitle: "3-phase (3P3W / 3P4W) · kW / kvar / kVA · PF · harmonics · RS-485",
    sku: "APM (standard) / APM-W (Watt-hour)",
    category: "power",
    input: "1P2W / 1P3W / 3P3W / 3P4W",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~2 Relay",
    retrans: "—",
    comm: "RS-485 MODBUS RTU",
    cutout: "88×88 mm (96×96 panel)",
    img: "assets/images/products/A11-APM.jpg",
    pdf: "https://www.alstc.com/manual-en/APM_en.pdf",
    features: ["<strong>All 4 wiring modes</strong> 1P2W / 1P3W / 3P3W / 3P4W","<strong>Measures V, A, kW, kvar, kVA, PF, Hz</strong> · 360° phase angle","<strong>THD total harmonic distortion</strong> voltage & current","<strong>RS-485 MODBUS RTU</strong> — direct SCADA integration","<strong>Front-panel CT ratio setting</strong> — no DIP switch needed"],
    specs1: [["Display","5-digit 0.8\" RED LED · 5 parameters cycling"],["Input","1P2W/1P3W/3P3W/3P4W auto-detect"],["Voltage Range","AC 10~600 V L-L"],["Current Range","CT 5A secondary · up to 1000A primary"],["Accuracy","±0.2% FS for all power parameters"],["Alarms","1~2 Relay SPST"],["Comm","RS-485 MODBUS RTU 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 6 VA"],["Temp","-10°C ~ +60°C"],["Cutout","88 × 88 mm"],["Dimensions","96 × 96 × 85 mm"],["Weight","≈ 300 g"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"APM","note":"3-phase multi-function"},{"code":"APM-W","note":"with Watt-hour totalizer"}]
  },
  "10_power_AM5P-W": {
    mkey: "AM5P-W",
    title: "4.5-digit Watt / VAR / PF Panel Controller",
    subtitle: "Programmable Watt / VAR / PF controller · 1P / 3P wiring",
    sku: "AM5P-W (Watt) / AM5P-V (VAR) / AM5P-C (PF) / AM5P-FW (10-digit Wh)",
    category: "power",
    input: "1P2W / 1P3W / 3P3W / 3P4W",
    digits: "4.5-digit 0.8\" RED LED",
    alarms: "1~2 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/A07-AM5P-Watt.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5P-W_en.pdf",
    features: ["<strong>4.5-digit half-display</strong> — 00005 resolution on Watt reading","<strong>Programmable CT / PT ratio</strong> — match any primary current","<strong>PF mode (AM5P-C)</strong> — direct power factor monitoring","<strong>Retransmission output</strong> proportional to measured kW / kVAR"],
    specs1: [["Display","4.5-digit 0.8\" RED LED"],["Input","1P/3P selectable"],["Accuracy","±0.2% FS"],["Alarms","1~2 Relay SPST"],["Retrans","0~10V / 4~20mA isolated"],["Comm","RS-485 MODBUS RTU"],["Sampling","10 Hz"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5P-W","note":"Watt controller"},{"code":"AM5P-V","note":"VAR controller"},{"code":"AM5P-C","note":"Power factor"},{"code":"AM5P-FW","note":"10-digit Wh totalizer"}]
  },
  "11_power_AM5P-W": {
    mkey: "AM5P-W",
    title: "4.5-digit Watt / VAR / PF Panel Controller",
    subtitle: "Programmable Watt / VAR / PF controller · 1P / 3P wiring",
    sku: "AM5P-W (Watt) / AM5P-V (VAR) / AM5P-C (PF) / AM5P-FW (10-digit Wh)",
    category: "power",
    input: "1P2W / 1P3W / 3P3W / 3P4W",
    digits: "4.5-digit 0.8\" RED LED",
    alarms: "1~2 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/A07-AM5P-Watt.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5P-W_en.pdf",
    features: ["<strong>4.5-digit half-display</strong> — 00005 resolution on Watt reading","<strong>Programmable CT / PT ratio</strong> — match any primary current","<strong>PF mode (AM5P-C)</strong> — direct power factor monitoring","<strong>Retransmission output</strong> proportional to measured kW / kVAR"],
    specs1: [["Display","4.5-digit 0.8\" RED LED"],["Input","1P/3P selectable"],["Accuracy","±0.2% FS"],["Alarms","1~2 Relay SPST"],["Retrans","0~10V / 4~20mA isolated"],["Comm","RS-485 MODBUS RTU"],["Sampling","10 Hz"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5P-W","note":"Watt controller"},{"code":"AM5P-V","note":"VAR controller"},{"code":"AM5P-C","note":"Power factor"},{"code":"AM5P-FW","note":"10-digit Wh totalizer"}]
  },
  "12_power_AM5P-F": {
    mkey: "AM5P-F",
    title: "AM5P-FW 10-digit Watt-Hour",
    sku: "AM5P-F",
    category: "power",
    img: "assets/images/products/A09-AM5P-F.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5P-F_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "13_power_GRVA": {
    mkey: "GRVA",
    title: "GRVA 3-Phase Protection Relay",
    sku: "GRVA",
    category: "power",
    img: "assets/images/products/A11-APM.jpg",
    pdf: "https://www.alstc.com/manual-en/GRVA_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "14_power_GPVA": {
    mkey: "GPVA",
    title: "GPVA 3-Input DC",
    sku: "GPVA",
    category: "power",
    img: "assets/images/products/A11-APM.jpg",
    pdf: "https://www.alstc.com/manual-en/GPVA_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "15_temp_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-T_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "16_temp_AM5H-T": {
    mkey: "AM5H-T",
    title: "5-digit Thermocouple Temperature Controller",
    subtitle: "Supports TC Type B / E / J / K / R / S / T · PT-100 RTD optional",
    sku: "AM5H-T (TC) / AM5H-A-T (PT-100) / AM5H-A-2 (4~20mA)",
    category: "temp",
    input: "TC B/E/J/K/R/S/T or PT-100 or 4~20mA",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-T_en.pdf",
    features: ["<strong>7 thermocouple types supported</strong> B/E/J/K/R/S/T in one model","<strong>Internal cold-junction compensation</strong> — no external CJC needed","<strong>Programmable decimal point</strong> — °C or °F display","<strong>Linearization error < 1°C</strong> across full TC range","<strong>RTD PT-100 option (AM5H-A-T)</strong> · 3-wire measurement","<strong>4~20mA input variant (AM5H-A-2)</strong> — interface to any sensor"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","TC B/E/J/K/R/S/T or PT-100 or 4~20mA"],["Range","TC: -200°C ~ +1800°C · PT-100: -100°C ~ +400°C"],["Accuracy","±(0.25% rdg + 0.3°C) for TC · ±0.2°C for RTD"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 5 VA"],["Temp","0°C ~ +60°C (ambient)"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-T","note":"Thermocouple B/E/J/K/R/S/T"},{"code":"AM5H-A-T","note":"PT-100 RTD"},{"code":"AM5H-A-2","note":"4~20mA input"},{"code":"AM5H-DD","note":"Dual Temp/Humidity display"}]
  },
  "17_temp_LM5": {
    mkey: "LM5",
    title: "5-digit Industrial Controller",
    subtitle: "Heavy-duty industrial controller · 5 alarms · wide supply",
    sku: "LM5-A / LM5-D / LM5-M / LM5-2 (Pressure) / LM5-T (Temp)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "5 Relay SPST 5A (suffixes -M)",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/LM5_en.pdf",
    features: ["<strong>Industrial 5-alarm model</strong> — more alarm capacity than AM5H series","<strong>Wide supply AC 85~265 V</strong> — covers all global factories","<strong>Optional second input</strong> (LM5-2 / LM5-T) — dual-channel monitoring","<strong>5 A relay contacts</strong> — heavier loads than standard 3A","<strong>Corrosion-resistant terminals</strong> — industrial environment ready"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","5 Relay SPST 250 VAC / 5A"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"],["Sampling","10 Hz"]],
    specs2: [["Supply","AC 85~265 V ±10%"],["Power","≤ 7 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"LM5-A","note":"AC · 5 alarms"},{"code":"LM5-D","note":"DC · 5 alarms"},{"code":"LM5-M","note":"True RMS · 5 alarms"},{"code":"LM5-T","note":"PT-100 / Temp input"},{"code":"LM5-2","note":"4~20mA Pressure"}]
  },
  "18_temp_AM5S-A": {
    mkey: "AM5S-A",
    title: "5-digit 24×48 Compact Controller",
    subtitle: "Super-slim DIN-rail mountable 24×48 panel controller",
    sku: "AM5S-A / AM5S-A-T (Temp)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "22×45 mm (24×48 panel)",
    img: "assets/images/products/A13-AM5S-A.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5S-A_en.pdf",
    features: ["<strong>Compact 24×48 form factor</strong> — fits smallest DIN rails and control panels","<strong>Half-width footprint of 48×96 meters</strong> — side-by-side installation","<strong>Same software as AM5H series</strong> — same programming cable and MODBUS map"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Accuracy","±(0.15% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"],["Sampling","8 Hz"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 4 VA"],["Temp","-10°C ~ +70°C"],["Cutout","22 × 45 mm"],["Dimensions","24 × 48 × 80 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5S-A","note":"AC/DC V/I controller"},{"code":"AM5S-A-T","note":"PT-100 temperature"},{"code":"AM5S-C","note":"Compact Counter"}]
  },
  "19_temp_AM5H-DD": {
    mkey: "AM5H-DD",
    title: "AM5H-DD Temp/Humidity",
    sku: "AM5H-DD",
    category: "temp",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-DD_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "20_temp_GA4": {
    mkey: "GA4",
    title: "4-digit Panel Meter",
    subtitle: "4-digit AC / DC / True RMS voltage / current panel meter · basic series",
    sku: "GA4-A / GA4-D / GA4-M / GA4-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "4-digit 0.8\" RED LED",
    alarms: "2 Relay SPST 3A",
    retrans: "—",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA4.jpg",
    pdf: "https://www.alstc.com/manual-en/GA4_en.pdf",
    features: ["<strong>GA basic series</strong> — factory-direct OEM · competitive pricing","<strong>12 mm shorter depth</strong> than AMB · for space-constrained panels","<strong>Common pinout with GA5/GA6</strong> — easy family upgrade path","<strong>Available as pressure (GA4-2)</strong> or temperature (GA4-T) variant"],
    specs1: [["Display","4-digit 0.8\" RED LED"],["Input","AC / DC / AC True RMS · Voltage / Current"],["Accuracy","±(0.15% rdg + 0.1% FS)"],["Alarms","2 Relay SPST 250 VAC / 3A"],["Sampling","5 Hz"],["Isolation","1,500 VAC/min Input-Power"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 4 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 72 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA4-A","note":"AC"},{"code":"GA4-D","note":"DC"},{"code":"GA4-M","note":"True RMS"},{"code":"GA4-2","note":"Pressure variant"}]
  },
  "21_press_GA4": {
    mkey: "GA4",
    title: "4-digit Panel Meter",
    subtitle: "4-digit AC / DC / True RMS voltage / current panel meter · basic series",
    sku: "GA4-A / GA4-D / GA4-M / GA4-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "4-digit 0.8\" RED LED",
    alarms: "2 Relay SPST 3A",
    retrans: "—",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA4.jpg",
    pdf: "https://www.alstc.com/manual-en/GA4_en.pdf",
    features: ["<strong>GA basic series</strong> — factory-direct OEM · competitive pricing","<strong>12 mm shorter depth</strong> than AMB · for space-constrained panels","<strong>Common pinout with GA5/GA6</strong> — easy family upgrade path","<strong>Available as pressure (GA4-2)</strong> or temperature (GA4-T) variant"],
    specs1: [["Display","4-digit 0.8\" RED LED"],["Input","AC / DC / AC True RMS · Voltage / Current"],["Accuracy","±(0.15% rdg + 0.1% FS)"],["Alarms","2 Relay SPST 250 VAC / 3A"],["Sampling","5 Hz"],["Isolation","1,500 VAC/min Input-Power"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 4 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 72 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA4-A","note":"AC"},{"code":"GA4-D","note":"DC"},{"code":"GA4-M","note":"True RMS"},{"code":"GA4-2","note":"Pressure variant"}]
  },
  "22_press_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "23_press_BPS": {
    mkey: "BPS",
    title: "BPS Pressure Transmitter",
    sku: "BPS",
    category: "press",
    img: "assets/images/products/FF11-Pressure-BPS.jpg",
    pdf: "https://www.alstc.com/manual-en/BPS_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "24_flow_GTA": {
    mkey: "GTA",
    title: "GTA 10-digit Pulse/Analog",
    sku: "GTA",
    category: "flow",
    img: "assets/images/products/D01-AM5H-F.jpg",
    pdf: "https://www.alstc.com/manual-en/GTA_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "25_flow_KFM": {
    mkey: "KFM",
    title: "KFM Amp-Hour / Flow",
    sku: "KFM",
    category: "flow",
    img: "assets/images/products/D01-AM5H-F.jpg",
    pdf: "https://www.alstc.com/manual-en/GTA_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "26_flow_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/D01-AM5H-F.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "27_counter_AM5H-CT": {
    mkey: "AM5H-CT",
    title: "5-digit Programmable Counter",
    subtitle: "UP / DOWN / BI-DIRECTIONAL · NPN / PNP / Contact input",
    sku: "AM5H-CT (5-digit) / GC6 (6-digit) / AM5H-CI",
    category: "counter",
    input: "NPN / PNP / Contact · 30 Hz max",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/B05-AM5H-CT.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-CT_en.pdf",
    features: ["<strong>3 count modes</strong> UP / DOWN / Bi-directional A+B phase","<strong>External reset input</strong> — contact or NPN pulse","<strong>Max count 99,999</strong> (5-digit) · 999,999 (6-digit GC6)","<strong>Preset count alarm</strong> — trigger relay at target count","<strong>Encoder input compatible</strong> — 25 kHz max"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input Types","NPN open-collector · PNP · Contact"],["Max Freq","30 Hz (contact) · 25 kHz (NPN/PNP)"],["Count Range","0~99,999"],["Modes","UP / DOWN / Bi-directional"],["Alarms","1~4 Relay SPST"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V · DC 12V/24V option"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-CT","note":"5-digit Counter"},{"code":"AM5H-CI","note":"5-digit Totalizer"},{"code":"GC6","note":"6-digit Counter"}]
  },
  "28_counter_GC6": {
    mkey: "GC6",
    title: "GC6 6-digit Counter",
    sku: "GC6",
    category: "counter",
    img: "assets/images/products/B06-AM6H-C.jpg",
    pdf: "https://www.alstc.com/manual-en/GC6_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "29_counter_GR5": {
    mkey: "GR5",
    title: "5-digit Frequency / RPM Meter",
    subtitle: "Frequency 0.001 Hz ~ 10 kHz · RPM · Line Speed",
    sku: "GR5 (5-digit) / GR6 (6-digit) / AM5H-R (RPM / Line Speed)",
    category: "counter",
    input: "NPN / PNP / Contact · 0.001 Hz ~ 10 kHz",
    digits: "5-digit 0.8\" RED LED",
    alarms: "2~4 Relay SPST",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GR5.jpg",
    pdf: "https://www.alstc.com/manual-en/GR5_en.pdf",
    features: ["<strong>Ultra-wide frequency range</strong> 0.001 Hz ~ 10 kHz","<strong>Auto-scaling decimal point</strong> — kHz / Hz / mHz auto-switch","<strong>RPM mode</strong> — input PPR programmable 1~9999","<strong>Line speed</strong> mode — measure belt / conveyor speed","<strong>Peak / valley hold</strong> function built-in"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Freq Range","0.001 Hz ~ 10 kHz"],["RPM Range","0 ~ 99,999 RPM"],["Input","NPN / PNP / Contact (high 3~30V)"],["Accuracy","±(0.05% rdg + 1 count)"],["Alarms","2~4 Relay SPST"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GR5","note":"5-digit Freq / RPM"},{"code":"GR6","note":"6-digit Freq / RPM"},{"code":"AM5H-R","note":"RPM / Line Speed controller"},{"code":"GL","note":"Length Encoder"}]
  },
  "30_counter_AM5H-R": {
    mkey: "AM5H-R",
    title: "AM5H-R RPM / Line Speed",
    sku: "AM5H-R",
    category: "counter",
    img: "assets/images/products/GR5.jpg",
    pdf: "https://www.alstc.com/manual-en/GR5_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "31_counter_GL": {
    mkey: "GL",
    title: "GL Length Encoder",
    sku: "GL",
    category: "counter",
    img: "assets/images/products/GL.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-CT_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "32_counter_AM5S-C": {
    mkey: "AM5S-C",
    title: "AM5S-C 24x48 Counter",
    sku: "AM5S-C",
    category: "counter",
    img: "assets/images/products/A13-AM5S-A.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5S-A_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "33_iso_GT": {
    mkey: "GT",
    title: "12 mm Slim Signal Isolator",
    subtitle: "Ultra-slim 12 mm DIN-rail · AC / DC / Trms / PT-100 · 3-port isolation",
    sku: "GT (single) / GTD (dual output)",
    category: "iso",
    input: "AC / DC / AC Trms / PT-100 / mV",
    digits: "— (no display)",
    alarms: "—",
    retrans: "0~10V / 4~20mA (1 or 2 ch)",
    comm: "—",
    cutout: "DIN-rail 12 mm width",
    img: "assets/images/products/GT.jpg",
    pdf: "https://www.alstc.com/manual-en/GT_en.pdf",
    features: ["<strong>Ultra-slim 12 mm width</strong> — 50% thinner than standard isolators","<strong>3-port isolation</strong> Input / Output / Power each 2 kV isolated","<strong>One model covers 5 input types</strong> AC · DC · Trms · PT-100 · mV","<strong>1 or 2 isolated outputs</strong> (GT single · GTD dual)","<strong>200% calibration stability</strong> over temperature"],
    specs1: [["Input Types","AC / DC / AC True RMS / PT-100 RTD / mV"],["Input Ranges","User-configured via DIP switch"],["Output","0~10 Vdc or 4~20 mAdc (isolated)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Isolation","2,000 VDC · 3-port"],["Bandwidth","DC ~ 1 kHz (-3dB)"]],
    specs2: [["Supply","DC 12~24 V (wide range)"],["Current","≤ 80 mA @ 24V"],["Temp","-20°C ~ +70°C"],["Mounting","DIN-rail TS35"],["Width","12 mm"],["Weight","≈ 45 g"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GT","note":"Slim single-channel"},{"code":"GTD","note":"Slim dual-output"}]
  },
  "34_iso_AT": {
    mkey: "AT",
    title: "23 mm Standard Signal Isolator",
    subtitle: "Standard 23 mm DIN-rail · wide supply · AC / DC / PT-100",
    sku: "AT (single) / ATD (dual output)",
    category: "iso",
    input: "AC / DC / PT-100 / 4~20mA",
    digits: "— (no display)",
    alarms: "—",
    retrans: "0~10V / 4~20mA (1 or 2 ch)",
    comm: "—",
    cutout: "DIN-rail 23 mm width",
    img: "assets/images/products/E01-AT.jpg",
    pdf: "https://www.alstc.com/manual-en/AT_en.pdf",
    features: ["<strong>Wide supply 10~32 VDC</strong> — 12V or 24V single-SKU coverage","<strong>2,500 VDC isolation</strong> — higher than slim series","<strong>Front-panel calibration pots</strong> — field-adjustable zero & span","<strong>23 mm standard width</strong> — fits any DIN-rail cabinet"],
    specs1: [["Input","AC / DC / PT-100 / 4~20mA"],["Output","0~10V or 4~20mA isolated"],["Accuracy","±0.1% FS"],["Isolation","2,500 VDC 3-port"],["Bandwidth","DC ~ 800 Hz"],["Response","< 200 ms"]],
    specs2: [["Supply","DC 10~32 V wide"],["Current","≤ 100 mA"],["Temp","-20°C ~ +65°C"],["Mount","DIN-rail TS35"],["Width","23 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AT","note":"Standard single"},{"code":"ATD","note":"Standard dual-output"}]
  },
  "35_iso_ATM-A": {
    mkey: "ATM-A",
    title: "5-digit Display Isolator",
    subtitle: "Isolated transmitter with 5-digit display · analog / pulse input",
    sku: "ATM-A (analog) / ATM-R (pulse / flow)",
    category: "iso",
    input: "0~10V / 4~20mA analog or Pulse / NPN encoder",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm + DIN-rail isolator",
    img: "assets/images/products/E05-ATM-A.jpg",
    pdf: "https://www.alstc.com/manual-en/ATM-A_en.pdf",
    features: ["<strong>Display + Isolator in one</strong> — no two devices needed","<strong>Front-panel programming</strong> — no software required","<strong>Analog or Pulse input</strong> — ATM-A / ATM-R variants","<strong>RS-485 MODBUS RTU included</strong> — SCADA integration"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","Analog 0~10V/4~20mA or Pulse 0~250 Hz"],["Output","0~10V/4~20mA isolated 2 kV"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V or DC 24V"],["Power","≤ 6 VA"],["Temp","-10°C ~ +70°C"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"ATM-A","note":"Analog display isolator"},{"code":"ATM-R","note":"Pulse / Flow display isolator"}]
  },
  "36_iso_GMTA": {
    mkey: "GMTA",
    title: "GMTA 5-digit Analog Isolator",
    sku: "GMTA",
    category: "iso",
    img: "assets/images/products/E05-ATM-A.jpg",
    pdf: "https://www.alstc.com/manual-en/ATM-A_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "37_iso_KFT": {
    mkey: "KFT",
    title: "KFT-A Flow Isolator",
    sku: "KFT",
    category: "iso",
    img: "assets/images/products/D01-AM5H-F.jpg",
    pdf: "https://www.alstc.com/manual-en/GT_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "38_comm_AM5H-S": {
    mkey: "AM5H-S",
    title: "AM5H-S Comm Display",
    sku: "AM5H-S",
    category: "comm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "39_comm_GMTS": {
    mkey: "GMTS",
    title: "GMTS Comm Transmitter",
    sku: "GMTS",
    category: "comm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/GT_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "40_resist_AMB": {
    mkey: "AMB",
    title: "4-digit Voltage / Current Indicator",
    subtitle: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell — 6-in-1 input",
    sku: "AMB-A / AMB-D / AMB-M",
    category: "vi",
    input: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell",
    digits: "4-digit 0.8\" RED LED · -9999 ~ 9999",
    alarms: "2 Relay SPST (suffix -M)",
    retrans: "None",
    comm: "—",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/AMB.jpg",
    pdf: "https://www.alstc.com/manual-en/AMB_en.pdf",
    features: ["Multiple Input types / display selectable","CE approved","Max. Hold / Data Hold / Reset functions","High stability · non-flammable PC case (high safety)","0.8\" high-brightness RED LED · range -9999 ~ 9999 · decimal point selectable","Measures: AC/DC Voltage, AC/DC Current, Potentiometer, Resistor, PT-100 RTD, Load Cell","Accuracy: ±0.1% FS ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell) · ±0.2% FS ±1 digit (AC)","Waterproof version available — IP 65"],
    specs1: [["Accuracy DC","±0.1% F.S. ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell)"],["Accuracy AC","±0.2% F.S. ±1 digit"],["Display","High-brightness RED LED · 20.3 mm (0.8\")"],["Sampling Time","16 cycles / sec"],["Display Range","-9999 ~ 9999"],["Zero Adjustment","-9999 ~ 9999"],["Over Range Indication","doFL or -doFL / -iOFL"],["Polarity Indication","Automatic with ± indication"],["Parameters Setting","Push buttons"],["Back-Up Memory","EEPROM"],["Temperature Coefficient","100 ppm / °C (0 ~ 60°C)"],["Input Impedance","Voltage: >2 V for 20 kΩ/V · ≤2 V for 200 MΩ · Current: ≤0.2 A at 100 mV · ≤0.2 A at 1 V"],["Relay","6C 2 Relays (no relay 3 A)"]],
    specs2: [["Operating Temp / Humidity","-10°C ~ +60°C · 20~90% RH (non-condensing)"],["Storage Temp / Humidity","-40°C ~ +80°C · 20~90% RH (non-condensing)"],["Power Supply","AC/DC 100~240 V · AC/DC 22~60 V"],["Power Consumption","≤ 5 VA"],["Withstand Voltage","2 kVac / 1 min (Input / Power)"],["Gross Weight","< 0.3 kg"]],
    variants: [{"code":"AMB-A","note":"AC input"},{"code":"AMB-D","note":"DC input"},{"code":"AMB-M","note":"True RMS + 2 relays"}]
  },
  "41_resist_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "42_resist_AMB": {
    mkey: "AMB",
    title: "4-digit Voltage / Current Indicator",
    subtitle: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell — 6-in-1 input",
    sku: "AMB-A / AMB-D / AMB-M",
    category: "vi",
    input: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell",
    digits: "4-digit 0.8\" RED LED · -9999 ~ 9999",
    alarms: "2 Relay SPST (suffix -M)",
    retrans: "None",
    comm: "—",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/AMB.jpg",
    pdf: "https://www.alstc.com/manual-en/AMB_en.pdf",
    features: ["Multiple Input types / display selectable","CE approved","Max. Hold / Data Hold / Reset functions","High stability · non-flammable PC case (high safety)","0.8\" high-brightness RED LED · range -9999 ~ 9999 · decimal point selectable","Measures: AC/DC Voltage, AC/DC Current, Potentiometer, Resistor, PT-100 RTD, Load Cell","Accuracy: ±0.1% FS ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell) · ±0.2% FS ±1 digit (AC)","Waterproof version available — IP 65"],
    specs1: [["Accuracy DC","±0.1% F.S. ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell)"],["Accuracy AC","±0.2% F.S. ±1 digit"],["Display","High-brightness RED LED · 20.3 mm (0.8\")"],["Sampling Time","16 cycles / sec"],["Display Range","-9999 ~ 9999"],["Zero Adjustment","-9999 ~ 9999"],["Over Range Indication","doFL or -doFL / -iOFL"],["Polarity Indication","Automatic with ± indication"],["Parameters Setting","Push buttons"],["Back-Up Memory","EEPROM"],["Temperature Coefficient","100 ppm / °C (0 ~ 60°C)"],["Input Impedance","Voltage: >2 V for 20 kΩ/V · ≤2 V for 200 MΩ · Current: ≤0.2 A at 100 mV · ≤0.2 A at 1 V"],["Relay","6C 2 Relays (no relay 3 A)"]],
    specs2: [["Operating Temp / Humidity","-10°C ~ +60°C · 20~90% RH (non-condensing)"],["Storage Temp / Humidity","-40°C ~ +80°C · 20~90% RH (non-condensing)"],["Power Supply","AC/DC 100~240 V · AC/DC 22~60 V"],["Power Consumption","≤ 5 VA"],["Withstand Voltage","2 kVac / 1 min (Input / Power)"],["Gross Weight","< 0.3 kg"]],
    variants: [{"code":"AMB-A","note":"AC input"},{"code":"AMB-D","note":"DC input"},{"code":"AMB-M","note":"True RMS + 2 relays"}]
  },
  "43_loadcell_AMB": {
    mkey: "AMB",
    title: "4-digit Voltage / Current Indicator",
    subtitle: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell — 6-in-1 input",
    sku: "AMB-A / AMB-D / AMB-M",
    category: "vi",
    input: "AC / DC Voltage · AC / DC Current · Potentiometer · Resistor · PT-100 · Load Cell",
    digits: "4-digit 0.8\" RED LED · -9999 ~ 9999",
    alarms: "2 Relay SPST (suffix -M)",
    retrans: "None",
    comm: "—",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/AMB.jpg",
    pdf: "https://www.alstc.com/manual-en/AMB_en.pdf",
    features: ["Multiple Input types / display selectable","CE approved","Max. Hold / Data Hold / Reset functions","High stability · non-flammable PC case (high safety)","0.8\" high-brightness RED LED · range -9999 ~ 9999 · decimal point selectable","Measures: AC/DC Voltage, AC/DC Current, Potentiometer, Resistor, PT-100 RTD, Load Cell","Accuracy: ±0.1% FS ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell) · ±0.2% FS ±1 digit (AC)","Waterproof version available — IP 65"],
    specs1: [["Accuracy DC","±0.1% F.S. ±1 digit (DC / Potentiometer / Resistor / PT-100 / Load Cell)"],["Accuracy AC","±0.2% F.S. ±1 digit"],["Display","High-brightness RED LED · 20.3 mm (0.8\")"],["Sampling Time","16 cycles / sec"],["Display Range","-9999 ~ 9999"],["Zero Adjustment","-9999 ~ 9999"],["Over Range Indication","doFL or -doFL / -iOFL"],["Polarity Indication","Automatic with ± indication"],["Parameters Setting","Push buttons"],["Back-Up Memory","EEPROM"],["Temperature Coefficient","100 ppm / °C (0 ~ 60°C)"],["Input Impedance","Voltage: >2 V for 20 kΩ/V · ≤2 V for 200 MΩ · Current: ≤0.2 A at 100 mV · ≤0.2 A at 1 V"],["Relay","6C 2 Relays (no relay 3 A)"]],
    specs2: [["Operating Temp / Humidity","-10°C ~ +60°C · 20~90% RH (non-condensing)"],["Storage Temp / Humidity","-40°C ~ +80°C · 20~90% RH (non-condensing)"],["Power Supply","AC/DC 100~240 V · AC/DC 22~60 V"],["Power Consumption","≤ 5 VA"],["Withstand Voltage","2 kVac / 1 min (Input / Power)"],["Gross Weight","< 0.3 kg"]],
    variants: [{"code":"AMB-A","note":"AC input"},{"code":"AMB-D","note":"DC input"},{"code":"AMB-M","note":"True RMS + 2 relays"}]
  },
  "44_loadcell_AM5H-A": {
    mkey: "AM5H-A",
    title: "5-digit Smart Voltage / Current Controller",
    subtitle: "Microprocessor-programmable · 1–4 Alarms · Isolated Retrans · RS-485 MODBUS RTU",
    sku: "AM5H-A-A / -D / -M",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolated 2 kV",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm (48×96 panel)",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: ["<strong>Microprocessor-controlled</strong> — stable across noise & load variations","<strong>Isolated 2,000 VAC/min</strong> — Input, Output, Power & Enclosure","<strong>Auto-calibration & auto-zero</strong> — drift-free readings over years","<strong>MODBUS RTU standard</strong> — integrate with PLC / SCADA / HMI","<strong>Flame-retardant PC (UL94 V-0)</strong> — industrial-grade safety","<strong>Full-voltage supply AC 100~240 V</strong> — single SKU for all regions"],
    specs1: [["Display","5-digit 0.8\" RED LED · Auto-ranging"],["Input Types","AC / DC / True RMS (suffix -A / -D / -M)"],["Ranges","V: 0~500 V · A: 0~5 A (CT 5A)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Sampling","10 Hz"],["Overload","2× continuous · 10× 10 sec"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA isolated 2 kV"],["Comm","RS-485 MODBUS RTU · 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10% 50/60 Hz"],["Power","≤ 5 VA"],["Withstand","2,000 VAC/min all ports"],["Temp","-10°C ~ +70°C"],["Humidity","20~90% RH non-condensing"],["Enclosure","PC UL94 V-0"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 87 mm"],["Weight","≈ 180 g"],["Cert","CE (EN 61000-6-2/4 · EN 61010-1) · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-A-A","note":"AC input"},{"code":"AM5H-A-D","note":"DC input"},{"code":"AM5H-A-M","note":"True RMS input"}]
  },
  "45_loadcell_LVDT": {
    mkey: "LVDT",
    title: "LVDT-M Displacement Meter",
    sku: "LVDT",
    category: "loadcell",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-A_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "46_display_GA5": {
    mkey: "GA5",
    title: "5-digit Panel Meter",
    subtitle: "5-digit AC / DC / True RMS panel meter · 1-4 relay · retransmission optional",
    sku: "GA5-A / GA5-D / GA5-M / GA5-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolable",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/GA5_en.pdf",
    features: ["<strong>1-digit higher resolution</strong> than GA4 — 5-digit readout for precision","<strong>1~4 relay outputs</strong> configurable independently","<strong>Isolated retransmission</strong> 0~10 Vdc or 4~20 mAdc","<strong>GA5-2 pressure variant</strong> 4~20 mA input standard","<strong>CT 5A input</strong> supported for high-current applications"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Ranges","V: 0~500 V · A: 0~5 A · CT 5A"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA · Isolated 2 kV"],["Sampling","8 Hz"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 80 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA5-A","note":"AC"},{"code":"GA5-D","note":"DC"},{"code":"GA5-M","note":"True RMS"},{"code":"GA5-2","note":"Pressure"}]
  },
  "47_display_GA5": {
    mkey: "GA5",
    title: "5-digit Panel Meter",
    subtitle: "5-digit AC / DC / True RMS panel meter · 1-4 relay · retransmission optional",
    sku: "GA5-A / GA5-D / GA5-M / GA5-2 (Pressure)",
    category: "vi",
    input: "AC / DC / True RMS",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA isolable",
    comm: "—",
    cutout: "45×92 mm",
    img: "assets/images/products/GA5.jpg",
    pdf: "https://www.alstc.com/manual-en/GA5_en.pdf",
    features: ["<strong>1-digit higher resolution</strong> than GA4 — 5-digit readout for precision","<strong>1~4 relay outputs</strong> configurable independently","<strong>Isolated retransmission</strong> 0~10 Vdc or 4~20 mAdc","<strong>GA5-2 pressure variant</strong> 4~20 mA input standard","<strong>CT 5A input</strong> supported for high-current applications"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input","AC / DC / True RMS"],["Ranges","V: 0~500 V · A: 0~5 A · CT 5A"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Alarms","1~4 Relay SPST 250 VAC / 3A"],["Retrans","0~10V / 4~20mA · Isolated 2 kV"],["Sampling","8 Hz"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Dimensions","48 × 96 × 80 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GA5-A","note":"AC"},{"code":"GA5-D","note":"DC"},{"code":"GA5-M","note":"True RMS"},{"code":"GA5-2","note":"Pressure"}]
  },
  "48_display_AM5H-CT": {
    mkey: "AM5H-CT",
    title: "5-digit Programmable Counter",
    subtitle: "UP / DOWN / BI-DIRECTIONAL · NPN / PNP / Contact input",
    sku: "AM5H-CT (5-digit) / GC6 (6-digit) / AM5H-CI",
    category: "counter",
    input: "NPN / PNP / Contact · 30 Hz max",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~4 Relay SPST 3A",
    retrans: "0~10V / 4~20mA",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GR5.jpg",
    pdf: "https://www.alstc.com/manual-en/AM5H-CT_en.pdf",
    features: ["<strong>3 count modes</strong> UP / DOWN / Bi-directional A+B phase","<strong>External reset input</strong> — contact or NPN pulse","<strong>Max count 99,999</strong> (5-digit) · 999,999 (6-digit GC6)","<strong>Preset count alarm</strong> — trigger relay at target count","<strong>Encoder input compatible</strong> — 25 kHz max"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Input Types","NPN open-collector · PNP · Contact"],["Max Freq","30 Hz (contact) · 25 kHz (NPN/PNP)"],["Count Range","0~99,999"],["Modes","UP / DOWN / Bi-directional"],["Alarms","1~4 Relay SPST"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V · DC 12V/24V option"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"AM5H-CT","note":"5-digit Counter"},{"code":"AM5H-CI","note":"5-digit Totalizer"},{"code":"GC6","note":"6-digit Counter"}]
  },
  "49_sensor_GT": {
    mkey: "GT",
    title: "12 mm Slim Signal Isolator",
    subtitle: "Ultra-slim 12 mm DIN-rail · AC / DC / Trms / PT-100 · 3-port isolation",
    sku: "GT (single) / GTD (dual output)",
    category: "iso",
    input: "AC / DC / AC Trms / PT-100 / mV",
    digits: "— (no display)",
    alarms: "—",
    retrans: "0~10V / 4~20mA (1 or 2 ch)",
    comm: "—",
    cutout: "DIN-rail 12 mm width",
    img: "assets/images/products/GT.jpg",
    pdf: "https://www.alstc.com/manual-en/GT_en.pdf",
    features: ["<strong>Ultra-slim 12 mm width</strong> — 50% thinner than standard isolators","<strong>3-port isolation</strong> Input / Output / Power each 2 kV isolated","<strong>One model covers 5 input types</strong> AC · DC · Trms · PT-100 · mV","<strong>1 or 2 isolated outputs</strong> (GT single · GTD dual)","<strong>200% calibration stability</strong> over temperature"],
    specs1: [["Input Types","AC / DC / AC True RMS / PT-100 RTD / mV"],["Input Ranges","User-configured via DIP switch"],["Output","0~10 Vdc or 4~20 mAdc (isolated)"],["Accuracy","±(0.1% rdg + 0.1% FS)"],["Isolation","2,000 VDC · 3-port"],["Bandwidth","DC ~ 1 kHz (-3dB)"]],
    specs2: [["Supply","DC 12~24 V (wide range)"],["Current","≤ 80 mA @ 24V"],["Temp","-20°C ~ +70°C"],["Mounting","DIN-rail TS35"],["Width","12 mm"],["Weight","≈ 45 g"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GT","note":"Slim single-channel"},{"code":"GTD","note":"Slim dual-output"}]
  },
  "50_sensor_KFM": {
    mkey: "KFM",
    title: "GFS Impeller Flow Sensor",
    sku: "KFM",
    category: "sensor",
    img: "assets/images/products/D01-AM5H-F.jpg",
    pdf: "https://www.alstc.com/manual-en/GTA_en.pdf",
    features: [],
    specs1: [],
    specs2: [],
    variants: []
  },
  "51_sensor_GR5": {
    mkey: "GR5",
    title: "5-digit Frequency / RPM Meter",
    subtitle: "Frequency 0.001 Hz ~ 10 kHz · RPM · Line Speed",
    sku: "GR5 (5-digit) / GR6 (6-digit) / AM5H-R (RPM / Line Speed)",
    category: "counter",
    input: "NPN / PNP / Contact · 0.001 Hz ~ 10 kHz",
    digits: "5-digit 0.8\" RED LED",
    alarms: "2~4 Relay SPST",
    retrans: "0~10V / 4~20mA isolated",
    comm: "RS-485 MODBUS RTU",
    cutout: "45×92 mm",
    img: "assets/images/products/GL.jpg",
    pdf: "https://www.alstc.com/manual-en/GR5_en.pdf",
    features: ["<strong>Ultra-wide frequency range</strong> 0.001 Hz ~ 10 kHz","<strong>Auto-scaling decimal point</strong> — kHz / Hz / mHz auto-switch","<strong>RPM mode</strong> — input PPR programmable 1~9999","<strong>Line speed</strong> mode — measure belt / conveyor speed","<strong>Peak / valley hold</strong> function built-in"],
    specs1: [["Display","5-digit 0.8\" RED LED"],["Freq Range","0.001 Hz ~ 10 kHz"],["RPM Range","0 ~ 99,999 RPM"],["Input","NPN / PNP / Contact (high 3~30V)"],["Accuracy","±(0.05% rdg + 1 count)"],["Alarms","2~4 Relay SPST"],["Retrans","0~10V / 4~20mA"],["Comm","RS-485 MODBUS RTU"]],
    specs2: [["Supply","AC 100~240 V"],["Power","≤ 5 VA"],["Temp","-10°C ~ +70°C"],["Cutout","45 × 92 mm"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"GR5","note":"5-digit Freq / RPM"},{"code":"GR6","note":"6-digit Freq / RPM"},{"code":"AM5H-R","note":"RPM / Line Speed controller"},{"code":"GL","note":"Length Encoder"}]
  },
  "52_sensor_APM": {
    mkey: "APM",
    title: "96×96 mm 3-Phase Multi-Function Power Meter",
    subtitle: "3-phase (3P3W / 3P4W) · kW / kvar / kVA · PF · harmonics · RS-485",
    sku: "APM (standard) / APM-W (Watt-hour)",
    category: "power",
    input: "1P2W / 1P3W / 3P3W / 3P4W",
    digits: "5-digit 0.8\" RED LED",
    alarms: "1~2 Relay",
    retrans: "—",
    comm: "RS-485 MODBUS RTU",
    cutout: "88×88 mm (96×96 panel)",
    img: "assets/images/products/A11-APM.jpg",
    pdf: "https://www.alstc.com/manual-en/APM_en.pdf",
    features: ["<strong>All 4 wiring modes</strong> 1P2W / 1P3W / 3P3W / 3P4W","<strong>Measures V, A, kW, kvar, kVA, PF, Hz</strong> · 360° phase angle","<strong>THD total harmonic distortion</strong> voltage & current","<strong>RS-485 MODBUS RTU</strong> — direct SCADA integration","<strong>Front-panel CT ratio setting</strong> — no DIP switch needed"],
    specs1: [["Display","5-digit 0.8\" RED LED · 5 parameters cycling"],["Input","1P2W/1P3W/3P3W/3P4W auto-detect"],["Voltage Range","AC 10~600 V L-L"],["Current Range","CT 5A secondary · up to 1000A primary"],["Accuracy","±0.2% FS for all power parameters"],["Alarms","1~2 Relay SPST"],["Comm","RS-485 MODBUS RTU 9600 bps"]],
    specs2: [["Supply","AC 100~240 V ±10%"],["Power","≤ 6 VA"],["Temp","-10°C ~ +60°C"],["Cutout","88 × 88 mm"],["Dimensions","96 × 96 × 85 mm"],["Weight","≈ 300 g"],["Cert","CE · RoHS"],["Warranty","24 months"]],
    variants: [{"code":"APM","note":"3-phase multi-function"},{"code":"APM-W","note":"with Watt-hour totalizer"}]
  }
};

/* ============ KEY NORMALIZATION ============ */
var NUCSEN_KEY_MAP = {
  'AM5H-A': 'AM5H_A',
  'AM5H-A-A': 'AM5H_A',
  'AM5H-A-D': 'AM5H_A',
  'AM5H-A-M': 'AM5H_A',
  'AM5H-T': 'AM5H_T',
  'AM5H-CT': 'AM5H_CT',
  'AM5H-R': 'GR5',
  'AM5H-CI': 'AM5H_CT',
  'AM5S-A': 'AM5S_A',
  'AM5S-A-T': 'AM5S_A',
  'AM5P-W': 'AM5P_W',
  'AM5P-V': 'AM5P_W',
  'AM5P-C': 'AM5P_W',
  'AM5P-FW': 'AM5P_W',
  'AM5H-BA': 'AM5H_A',
  'AM5H-BD': 'AM5H_A',
  'AM5H-BM': 'AM5H_A',
  'APM-W': 'APM',
  'GT': 'GT',
  'GTD': 'GT',
  'ATD': 'AT',
  'ATM-R': 'ATM_A',
  'LM5-T': 'LM5',
  'LM5-2': 'LM5',
  'GA5-2': 'GA5',
  'GA4-T': 'GA4',
  'GA4-2': 'GA4',
  'GC6': 'AM5H_CT'
};

/* ============ RENDERER ============ */
(function () {
  var params = new URLSearchParams(window.location.search);
  var m = params.get('m');
  if (!m) return;

  // 1) Exact match
  var key = m;
  // 2) Known alias mapping
  if (!NUCSEN_DB[key] && NUCSEN_KEY_MAP[m]) key = NUCSEN_KEY_MAP[m];
  // 3) Try again for any match (second level)
  if (!NUCSEN_DB[key] && NUCSEN_DB[NUCSEN_KEY_MAP[key]]) key = NUCSEN_KEY_MAP[key];
  // 4) Fuzzy contains (catch-all for variants we missed)
  if (!NUCSEN_DB[key]) {
    for (var k in NUCSEN_DB) {
      if (k.indexOf(m) !== -1 || m.indexOf(k) !== -1) { key = k; break; }
    }
  }

  var d = NUCSEN_DB[key];
  if (!d) return;

  var label = decodeURIComponent(params.get('label') || m);
  var img = decodeURIComponent(params.get('img') || '');
  var pdf = decodeURIComponent(params.get('pdf') || '');

  // --- Simple fields ---
  var h1 = document.getElementById('pdTitle');
  if (h1) h1.textContent = label;
  document.title = label + ' | Nucsen';

  var sub = document.getElementById('pdSubtitle');
  if (sub) sub.textContent = d.subtitle || '';

  var bc = document.getElementById('pdBreadcrumb');
  if (bc) bc.textContent = m;

  var sku = document.getElementById('pdSku');
  if (sku) sku.textContent = d.sku || m;

  // --- Spec Grid ---
  var sg = document.getElementById('pdSpecGrid');
  if (sg) {
    var sFields = [
      { label: 'Input', v: d.input },
      { label: 'Digits', v: d.digits },
      { label: 'Alarms', v: d.alarms },
      { label: 'Retransmission', v: d.retrans },
      { label: 'Communication', v: d.comm },
      { label: 'Cutout', v: d.cutout }
    ];
    sg.innerHTML = sFields.map(function (s) {
      return '<div><span class="text-brand-muted">' + s.label + '</span><br/><strong class="text-brand-dark">' + (s.v || 'Ã¢ÂÂ') + '</strong></div>';
    }).join('');
  }

  // --- Hero badges (series tag) ---
  var badge = document.querySelector('.flex.gap-2 .bg-brand-red');
  if (badge) {
    var series = (d.category === 'vi') ? 'V/I Series' :
                 (d.category === 'power') ? 'Power Series' :
                 (d.category === 'temp') ? 'Temp Series' :
                 (d.category === 'press') ? 'Pressure' :
                 (d.category === 'iso') ? 'Isolator' :
                 (d.category === 'counter') ? 'Counter' :
                 (d.category === 'flow') ? 'Flow' :
                 (d.category === 'comm') ? 'MODBUS' : 'Standard';
    badge.textContent = series;
  }

  // --- Main image ---
  var mi = document.getElementById('pdMainImg');
  if (img && mi) { mi.src = img; mi.alt = label; }

  // --- PDF button ---
  var pb = document.getElementById('pdPdfBtn');
  if (pdf && pb) { pb.href = pdf; }

  // --- Features ---
  var fl = document.getElementById('pdFeaturesList');
  var ft = document.getElementById('pdFeaturesTitle');
  if (ft) ft.textContent = 'What makes the ' + m + ' different?';
  if (fl && d.features && d.features.length) {
    fl.innerHTML = d.features.map(function (f) {
      return '<li class="flex gap-3"><span class="text-brand-red font-bold">Ã¢ÂÂ</span><span>' + f + '</span></li>';
    }).join('');
  }

  // --- Variants ---
  var vr = document.getElementById('pdVariants');
  if (vr && d.variants && d.variants.length) {
    vr.innerHTML = d.variants.map(function (v, i) {
      return '<div class="p-3 border border-brand-line rounded-sm ' + (i % 2 === 1 ? 'bg-brand-soft' : '') + ' flex justify-between items-center">' +
        '<div><strong>' + v.code + '</strong><div class="text-xs text-brand-muted">' + v.note + '</div></div>' +
        '<a href="contact.html?sku=' + encodeURIComponent(v.code) + '" class="text-xs font-bold text-brand-red hover:underline">Request Quote Ã¢ÂÂ</a>' +
      '</div>';
    }).join('');
  }

  // --- Spec Tables ---
  var t1 = document.getElementById('pdSpecTable1');
  var t2 = document.getElementById('pdSpecTable2');
  if (t1 && d.specs1) {
    t1.innerHTML = d.specs1.map(function (r) {
      return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
    }).join('');
  }
  if (t2 && d.specs2) {
    t2.innerHTML = d.specs2.map(function (r) {
      return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
    }).join('');
  }
})();
