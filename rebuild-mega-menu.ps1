# ============================================================
# Nucsen → Keyence-style rebuild automation
# 1. Replace header with mega-menu nav
# 2. Replace product images with real ALSTC URLs
# 3. Replace download links with real ALSTC PDF URLs
# ============================================================

# ---------- Keyence-style Header (replaces old header) ----------
$NEW_HEADER = @'
  <header class="layout-header-of-full site-header">
    <div class="container-n flex items-center justify-between h-10 bg-brand-soft text-sm py-0 border-b border-brand-line">
      <div class="flex items-center gap-4">
        <a href="tel:+886-2-8686-5330" class="flex items-center gap-1 hover:text-brand-red"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.05z"/></svg>+886-2-8686-5330</a>
        <span class="text-brand-muted">|</span>
        <a href="mailto:sales@nucsen.com" class="flex items-center gap-1 hover:text-brand-red">sales@nucsen.com</a>
      </div>
      <div class="flex items-center gap-4">
        <a href="#" class="hover:text-brand-red">Sign In</a>
        <span class="text-brand-muted">|</span>
        <span class="text-brand-muted flex items-center gap-1">🌐 Taiwan / English</span>
        <button class="p-1 hover:text-brand-red" aria-label="Search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></button>
      </div>
    </div>
    <div class="main-nav-row relative">
      <div class="container-n flex items-center justify-between h-full">
        <a href="index.html" class="flex items-center gap-2 font-extrabold text-brand-dark text-xl">
          <span class="inline-flex w-9 h-9 rounded-sm bg-brand-red items-center justify-center font-black text-white">N</span>
          Nucsen
        </a>
        <nav class="nav-global hidden md:flex items-center h-full">
          <ul class="nav-global-list flex items-center h-full">
            <li class="nav-item">
              <a class="nav-trigger" href="products.html">Products<span class="nav-arrow">▾</span></a>
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-6">
                    <div class="grid grid-cols-4 gap-6">
                      <div class="mega-col">
                        <a href="products.html#vi" class="mega-heading">Voltage / Current Meters</a>
                        <ul class="mega-sub"><li><a href="product-detail.html">AM5H-A Smart V/I Controller</a></li><li><a href="products.html#vi">LM5 Industrial V/I</a></li><li><a href="products.html#vi">GA4 / GA5 / GA6 Indicators</a></li><li><a href="products.html#vi">AM5S Compact 24×48</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#power" class="mega-heading">Power / Multi-Function</a>
                        <ul class="mega-sub"><li><a href="products.html#power">APM 96×96 Multi-Function</a></li><li><a href="products.html#power">AM5P-W / VAR / PF</a></li><li><a href="products.html#power">AM5P-FW 10-digit Watt-hour</a></li><li><a href="products.html#power">GRVA 3-Phase Protection</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#temp" class="mega-heading">Temperature Controllers</a>
                        <ul class="mega-sub"><li><a href="products.html#temp">AM5H-A-T PT-100</a></li><li><a href="products.html#temp">AM5H-T Thermocouple B/E/J/K/R/S/T</a></li><li><a href="products.html#temp">LM5-T / AM5S-A-T</a></li><li><a href="products.html#temp">AM5H-DD Temp/Humidity</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#press" class="mega-heading">Pressure / Vacuum</a>
                        <ul class="mega-sub"><li><a href="products.html#press">AM5H-A-2 Pressure Controller</a></li><li><a href="products.html#press">LM5-2 Industrial</a></li><li><a href="products.html#press">GA4 / GA5 / GA6 Pressure Indicators</a></li><li><a href="products.html#press">BPS Pressure Transmitter</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#flow" class="mega-heading">Flow / Totalizer</a>
                        <ul class="mega-sub"><li><a href="products.html#flow">GTA / GTR 10-digit Totalizer</a></li><li><a href="products.html#flow">KFM-A / KFM-R / KFM-C</a></li><li><a href="products.html#flow">KFS Compact Flow 24×48</a></li><li><a href="products.html#flow">GAH Amp / Amp-Hour</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#counter" class="mega-heading">Counters / RPM / Frequency</a>
                        <ul class="mega-sub"><li><a href="products.html#counter">AM5H-CT Batch Counter</a></li><li><a href="products.html#counter">AM6H-C / GC6 6-digit</a></li><li><a href="products.html#counter">GR5 / GR6 RPM / Freq</a></li><li><a href="products.html#counter">AM5H-R RPM / Line Speed</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#iso" class="mega-heading">Signal Isolators / Transmitters</a>
                        <ul class="mega-sub"><li><a href="products.html#iso">GT / GTD Slim Isolator</a></li><li><a href="products.html#iso">AT / ATD Analog Isolator</a></li><li><a href="products.html#iso">ATM-A / ATM-T Display TX</a></li><li><a href="products.html#iso">GMTA / GMDA Dual-Output</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#comm" class="mega-heading">MODBUS RTU / Communication</a>
                        <ul class="mega-sub"><li><a href="products.html#comm">AM5H-S Comm Display</a></li><li><a href="products.html#comm">AM5H-S01 Multi-Function Comm</a></li><li><a href="products.html#comm">GMTS Communication TX</a></li><li><a href="download.html">MODBUS RTU Protocol Manual</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#special" class="mega-heading">Resistance / Potentiometer</a>
                        <ul class="mega-sub"><li><a href="products.html#special">AMB-I / GA4-I Resistance</a></li><li><a href="products.html#special">AMB-P / GA4-P Potentiometer</a></li><li><a href="products.html#special">AM5H-A-I / LM5-I</a></li><li><a href="products.html#special">AM5H-A-P / LM5-P</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#special" class="mega-heading">Load Cell / Strain Gauge</a>
                        <ul class="mega-sub"><li><a href="products.html#special">AMB-L / GA4-L / GA5-L</a></li><li><a href="products.html#special">AM5H-A-L / LM5-L</a></li><li><a href="products.html#special">LVDT-M Displacement</a></li><li><a href="products.html#special">BLV-GM LVDT Sensor</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#special" class="mega-heading">Large Dot-Matrix Displays</a>
                        <ul class="mega-sub"><li><a href="products.html#special">GBMA V/I 10cm Display</a></li><li><a href="products.html#special">GBMT Thermocouple Display</a></li><li><a href="products.html#special">GBMC Counter Display</a></li><li><a href="products.html#special">GBMR RPM Display</a></li></ul>
                      </div>
                      <div class="mega-col">
                        <a href="products.html#special" class="mega-heading">Sensors & Accessories</a>
                        <ul class="mega-sub"><li><a href="products.html#special">GGT PT-100 / Thermocouple Sensors</a></li><li><a href="products.html#special">GFS Impeller Flow Sensor</a></li><li><a href="products.html#special">GL Length Encoder</a></li><li><a href="products.html#special">SCT Split-Core CT</a></li></ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item">
              <a class="nav-trigger" href="#">Solutions<span class="nav-arrow">▾</span></a>
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-6">
                    <h3 class="text-xs font-bold tracking-wider text-brand-muted uppercase mb-3">Industry / Application</h3>
                    <div class="grid grid-cols-6 gap-4 mb-6">
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Machine Building</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Steel Mills</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Power Generation</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1565043667867-2c9f38f7b9a7?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Water Treatment</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Petrochemical</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Semiconductor</div></a>
                    </div>
                    <h3 class="text-xs font-bold tracking-wider text-brand-muted uppercase mb-3">Resources</h3>
                    <div class="grid grid-cols-6 gap-4 mb-6">
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Case Studies</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Application Notes</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1585771724684-38269d6919d4?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">MODBUS Examples</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">White Papers</div></a>
                    </div>
                    <div class="border-t border-brand-line pt-4 text-sm">
                      <a href="contact.html" class="mr-6 hover:text-brand-red">✉️ Ask an Engineer</a>
                      <a href="contact.html" class="mr-6 hover:text-brand-red">💰 Price Inquiry</a>
                      <a href="contact.html" class="mr-6 hover:text-brand-red">🧪 Free Trial Unit</a>
                      <a href="contact.html" class="hover:text-brand-red">📦 Request Sample</a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item">
              <a class="nav-trigger" href="download.html">Downloads<span class="nav-arrow">▾</span></a>
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-6 grid grid-cols-6 gap-4">
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Catalogs</div></a>
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Data Sheets</div></a>
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Operation Manuals</div></a>
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Dimension Drawings</div></a>
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1565043667867-2c9f38f7b9a7?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">CE Certificates</div></a>
                    <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">MODBUS Protocol</div></a>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item">
              <a class="nav-trigger" href="#">Support<span class="nav-arrow">▾</span></a>
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-6">
                    <div class="grid grid-cols-6 gap-4 mb-6">
                      <a href="contact.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Product User Support</div></a>
                      <a href="contact.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Free Trial Unit</div></a>
                      <a href="contact.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Demo / Test Request</div></a>
                      <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Repair Service</div></a>
                      <a href="download.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Certified Models</div></a>
                    </div>
                    <div class="border-t border-brand-line pt-4 text-sm">
                      <a href="contact.html" class="mr-6 hover:text-brand-red">📞 +886-2-8686-5330</a>
                      <a href="mailto:sales@nucsen.com" class="mr-6 hover:text-brand-red">✉️ sales@nucsen.com</a>
                      <a href="download.html" class="hover:text-brand-red">📚 All Manuals</a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item">
              <a class="nav-trigger" href="about.html">About Us<span class="nav-arrow">▾</span></a>
              <div class="mega-menu">
                <div class="mega-menu-body">
                  <div class="container-n py-6 grid grid-cols-5 gap-4 mb-6">
                    <a href="about.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Corporate Overview</div></a>
                    <a href="about.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Our Technology</div></a>
                    <a href="about.html" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1565043667867-2c9f38f7b9a7?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Manufacturing</div></a>
                    <a href="about.html#oem" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">OEM / ODM Service</div></a>
                    <a href="#" class="solution-tile"><div class="solution-img" style="background-image:url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=400&q=70')"></div><div class="solution-label">Certifications</div></a>
                  </div>
                  <div class="border-t border-brand-line pt-4 text-sm">
                    <a href="contact.html" class="mr-6 hover:text-brand-red">Contact Us</a>
                    <a href="#" class="mr-6 hover:text-brand-red">Local Offices</a>
                    <a href="#" class="mr-6 hover:text-brand-red">Trade Shows</a>
                    <a href="#" class="hover:text-brand-red">Careers</a>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item"><a class="nav-link" href="#">Sustainability</a></li>
            <li class="nav-item"><a class="nav-link btn btn-primary ml-2" href="contact.html">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
'@

Write-Output "Header template ready (length: $($NEW_HEADER.Length))"
