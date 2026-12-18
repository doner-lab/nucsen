/* content-override.js — runtime decorator (safe version) */
(function(){
  try{
    var B = null;
    // 旧版 admin 可能写 window.NUCSEN_OVERRIDE 格式
    if(window.NUCSEN_OVERRIDE && typeof window.NUCSEN_OVERRIDE === 'object'){
      B = window.NUCSEN_OVERRIDE;
    }
    if(!B) return;
    function q(s){try{return document.querySelector(s)}catch(e){return null}}
    function qa(s){try{return document.querySelectorAll(s)}catch(e){return []}}
    // Theme
    var themeCss = '';
    if(B.gRed) themeCss += '--brand-red: '+B.gRed+';';
    if(B.gDark) themeCss += '.site-header, .site-footer { background: '+B.gDark+' !important; }';
    if(themeCss){
      var st=document.createElement('style'); st.textContent=themeCss; document.head.appendChild(st);
    }
    // Hero
    if(B.hTitle){ var h=q('.hero-title h1')||q('.hero h1'); if(h) h.innerHTML=B.hTitle; }
    if(B.hSub){ var hs=q('.hero-sub')||q('.hero p.text-lg'); if(hs) hs.textContent=B.hSub; }
    if(B.hCta){ var hc=q('.hero .btn-primary'); if(hc) hc.textContent=B.hCta; }
    // Stats
    var statNums=qa('.stat-num, [data-stat]');
    var statLabels=qa('.stat-label');
    var stats=[[B.s1v,B.s1l],[B.s2v,B.s2l],[B.s3v,B.s3l],[B.s4v,B.s4l]];
    stats.forEach(function(s,i){
      if(s[0] && statNums[i]) statNums[i].textContent=s[0];
      if(s[1] && statLabels[i]) statLabels[i].textContent=s[1];
    });
    // Footer year
    if(B.ftYr){ document.title=document.title.replace(/\d{4}/,B.ftYr); }
  }catch(e){ console.warn('content-override.js skipped:',e.message); }
})();