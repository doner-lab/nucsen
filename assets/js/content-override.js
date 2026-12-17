/* Nucsen Admin Content Override Runtime
   发布后：把 admin 导出的 content-override.json 内容粘到这里即可
   或者：<script>window.NUCSEN_OVERRIDE = {...}</script> 直接内嵌
*/
(function(){
  const ov = window.NUCSEN_OVERRIDE || {};
  if(!ov || Object.keys(ov).length === 0) return;

  // 辅助：找到元素并替换
  function setText(selector, html){
    if(!html) return;
    const el = document.querySelector(selector);
    if(el) el.innerHTML = html;
  }
  function setValue(selector, val){
    if(val === undefined || val === null) return;
    const el = document.querySelector(selector);
    if(el) el.value = val;
  }
  function setAttr(selector, attr, val){
    if(!val) return;
    const el = document.querySelector(selector);
    if(el) el.setAttribute(attr, val);
  }
  function setCSSVar(name, val){
    if(!val) return;
    document.documentElement.style.setProperty(name, val);
  }

  // ==== 全局 ====
  if(ov.global){
    setCSSVar('--brand-red', ov.global.brandRed);
    setCSSVar('--brand-dark', ov.global.brandDark);
    setText('.site-logo-text', ov.global.logoText);
  }

  // ==== 首页 Hero ====
  if(ov.home){
    setText('.hero-title h1', ov.home.title);
    setText('.hero-subtitle, .hero-desc', ov.home.subtitle);
    setText('.hero-cta-btn', ov.home.ctaText);
    // Stats 数字块
    if(ov.home.stats){
      const stats = ov.home.stats;
      const statEls = document.querySelectorAll('.stat-card, [class*="stat-"]');
      // 简化：直接写固定 id
      setText('#stat1-num', stats.num1); setText('#stat1-label', stats.label1);
      setText('#stat2-num', stats.num2); setText('#stat2-label', stats.label2);
      setText('#stat3-num', stats.num3); setText('#stat3-label', stats.label3);
      setText('#stat4-num', stats.num4); setText('#stat4-label', stats.label4);
    }
  }

  // ==== 关于页 ====
  if(ov.about){
    setText('.about-story h2, #about-story h2', ov.about.storyTitle);
    setText('.about-story p, .about-story-content, #about-story-body', ov.about.storyBody);
    // Key Facilities
    if(ov.about.facilities){
      const fs = ov.about.facilities;
      setText('#facility-1', fs.f1); setText('#facility-2', fs.f2); setText('#facility-3', fs.f3);
    }
  }

  // ==== 联系页 ====
  if(ov.contact){
    setText('#co-company, .contact-company', ov.contact.company);
    setText('#co-email, .contact-email', ov.contact.email);
    setText('#co-phone, .contact-phone', ov.contact.phone);
    setText('#co-fax, .contact-fax', ov.contact.fax);
    setText('#co-address, .contact-address', ov.contact.address);
    setText('#form-success-text', ov.contact.successMsg);
  }

  // ==== 下载页 ====
  if(ov.download){
    setText('.page-hero h1, .download-title', ov.download.title);
    setText('.page-hero p, .download-subtitle', ov.download.subtitle);
  }

  // ==== 页脚 ====
  if(ov.footer){
    setText('.footer-company, #footer-company', ov.footer.company);
    setText('.footer-brand, #footer-brand', ov.footer.brand);
    setText('.footer-year, #footer-year', ov.footer.year);
    setText('.footer-origin, #footer-origin', ov.footer.origin);
    setText('.footer-copyright', (ov.footer.copyright || `© ${ov.footer.year || 2025} ${ov.footer.company || 'Nucsen'}. All rights reserved.`));
  }

  // ==== 导航 ====
  if(ov.nav){
    // mega-menu 分类名（如果存在）
    Object.keys(ov.nav).forEach(k=>{
      setText('#nav-'+k, ov.nav[k]);
    });
  }

  console.log('[content-override] applied', Object.keys(ov).length, 'sections');
})();
