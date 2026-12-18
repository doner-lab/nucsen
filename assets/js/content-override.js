/* content-override.js — runtime page decorator */
// Generated: 2026-12-18T01:35:15.933Z
window.NUCSEN_OVERRIDE = {
  "gRed": "#000000",
  "gDark": "#000000",
  "gLogo": "NUCSEN",
  "gHost": "https://doner-lab.github.io/nucsen",
  "hTitle": "",
  "hSub": "",
  "hCta": "View Products",
  "s1v": "30+",
  "s1l": "Years Experience",
  "s2v": "500+",
  "s2l": "Models",
  "s3v": "100k+",
  "s3l": "Units Shipped",
  "s4v": "40+",
  "s4l": "Countries",
  "aTitle": "About Alish Technology",
  "aBody": "Founded in 1993, Alish Technology Co., Ltd. is a leading manufacturer of industrial panel meters, controllers, and signal isolators based in Taiwan. Our Nucsen international brand serves customers across 40+ countries with reliable, CE-approved instruments for power, temperature, pressure, and process measurement.\n\nWith over 30 years of R&D experience and a factory equipped with SMT production lines, we offer both standard catalog models and OEM / ODM customization for panel builders, system integrators, and industrial equipment manufacturers worldwide.",
  "f1": "SMT Automated Production Line",
  "f2": "EMC / ESD Testing Laboratory",
  "f3": "30+ Years Industrial R&D",
  "cCo": "Alish Technology Co., Ltd.",
  "cMail": "sales@nucsen.com",
  "cTel": "+886-2-8686-5330",
  "cFax": "+886-2-8686-5331",
  "cAddr": "No. 8, Lane 12, Fuxing Rd, Xizhi Dist, New Taipei City 221, Taiwan",
  "cOk": "✓ 感谢您的咨询，我们会在 1-2 个工作日内回复。",
  "dTitle": "Downloads — Datasheets & Catalogs",
  "dSub": "Download the latest product datasheets, catalogs, and technical documentation for all Nucsen instrument models. All PDFs are hosted on the official Alish Technology website.",
  "ftCo": "Alish Technology Co., Ltd.",
  "ftBr": "Nucsen",
  "ftYr": "2025",
  "ftCn": "China",
  "nav_vi": "Voltage / Current Meters",
  "nav_power": "Power / Multi-Function",
  "nav_temp": "Temperature Controllers",
  "nav_press": "Pressure / Vacuum",
  "nav_flow": "Flow / Totalizer",
  "nav_counter": "Counters / RPM / Freq",
  "nav_iso": "Signal Isolators",
  "nav_comm": "MODBUS / RS-485",
  "nav_resist": "Resistance / Potentio",
  "nav_loadcell": "Load Cell / Strain",
  "nav_display": "Dot-Matrix Displays",
  "nav_sensor": "Sensors & Accessories",
  "pTitle": "Industrial Panel Meters & Controllers",
  "pSub": "Alish Technology — Taiwan's leading manufacturer of industrial instruments since 1993",
  "dWarranty": "12 months",
  "dOrigin": "China",
  "dQuote": "contact.html?sku=",
  "dPdfBtn": "📄 Download Datasheet",
  "v1": "-A | AC input",
  "v2": "-D | DC input",
  "v3": "-R | with 2 relays",
  "nProducts": "Products",
  "nSolutions": "Solutions",
  "nDownloads": "Downloads",
  "nSupport": "Support",
  "nAbout": "About Us",
  "nContact": "Contact Us",
  "seoHost": "https://doner-lab.github.io/nucsen"
};
(function(){
  var o=window.NUCSEN_OVERRIDE; if(!o)return;
  function q(s){return document.querySelector(s)}
  // 主题变量
  if(o.gRed){document.documentElement.style.setProperty("--brand-red",o.gRed)}
  // 品牌 Logo
  if(o.gLogo){document.querySelectorAll(".logo-text, .site-header .font-extrabold, footer .font-extrabold").forEach(function(el){el.textContent=o.gLogo})}
  // 首页 Hero
  if(o.hTitle){var h=q(".hero-title h1")||q("h1");if(h)h.innerHTML=o.hTitle}
  if(o.hSub){var s=q(".hero-sub, .hero p.text-lg");if(s)s.textContent=o.hSub}
  if(o.hCta){var c=q(".hero .btn-primary, .hero a.btn");if(c)c.textContent=o.hCta}
  // Stats 数字
  ["s1v","s2v","s3v","s4v"].forEach(function(k,i){var v=o[k];if(v){var n=document.querySelectorAll(".stat-num, [data-stat]");if(n[i])n[i].textContent=v}})
  ["s1l","s2l","s3l","s4l"].forEach(function(k,i){var v=o[k];if(v){var n=document.querySelectorAll(".stat-label");if(n[i])n[i].textContent=v}})
  // 导航文字
  if(o.nProducts){var np=document.querySelectorAll(".nav-item")[0];if(np)np.firstChild.textContent=o.nProducts}
  if(o.nAbout){var na=document.querySelectorAll(".nav-item").forEach(function(x){if(x.textContent.match(/About|关于/))x.firstChild.textContent=o.nAbout})}
  // 页脚
  if(o.ftCo){var fc=q("footer .footer-company, .site-footer p");if(fc)fc.textContent=o.ftCo}
  if(o.ftYr){document.title=document.title.replace(/\d{4}/,o.ftYr)}
})();
