/* ========================================================================
 * Nucsen 可视化装修器 — content-override.js v6
 * 
 * 基于 site-visual-editor npm 包 (MIT) 重写，零语法错误
 * 
 * 普通访问：静默应用 localStorage 里的装修数据
 * ?edit=1  ：进入可视化装修模式（密码 admin123）
 * ====================================================================== */
(function(){
'use strict';

try{
  var LS_KEY = 'nucsen_build_v2';
  var AUTH_KEY = 'nucsen_auth_v2';

  /* ====== Nucsen 装修字段注册表 ====== */
  var FIELDS = [
    // --- 首页 Hero ---
    {key:'hTitle',  selector:'section.hero-carousel h1.hero-title', type:'html', label:'首页 Hero 主标题'},
    {key:'hSub',    selector:'section.hero-carousel p.hero-sub',    type:'html', label:'首页 Hero 副标题'},
    {key:'hCta',    selector:'section.hero-carousel a.btn-primary', type:'text', label:'首页 CTA 按钮'},
    // --- 首页 Stats 4x2 ---
    {key:'s1v',     selector:'div.stat-block:nth-child(1) div.stat-num',   type:'text', label:'统计1 数字'},
    {key:'s1l',     selector:'div.stat-block:nth-child(1) div.stat-label', type:'text', label:'统计1 标签'},
    {key:'s2v',     selector:'div.stat-block:nth-child(2) div.stat-num',   type:'text', label:'统计2 数字'},
    {key:'s2l',     selector:'div.stat-block:nth-child(2) div.stat-label', type:'text', label:'统计2 标签'},
    {key:'s3v',     selector:'div.stat-block:nth-child(3) div.stat-num',   type:'text', label:'统计3 数字'},
    {key:'s3l',     selector:'div.stat-block:nth-child(3) div.stat-label', type:'text', label:'统计3 标签'},
    {key:'s4v',     selector:'div.stat-block:nth-child(4) div.stat-num',   type:'text', label:'统计4 数字'},
    {key:'s4l',     selector:'div.stat-block:nth-child(4) div.stat-label', type:'text', label:'统计4 标签'},
    // --- 页脚 ---
    {key:'ftBrand', selector:'footer.site-footer .logo-text', type:'text', label:'页脚品牌'},
    {key:'ftYear',  selector:'footer.site-footer .footer-bottom', type:'text', label:'页脚版权'},
    // --- About 页面 ---
    {key:'aStoryTitle', selector:'main.py-16.bg-white article:first-of-type h2.section-title', type:'html', label:'About 主标题'},
    {key:'aStoryP1',    selector:'main.py-16.bg-white article:first-of-type p:nth-of-type(1)', type:'html', label:'About 段落1'},
    {key:'aStoryP2',    selector:'main.py-16.bg-white article:first-of-type p:nth-of-type(2)', type:'html', label:'About 段落2'},
    {key:'aStoryP3',    selector:'main.py-16.bg-white article:first-of-type p:nth-of-type(3)', type:'html', label:'About 段落3'},
    {key:'facTitle',    selector:'main.py-16.bg-white article:nth-of-type(2) h2.section-title', type:'html', label:'About 设施标题'},
    {key:'f1t', selector:'article.fade-up > div.grid > div.fade-up:nth-child(1) h3', type:'text', label:'亮点1 标题'},
    {key:'f1d', selector:'article.fade-up > div.grid > div.fade-up:nth-child(1) p',  type:'html', label:'亮点1 描述'},
    {key:'f2t', selector:'article.fade-up > div.grid > div.fade-up:nth-child(2) h3', type:'text', label:'亮点2 标题'},
    {key:'f2d', selector:'article.fade-up > div.grid > div.fade-up:nth-child(2) p',  type:'html', label:'亮点2 描述'},
    {key:'f3t', selector:'article.fade-up > div.grid > div.fade-up:nth-child(3) h3', type:'text', label:'亮点3 标题'},
    {key:'f3d', selector:'article.fade-up > div.grid > div.fade-up:nth-child(3) p',  type:'html', label:'亮点3 描述'},
    // --- Contact / Products ---
    {key:'cTitle', selector:'section.page-hero h1', type:'html', label:'页面标题'}
  ];

  /* ====== DOM helpers ====== */
  function q(s){ try{ return document.querySelector(s); }catch(e){ return null; } }

  /* ====== 运行时静默应用 ====== */
  function apply(){
    var data = null;
    try{ data = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); }catch(e){ data = null; }
    if(!data) return;
    // 主题
    if(data.gRed){ document.documentElement.style.setProperty('--brand-red', data.gRed); }
    if(data.gDark){
      var s = document.createElement('style');
      s.textContent = '.site-header,.site-footer{background:' + data.gDark + '!important}';
      document.head.appendChild(s);
    }
    // 字段
    for(var i = 0; i < FIELDS.length; i++){
      var f = FIELDS[i];
      if(data[f.key]){
        var el = q(f.selector);
        if(el){
          try{
            if(f.type === 'html'){ el.innerHTML = String(data[f.key]).replace(/\n/g, '<br>'); }
            else{ el.textContent = data[f.key]; }
          }catch(err){}
        }
      }
    }
  }
  apply();

  /* ====== 检测是否进入编辑模式 ====== */
  var isEdit = (location.search.indexOf('edit=1') !== -1) ||
               (location.search.indexOf('edit=true') !== -1);
  if(!isEdit) return;

  /* ====== 密码保护 ====== */
  if(localStorage.getItem(AUTH_KEY) !== '1'){
    var pw = prompt('🔓 装修模式请输入密码（admin123）：', '');
    if(pw !== 'admin123'){ console.warn('[Nucsen Editor] wrong password'); return; }
    localStorage.setItem(AUTH_KEY, '1');
  }

  /* ====== 编辑器 CSS ====== */
  var EDITOR_CSS = [
    'body[data-sve="edit"]{cursor:crosshair}',
    'body[data-sve="edit"] .sve-editable{outline:2px dashed #DC002F;outline-offset:2px;cursor:text;position:relative;transition:outline-color .15s}',
    'body[data-sve="edit"] .sve-editable:hover{outline-color:#2563eb;background:rgba(37,99,235,.05)}',
    'body[data-sve="edit"] .sve-editable::after{content:attr(data-sve-label);position:absolute;top:-26px;left:0;background:#1e293b;color:#fff;font-size:11px;padding:3px 8px;border-radius:4px;white-space:nowrap;z-index:999;opacity:0;transition:opacity .15s;pointer-events:none}',
    'body[data-sve="edit"] .sve-editable:hover::after{opacity:1}',
    'body[data-sve="edit"] .sve-editable.sve-editing{outline:2px solid #2563eb !important;background:#eff6ff !important}',
    '#sve-toolbar{position:fixed;bottom:24px;right:24px;z-index:99999;background:linear-gradient(180deg,#1e293b,#0f172a);color:#fff;padding:14px 18px;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:-apple-system,"Segoe UI",Roboto,sans-serif;font-size:13px;min-width:240px}',
    '#sve-toolbar h4{margin:0 0 10px;font-size:11px;font-weight:700;color:#fbbf24;letter-spacing:2px;text-transform:uppercase}',
    '#sve-toolbar .sve-row{display:flex;gap:8px;margin-bottom:8px}',
    '#sve-toolbar button{flex:1;padding:9px 10px;border:none;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;transition:all .15s}',
    '#sve-toolbar button:hover{transform:translateY(-1px);opacity:.9}',
    '#sve-toolbar .sve-save{background:linear-gradient(180deg,#10b981,#059669);color:#fff}',
    '#sve-toolbar .sve-pub{background:linear-gradient(180deg,#DC002F,#B80028);color:#fff}',
    '#sve-toolbar .sve-exit{background:linear-gradient(180deg,#475569,#334155);color:#fff}',
    '#sve-toolbar .sve-status{font-size:11px;color:#94a3b8;margin-top:8px;border-top:1px solid #334155;padding-top:8px}',
    '#sve-toolbar .sve-status.ok{color:#34d399}','#sve-toolbar .sve-status.err{color:#f87171}',
    '#sve-editor-mask{position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding-top:10vh;z-index:100000}',
    '#sve-editor-mask.active{display:flex}',
    '#sve-editor{background:#fff;border-radius:14px;padding:22px;width:min(620px,92vw);box-shadow:0 25px 80px rgba(0,0,0,.3)}',
    '#sve-editor label{font-size:12px;color:#64748b;font-weight:600;margin-bottom:8px;display:block}',
    '#sve-editor textarea{width:100%;padding:12px 14px;border:1.5px solid #e2e8f0;border-radius:8px;font-size:14px;font-family:inherit;outline:none;resize:vertical;box-sizing:border-box}',
    '#sve-editor textarea:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.12)}',
    '#sve-editor .sve-btns{display:flex;gap:8px;margin-top:14px}',
    '#sve-editor .sve-btns button{padding:9px 18px;border:none;border-radius:6px;cursor:pointer;font-weight:600;font-size:13px}',
    '#sve-editor .sve-btns .sve-ok{background:#10b981;color:#fff}',
    '#sve-editor .sve-btns .sve-btns .sve-cancel{background:#f1f5f9;color:#475569}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.setAttribute('data-sve', '1');
  styleEl.textContent = EDITOR_CSS;
  document.head.appendChild(styleEl);

  document.body.setAttribute('data-sve', 'edit');

  /* ====== 注入浮层 HTML ====== */
  document.body.insertAdjacentHTML('beforeend',
    '<div id="sve-toolbar">' +
    '<h4>✏️ 装修模式</h4>' +
    '<div class="sve-row"><button class="sve-save" id="sveSave">💾 保存本地</button></div>' +
    '<div class="sve-row"><button class="sve-pub" id="svePub">🚀 发布到网站</button></div>' +
    '<div class="sve-row"><button class="sve-exit" id="sveExit">退出装修模式</button></div>' +
    '<div class="sve-status" id="sveStatus">点页面上的虚线框元素开始编辑</div>' +
    '</div>' +
    '<div id="sve-editor-mask">' +
    '<div id="sve-editor">' +
    '<label id="sveEditLabel">编辑内容</label>' +
    '<textarea id="sveEditorTA" rows="5"></textarea>' +
    '<div class="sve-btns">' +
    '<button class="sve-cancel" id="sveEditCancel">取消</button>' +
    '<button class="sve-ok" id="sveEditOk">✓ 应用修改</button>' +
    '</div></div></div>'
  );

  /* ====== 标记可编辑元素 ====== */
  var currentEdit = null;
  var data = null;
  try{ data = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); }catch(e){ data = {}; }
  if(!data) data = {};

  for(var fi = 0; fi < FIELDS.length; fi++){
    var fld = FIELDS[fi];
    var el = q(fld.selector);
    if(el){
      el.classList.add('sve-editable');
      el.setAttribute('data-sve-field', fld.key);
      el.setAttribute('data-sve-label', fld.label);
      el.addEventListener('click', (function(f,e){
        return function(ev){
          ev.preventDefault(); ev.stopPropagation();
          currentEdit = { field: f, el: e };
          e.classList.add('sve-editing');
          document.getElementById('sveEditLabel').textContent = '📝 ' + (f.label || f.key);
          var isHtml = f.type === 'html';
          var ta = document.getElementById('sveEditorTA');
          ta.value = isHtml ? e.innerHTML.replace(/<br\s*\/?>/gi, '\n') : e.textContent.trim();
          ta.rows = isHtml ? 5 : 2;
          document.getElementById('sve-editor-mask').classList.add('active');
          setTimeout(function(){ ta.focus(); ta.select(); }, 50);
        };
      })(fld, el), false);
    }
  }

  /* ====== 事件绑定 ====== */
  function closeEditor(){
    if(currentEdit){ currentEdit.el.classList.remove('sve-editing'); currentEdit = null; }
    document.getElementById('sve-editor-mask').classList.remove('active');
  }

  document.getElementById('sveEditCancel').addEventListener('click', closeEditor);
  document.getElementById('sve-editor-mask').addEventListener('click', function(e){
    if(e.target === this) closeEditor();
  });
  document.getElementById('sveEditOk').addEventListener('click', function(){
    if(!currentEdit) return;
    var val = document.getElementById('sveEditorTA').value;
    var f = currentEdit.field, el = currentEdit.el;
    if(f.type === 'html'){ el.innerHTML = val.replace(/\n/g, '<br>'); }
    else{ el.textContent = val; }
    data[f.key] = val;
    try{ localStorage.setItem(LS_KEY, JSON.stringify(data)); }catch(e){}
    document.getElementById('sveStatus').textContent = '✓ 已自动保存 (' + Object.keys(data).length + ' 项)';
    document.getElementById('sveStatus').className = 'sve-status ok';
    closeEditor();
  });

  document.getElementById('sveSave').addEventListener('click', function(){
    try{ localStorage.setItem(LS_KEY, JSON.stringify(data)); }catch(e){}
    document.getElementById('sveStatus').textContent = '💾 本地保存成功 (' + Object.keys(data).length + ' 项)';
    document.getElementById('sveStatus').className = 'sve-status ok';
  });

  document.getElementById('sveExit').addEventListener('click', function(){
    if(!confirm('确定退出装修模式？未发布的修改只在本地。')) return;
    localStorage.removeItem(AUTH_KEY);
    var url = location.pathname;
    location.href = url;
  });

  /* ====== GitHub 一键发布（轻量版 — 只发 content-override.js）====== */
  document.getElementById('svePub').addEventListener('click', async function(){
    var token = null;
    try{
      var raw = localStorage.getItem('nucsen_gh_v1');
      if(raw){
        var parsed = JSON.parse(raw);
        token = parsed.token || raw;
      }
    }catch(e){ token = null; }

    if(!token){
      alert('⚠️ 未配置 GitHub Token！\n\n请先在 admin.html → 📤 发布导出 里配置 Token。\n或者在浏览器 Console 执行:\nlocalStorage.setItem("nucsen_gh_v1", JSON.stringify({token:"ghp_xxx"}))');
      return;
    }

    var btn = this;
    btn.disabled = true;
    document.getElementById('sveStatus').textContent = '🚀 发布中...';
    document.getElementById('sveStatus').className = 'sve-status';

    try{
      // 生成要发布的 JS 文件（带当前 data）
      var bundle = '/* content-override.js — deployed by visual editor at ' + new Date().toISOString() + ' */\n' +
        '(function(){\n' +
        '  var B=' + JSON.stringify(data) + ';\n' +
        '  if(!B)return;\n' +
        '  function q(s){try{return document.querySelector(s)}catch(e){return null}}\n' +
        '  var FIELDS=' + JSON.stringify(FIELDS) + ';\n' +
        '  if(B.gRed) document.documentElement.style.setProperty("--brand-red", B.gRed);\n' +
        '  if(B.gDark){var s=document.createElement("style");s.textContent=".site-footer,.site-header{background:"+B.gDark+"!important}";document.head.appendChild(s)}\n' +
        '  FIELDS.forEach(function(f){if(B[f.key]){var e=q(f.selector);if(e){try{if(f.type==="html")e.innerHTML=String(B[f.key]).replace(/\\\\n/g,"<br>");else e.textContent=B[f.key]}catch(err){}}}});\n' +
        '})();\n';

      var api = 'https://api.github.com/repos/doner-lab/nucsen/contents/assets/js/content-override.js';
      var headers = { 'Authorization':'Bearer '+token, 'Accept':'application/vnd.github+json', 'Content-Type':'application/json', 'X-GitHub-Api-Version':'2022-11-28' };

      // GET sha
      var getRes = await fetch(api, { headers: headers });
      var existing = null;
      if(getRes.ok){ existing = await getRes.json(); }

      // PUT
      var body = {
        message: 'visual-edit: 更新装修内容 (' + Object.keys(data).length + ' 项)',
        content: btoa(unescape(encodeURIComponent(bundle))),
        branch: 'main'
      };
      if(existing && existing.sha) body.sha = existing.sha;

      var putRes = await fetch(api, {
        method: 'PUT', headers: headers, body: JSON.stringify(body)
      });

      if(putRes.ok){
        document.getElementById('sveStatus').textContent = '🎉 发布成功！30 秒后线上生效';
        document.getElementById('sveStatus').className = 'sve-status ok';
      }else{
        var err = await putRes.text();
        document.getElementById('sveStatus').textContent = '✗ 发布失败: ' + putRes.status + ' ' + err.slice(0, 120);
        document.getElementById('sveStatus').className = 'sve-status err';
      }
    }catch(e){
      document.getElementById('sveStatus').textContent = '✗ 发布失败: ' + e.message;
      document.getElementById('sveStatus').className = 'sve-status err';
    }finally{
      btn.disabled = false;
    }
  });

}catch(err){
  console.warn('[Nucsen Editor] content-override.js error:', err.message);
}
})();
