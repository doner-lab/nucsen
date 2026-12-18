/* content-override.js — 可视化装修 + 运行时覆盖
   普通访问：静默应用 localStorage 里的装修数据
   ?edit=1  ：进入可视化装修模式（密码 admin123）
*/
(function(){
  try{
    var LS_B='nucsen_build_v2', LS_L='nucsen_auth_v2';
    var isEdit = location.search.indexOf('edit=1') !== -1;
    var BUILD=null;
    try{ BUILD=JSON.parse(localStorage.getItem(LS_B)||'null'); }catch(e){}
    if(!BUILD) BUILD={};

    function q(s){try{return document.querySelector(s)}catch(e){return null}}
    function qa(s){try{return document.querySelectorAll(s)}catch(e){return []}}

    /* ====== 装修字段注册表 ======
       每个条目：field key / CSS selector / 类型 / 描述
       类型：text = 单行, html = 富文本(多行保留换行), num = 数字
    */
    var REG = [
      // --- 首页 Hero ---
      {key:'hTitle', sel:'section.hero-carousel h1.hero-title', type:'html', label:'首页 Hero 主标题', page:'index'},
      {key:'hSub',   sel:'section.hero-carousel p.hero-sub', type:'html', label:'首页 Hero 副标题', page:'index'},
      {key:'hCta',   sel:'section.hero-carousel a.btn-primary', type:'text', label:'首页 CTA 按钮', page:'index'},
      // --- 首页 Stats 4x2 ---
      {key:'s1v', sel:'div.stat-block:nth-child(1) div.stat-num', type:'text', label:'统计1 数字', page:'index'},
      {key:'s1l', sel:'div.stat-block:nth-child(1) div.stat-label', type:'text', label:'统计1 标签', page:'index'},
      {key:'s2v', sel:'div.stat-block:nth-child(2) div.stat-num', type:'text', label:'统计2 数字', page:'index'},
      {key:'s2l', sel:'div.stat-block:nth-child(2) div.stat-label', type:'text', label:'统计2 标签', page:'index'},
      {key:'s3v', sel:'div.stat-block:nth-child(3) div.stat-num', type:'text', label:'统计3 数字', page:'index'},
      {key:'s3l', sel:'div.stat-block:nth-child(3) div.stat-label', type:'text', label:'统计3 标签', page:'index'},
      {key:'s4v', sel:'div.stat-block:nth-child(4) div.stat-num', type:'text', label:'统计4 数字', page:'index'},
      {key:'s4l', sel:'div.stat-block:nth-child(4) div.stat-label', type:'text', label:'统计4 标签', page:'index'},
      // --- 页脚 ---
      {key:'ftBr', sel:'footer.site-footer .logo-text, footer.site-footer .font-extrabold', type:'text', label:'页脚品牌', page:'all'},
      {key:'ftYr', sel:'footer.site-footer .footer-bottom', type:'text', label:'页脚版权/年份', page:'all'},
      // --- About 页面 ---
      {key:'aStoryEyebrow', sel:'main.py-16.bg-white .section-eyebrow', type:'text', label:'About 小标题', page:'about'},
      {key:'aStoryTitle', sel:'main.py-16.bg-white article:first-of-type h2.section-title', type:'html', label:'About 主标题', page:'about'},
      {key:'aStoryP1', sel:'main.py-16.bg-white article:first-of-type p:nth-of-type(1)', type:'html', label:'About 段落1', page:'about'},
      {key:'aStoryP2', sel:'main.py-16.bg-white article:first-of-type p:nth-of-type(2)', type:'html', label:'About 段落2', page:'about'},
      {key:'aStoryP3', sel:'main.py-16.bg-white article:first-of-type p:nth-of-type(3)', type:'html', label:'About 段落3', page:'about'},
      {key:'facTitle', sel:'main.py-16.bg-white article:nth-of-type(2) h2.section-title', type:'html', label:'About 设施标题', page:'about'},
      {key:'f1t', sel:'article.fade-up > div.grid > div.fade-up:nth-child(1) h3', type:'text', label:'亮点1 标题', page:'about'},
      {key:'f1d', sel:'article.fade-up > div.grid > div.fade-up:nth-child(1) p', type:'html', label:'亮点1 描述', page:'about'},
      {key:'f2t', sel:'article.fade-up > div.grid > div.fade-up:nth-child(2) h3', type:'text', label:'亮点2 标题', page:'about'},
      {key:'f2d', sel:'article.fade-up > div.grid > div.fade-up:nth-child(2) p', type:'html', label:'亮点2 描述', page:'about'},
      {key:'f3t', sel:'article.fade-up > div.grid > div.fade-up:nth-child(3) h3', type:'text', label:'亮点3 标题', page:'about'},
      {key:'f3d', sel:'article.fade-up > div.grid > div.fade-up:nth-child(3) p', type:'html', label:'亮点3 描述', page:'about'},
      // --- Contact 页面 ---
      {key:'cTitle', sel:'section.page-hero h1', type:'html', label:'Contact 页面标题', page:'contact'},
      // --- Products 页面 ---
      {key:'pTitle', sel:'section.page-hero h1', type:'html', label:'Products 页面标题', page:'products'},
      {key:'pSub', sel:'section.page-hero p', type:'html', label:'Products 副标题', page:'products'}
    ];

    /* ====== 第1步：静默应用已有装修数据 ====== */
    function apply(){
      if(!BUILD) return;
      REG.forEach(function(r){
        if(BUILD[r.key]){
          var el=q(r.sel);
          if(el){
            try{
              if(r.type==='html') el.innerHTML=BUILD[r.key];
              else el.textContent=BUILD[r.key];
            }catch(e){}
          }
        }
      });
      // 主题变量
      if(BUILD.gRed) document.documentElement.style.setProperty('--brand-red', BUILD.gRed);
      if(BUILD.gDark){
        var s=document.createElement('style');
        s.textContent='.site-header, .site-footer { background:'+BUILD.gDark+' !important }';
        document.head.appendChild(s);
      }
    }
    apply();

    /* ====== 第2步：可视化装修模式 ====== */
    if(!isEdit) return;
    // 密码保护
    if(localStorage.getItem(LS_L)!=='1'){
      var pw=prompt('🔓 装修模式请输入密码（默认 admin123）：','');
      if(pw!=='admin123'){ console.warn('Wrong password — edit mode denied'); return; }
      localStorage.setItem(LS_L,'1');
    }

    // 注入编辑模式 CSS
    var modeCSS = document.createElement('style');
    modeCSS.textContent = [
      'body.nu-edit { cursor: crosshair; }',
      'body.nu-edit .nu-editable {',
      '  outline: 2px dashed #DC002F;',
      '  outline-offset: 2px;',
      '  cursor: text;',
      '  position: relative;',
      '  transition: outline-color .15s;',
      '}',
      'body.nu-edit .nu-editable:hover {',
      '  outline-color: #2563eb;',
      '  background: rgba(37,99,235,.05);',
      '}',
      'body.nu-edit .nu-editable:hover::after {',
      '  content: attr(data-nu-label);',
      '  position: absolute; top: -24px; left: 0;',
      '  background: #1e293b; color: #fff; font-size: 11px;',
      '  padding: 2px 8px; border-radius: 4px; white-space: nowrap; z-index: 999;',
      '}',
      'body.nu-edit .nu-editable.nu-editing {',
      '  outline: 2px solid #2563eb !important;',
      '  background: #eff6ff !important;',
      '  cursor: default;',
      '}',
      '#nu-toolbar {',
      '  position: fixed; bottom: 24px; right: 24px; z-index: 99999;',
      '  background: #1e293b; color: #fff; padding: 14px 18px;',
      '  border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,.3);',
      '  font-family: -apple-system, "Segoe UI", sans-serif; font-size: 13px;',
      '  min-width: 260px;',
      '}',
      '#nu-toolbar h4 { margin:0 0 10px; font-size:12px; font-weight:600; color:#fbbf24; letter-spacing:1px; }',
      '#nu-toolbar .nu-row { display:flex; gap:8px; margin-bottom:8px; }',
      '#nu-toolbar button {',
      '  flex:1; padding:8px 12px; border:none; border-radius:6px;',
      '  font-size:12px; font-weight:600; cursor:pointer; transition:all .15s;',
      '}',
      '#nu-toolbar button.nu-save { background:#10b981; color:#fff; }',
      '#nu-toolbar button.nu-pub  { background:#DC002F; color:#fff; }',
      '#nu-toolbar button.nu-exit { background:#475569; color:#fff; }',
      '#nu-toolbar button:hover { transform: translateY(-1px); opacity:.9; }',
      '#nu-toolbar .nu-status { font-size:11px; color:#94a3b8; margin-top:6px; }',
      '#nu-toolbar .nu-status.ok { color:#34d399; }',
      '#nu-toolbar .nu-status.err { color:#f87171; }',
      '#nu-editor-mask {',
      '  position:fixed; inset:0; background:rgba(0,0,0,.4);',
      '  display:none; align-items:flex-start; justify-content:center;',
      '  padding-top:80px; z-index:100000;',
      '}',
      '#nu-editor-mask.active { display:flex; }',
      '#nu-editor {',
      '  background:#fff; border-radius:12px; padding:20px;',
      '  width:min(600px,92vw); box-shadow:0 25px 80px rgba(0,0,0,.3);',
      '}',
      '#nu-editor label { font-size:12px; color:#64748b; font-weight:600; margin-bottom:6px; display:block; }',
      '#nu-editor textarea, #nu-editor input[type=text] {',
      '  width:100%; padding:12px; border:1px solid #e2e8f0; border-radius:8px;',
      '  font-size:14px; font-family:inherit; outline:none; resize:vertical;',
      '}',
      '#nu-editor textarea:focus, #nu-editor input[type=text]:focus { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,.1); }',
      '#nu-editor .nu-btns { display:flex; gap:8px; margin-top:12px; }',
      '#nu-editor .nu-btns button {',
      '  padding:8px 16px; border:none; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px;',
      '}',
      '#nu-editor .nu-btns .nu-ok { background:#10b981; color:#fff; }',
      '#nu-editor .nu-btns .nu-cancel { background:#e2e8f0; color:#334155; }'
    ].join('\n'));
    document.head.appendChild(modeCSS);
    document.body.classList.add('nu-edit');

    // 注入编辑浮层 HTML
    document.body.insertAdjacentHTML('beforeend', [
      '<div id="nu-toolbar">',
      '  <h4>✏️ 装修模式</h4>',
      '  <div class="nu-row"><button class="nu-save" id="nuSave">💾 保存本地</button></div>',
      '  <div class="nu-row"><button class="nu-pub" id="nuPub">🚀 发布到网站</button></div>',
      '  <div class="nu-row"><button class="nu-exit" id="nuExit">退出装修模式</button></div>',
      '  <div class="nu-status" id="nuStatus">点页面上的虚线框元素开始编辑</div>',
      '</div>',
      '<div id="nu-editor-mask">',
      '  <div id="nu-editor">',
      '    <label id="nuEditLabel">编辑内容</label>',
      '    <textarea id="nuEditorTA" rows="5"></textarea>',
      '    <div class="nu-btns">',
      '      <button class="nu-cancel" id="nuEditCancel">取消</button>',
      '      <button class="nu-ok" id="nuEditOk">✓ 应用修改</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n'));

    /* ====== 给所有注册表元素标记为可编辑 ====== */
    function decorate(){
      REG.forEach(function(r){
        var el=q(r.sel);
        if(el){
          el.classList.add('nu-editable');
          el.setAttribute('data-nu-field', r.key);
          el.setAttribute('data-nu-label', r.label);
          // 点击 → 打开编辑器
          el.addEventListener('click', function(e){
            e.preventDefault(); e.stopPropagation();
            openEditor(r, el);
          });
        }
      });
    }
    decorate();

    /* ====== 编辑器逻辑 ====== */
    var currentEdit = null;
    function openEditor(reg, el){
      currentEdit = {reg:reg, el:el};
      var isHtml = reg.type==='html';
      document.getElementById('nuEditLabel').textContent = '📝 '+reg.label+' ('+location.pathname+')';
      var ta = document.getElementById('nuEditorTA');
      ta.value = isHtml ? el.innerHTML.replace(/<br\s*\/?>/g,'\n') : el.textContent;
      ta.rows = isHtml ? 6 : 2;
      // 如果是单行 text type — 换 input
      if(reg.type==='text'){
        ta.style.height='auto';
        ta.rows=1;
      }else{
        ta.style.height='';
      }
      document.getElementById('nu-editor-mask').classList.add('active');
      setTimeout(function(){ ta.focus(); ta.select(); }, 50);
    }
    function closeEditor(){
      document.getElementById('nu-editor-mask').classList.remove('active');
      currentEdit = null;
    }
    document.getElementById('nuEditCancel').addEventListener('click', closeEditor);
    document.getElementById('nu-editor-mask').addEventListener('click', function(e){
      if(e.target===this) closeEditor();
    });
    document.getElementById('nuEditOk').addEventListener('click', function(){
      if(!currentEdit) return;
      var val = document.getElementById('nuEditorTA').value;
      var r = currentEdit.reg, el = currentEdit.el;
      // 应用到 DOM（实时预览）
      if(r.type==='html') el.innerHTML = val.replace(/\n/g,'<br>');
      else el.textContent = val;
      // 写入 BUILD + localStorage
      BUILD[r.key] = val;
      localStorage.setItem(LS_B, JSON.stringify(BUILD));
      setStatus('✓ 已保存: '+r.label, 'ok');
      closeEditor();
    });

    /* ====== 工具条按钮 ====== */
    document.getElementById('nuSave').addEventListener('click', function(){
      localStorage.setItem(LS_B, JSON.stringify(BUILD));
      var n = Object.keys(BUILD).length;
      setStatus('💾 本地保存成功 ('+n+' 项)', 'ok');
    });
    document.getElementById('nuExit').addEventListener('click', function(){
      localStorage.removeItem(LS_L);
      location.search = location.search.replace(/[?&]edit=1/,'').replace(/^\?$/,'');
    });
    document.getElementById('nuPub').addEventListener('click', function(){
      var token = localStorage.getItem('nucsen_gh_v1');
      if(!token){
        if(!confirm('⚠️ 未配置 GitHub Token！\n\n请先在 admin.html → 📤 发布导出 里配置 Token，然后回到这里点发布。\n\n或者手动发布：下载 content-override.json 然后通过 admin 发布。')) return;
        return;
      }
      // 解析 token JSON
      try{ token=JSON.parse(token).token || token; }catch(e){}
      var owner='doner-lab', repo='nucsen';
      publishToGitHub(owner, repo, token);
    });

    function setStatus(msg, cls){
      var el=document.getElementById('nuStatus');
      el.textContent = msg;
      el.className = 'nu-status '+(cls||'');
    }

    /* ====== GitHub 发布（轻量版 — 只发 content-override.js）====== */
    async function ghGet(owner,repo,path,token){
      var r=await fetch('https://api.github.com/repos/'+owner+'/'+repo+'/contents/'+encodeURIComponent(path),{headers:{Authorization:'Bearer '+token}});
      if(r.status===404) return {exists:false,sha:null};
      if(!r.ok) throw new Error(r.status+' '+await r.text());
      var d=await r.json(); return {exists:true, sha:d.sha};
    }
    async function ghPut(owner,repo,path,token,content,sha,msg){
      var body={message:msg, content:btoa(unescape(encodeURIComponent(content)))};
      if(sha) body.sha=sha;
      var r=await fetch('https://api.github.com/repos/'+owner+'/'+repo+'/contents/'+encodeURIComponent(path),{
        method:'PUT', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify(body)
      });
      if(!r.ok) throw new Error(r.status+' '+await r.text());
      return await r.json();
    }
    function genOverrideJS(){
      // 生成完整的 content-override.js（内嵌 BUILD 数据）
      return '/* content-override.js — generated by visual editor '+new Date().toISOString()+' */\n'+
        '(function(){\n'+
        '  var B='+JSON.stringify(BUILD||{})+'; if(!B)return;\n'+
        '  function q(s){try{return document.querySelector(s)}catch(e){return null}}\n'+
        '  function qa(s){try{return document.querySelectorAll(s)}catch(e){return []}}\n'+
        '  if(B.gRed) document.documentElement.style.setProperty("--brand-red", B.gRed);\n'+
        '  if(B.gDark){var s=document.createElement("style");s.textContent=".site-footer,.site-header{background:"+B.gDark+"!important}";document.head.appendChild(s)}\n'+
        '  var R='+JSON.stringify(REG)+';\n'+
        '  R.forEach(function(r){if(B[r.key]){var e=q(r.sel);if(e){try{if(r.type==="html")e.innerHTML=B[r.key].replace(/\\\\n/g,"<br>");else e.textContent=B[r.key]}catch(err){}}}});\n'+
        '})();\n';
    }
    async function publishToGitHub(owner,repo,token){
      setStatus('🚀 发布中...', '');
      try{
        // 1) 发 content-override.js（内嵌所有装修数据）
        setStatus('📄 处理 content-override.js...', '');
        var ov = genOverrideJS();
        var ex = await ghGet(owner,repo,'assets/js/content-override.js',token);
        await ghPut(owner,repo,'assets/js/content-override.js',token, ov, ex.exists?ex.sha:null, 'visual-edit: 更新装修内容 ('+Object.keys(BUILD).length+' 项)');
        // 2) 如果有 product-data.js 相关修改（通过 admin），跳过 — 装修模式不碰产品
        setStatus('🎉 发布成功！1 分钟后线上生效', 'ok');
      }catch(e){
        setStatus('✗ 发布失败: '+e.message.slice(0,80), 'err');
      }
    }
  }catch(e){ console.warn('content-override.js skipped:',e.message); }
})();
