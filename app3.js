{
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md=t=>esc(t).replace(/\[\[(.+?)\]\]/g,'<code>$1</code>');
const hl=code=>code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
 .replace(/(&lt;!--[\s\S]*?--&gt;)|("[^"\n]*")|(&lt;\/?)([a-zA-Z][a-zA-Z0-9-]*)/g,(m,c,s,lt,tag)=>c?'<span class="c">'+c+'</span>':s?'<span class="s">'+s+'</span>':lt+'<span class="k">'+tag+'</span>');
/*FIGS*/
/* ---------- structure ---------- */
const NAME={'1':'HTML Home','2':'HTML Introduction','3':'HTML Editors','4':'HTML Basic','5':'HTML Elements','6':'HTML Attributes','7':'HTML Headings','8':'HTML Paragraphs','9':'HTML Styles','10':'Project I – Personal Webpage','11':'HTML Formatting','12':'HTML Quotations','13':'HTML Comments','14':'HTML Colors','15':'HTML CSS','16':'Project II – Student Registration','17':'HTML Links','18':'HTML Images','19':'HTML Page Title','20':'HTML Tables','21':'HTML Lists','22':'HTML Block & Inline','23':'HTML Div','24':'HTML Classes','25':'HTML Id','26':'Project IV – Multi-page Website','27':'HTML Buttons','28':'HTML Iframes','29':'HTML Semantics','30':'HTML Forms','31':'HTML Form Attributes','32':'HTML Form Elements','33':'HTML Input Types','34':'HTML Input Attributes','35':'Input Form Attributes','CC':'HTML Computer Code','EN':'HTML Entities','HT':'HTTP Methods & Status Codes','M1':'HTML Head Elements','M2':'More Text Elements','M3':'HTML Image Maps','M4':'Table Columns (col)','M5':'HTML Audio & Video','M6':'Embed & Object','M7':'Canvas, SVG & Math','M8':'Dialog, Progress & Meter','M9':'Other HTML5 Elements','A':'Complete Tag Reference','B':'Attributes Reference','C':'Differences for Exams','D':'Common Mistakes','E':'Practice Programs','F':'Revision Checklist'};
const MINE={'2':'Introduction','3':'HTML Editors','4':'HTML Basic','5':'HTML Elements','6':'HTML Attributes','7':'HTML Headings','8':'HTML Paragraphs','9':'HTML Styles','11':'HTML Formatting','12':'HTML Quotations','13':'HTML Comments','14':'HTML Colors','15':'HTML CSS','17':'HTML Links','18':'HTML Images','19':'HTML Page Title','20':'HTML Tables','21':'HTML Lists','22':'Block & Inline','23':'HTML Div','24':'HTML Classes','25':'HTML Id','27':'HTML Buttons','28':'HTML Iframes','29':'HTML Semantics','30':'HTML Forms','31':'Form Attributes','32':'Form Elements','33':'Input Types','34':'Input Attributes','35':'Input Form Attributes','CC':'Computer Code','EN':'HTML Entities','HT':'HTTP Methods'};
const GROUPS=[
 {name:'1 · HTML Fundamentals',ids:['1','2','3','4','5','6','7','8','9','11','12','13','EN','CC','14','15']},
 {name:'2 · Links & Media',ids:['17','18','19']},
 {name:'3 · Tables & Lists',ids:['20','21']},
 {name:'4 · Layout & Structure',ids:['22','23','24','25','27','28','29']},
 {name:'5 · HTML Forms',ids:['30','31','HT','32','33','34','35']},
 {name:'6 · More HTML Tags',ids:['M1','M2','M3','M4','M5','M6','M7','M8','M9']},
 {name:'Projects',ids:['10','16','26','final']},
 {name:'Final Revision',ids:['A','B','C','D','E','F']}];
const allN=NOTES.concat(EXTRA_NOTES);const byT={};allN.forEach(n=>byT[n.t]=n);
const PAGES={};MDX.forEach(p=>PAGES[p.n]=p);
const slugOf=n=>n==='final'?'final-project':(NAME[n]||n).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ORDER=[];GROUPS.forEach(g=>g.ids.forEach(n=>ORDER.push({n,g,slug:slugOf(n),name:n==='final'?'Final Project – College Portal':NAME[n]})));
const TOPICS=ORDER.filter(o=>!['10','16','26','final'].includes(o.n)&&!/^[A-F]$/.test(o.n));
/* ---------- markdown ---------- */
let exN=0;const codes={};
function inline(s){return esc(s).replace(/`([^`]+)`/g,(m,c)=>'<code>'+c+'</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')}
function codeBlock(code,lang,title,desc,run){const id='e'+(exN++);codes[id]=code;const live=lang==='html'&&run!==false;
 return `<div class="ex">${title?`<div class="exh"><h3>${esc(title)}</h3>${desc?`<p>${esc(desc)}</p>`:''}</div>`:''}
 <div class="codebar"><span>${esc(lang||'code')}</span><div><button class="btn" data-copy="${id}">Copy</button>${lang==='html'?`<button class="btn try" data-try="${id}">Try it ›</button>`:''}</div></div>
 <pre><code>${lang==='html'?hl(code):esc(code)}</code></pre>${live?`<div class="out"><span>Output</span><iframe title="Output" data-run="${id}"></iframe></div>`:''}</div>`}
function render(src,chk){
 const L=src.split('\n');let h='',i=0;
 while(i<L.length){let l=L[i];
  if(/^```/.test(l)){let lang=l.slice(3).trim();const b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;const no=lang==='html-noout';if(no)lang='html';h+=codeBlock(b.join('\n'),lang,'','',no?false:undefined);continue}
  if(/^## /.test(l)){h+=`<h3 class="mh">${inline(l.slice(3))}</h3>`;i++;continue}
  if(/^### /.test(l)){h+=`<h4 class="mh4">${inline(l.slice(4))}</h4>`;i++;continue}
  if(/^\|/.test(l)){const rows=[];while(i<L.length&&/^\|/.test(L[i]))rows.push(L[i++]);const cells=r=>r.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
   const hd=cells(rows[0]);h+=`<div class="tbl"><table class="ref"><thead><tr>${hd.map(c=>`<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map(r=>`<tr>${cells(r).map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
  if(/^- \[ \] /.test(l)){h+='<ul class="chk">';while(i<L.length&&/^- \[ \] /.test(L[i])){const t=L[i].slice(6);const k='chk-'+t;h+=`<li><label><input type="checkbox" data-chk="${esc(k)}"${chk[k]?' checked':''}> ${inline(t)}</label></li>`;i++}h+='</ul>';continue}
  if(/^- /.test(l)){h+='<ul>';while(i<L.length&&/^- /.test(L[i]))h+=`<li>${inline(L[i++].slice(2))}</li>`;h+='</ul>';continue}
  if(/^\d+\. /.test(l)){h+='<ol>';while(i<L.length&&/^\d+\. /.test(L[i]))h+=`<li>${inline(L[i++].replace(/^\d+\. /,''))}</li>`;h+='</ol>';continue}
  if(/^---\s*$/.test(l)||!l.trim()){i++;continue}
  const p=[];while(i<L.length&&L[i].trim()&&!/^(```|#|\||- |\d+\. |---)/.test(L[i]))p.push(L[i++]);h+=`<p>${inline(p.join(' '))}</p>`}
 return h}
/* ===== Lesson renderer ===== */
function renderLesson(src){
 const L=src.split('\n');let h='',i=0,toc=[];
 const block=(kind,lines)=>{
  if(kind==='explain'){return `<div class="xbox"><div class="xh">Line by line</div><table class="xt">${lines.filter(l=>/^- /.test(l)).map(l=>{const m=l.slice(2).split(' :: ');return `<tr><td>${inline(m[0])}</td><td>${inline(m.slice(1).join(' :: '))}</td></tr>`}).join('')}</table></div>`}
  if(kind==='exam'){const q=lines[0]||'',ans=lines.slice(1).join(' ');return `<details class="q"><summary><b>Exam question:</b> ${esc(q)}</summary><p>${esc(ans)}</p></details>`}
  const T={render:['👁 What you see','vrender'],real:['🌍 Where it\'s used in real life','vreal'],tip:['💡 Tip','vtip'],warn:['⚠️ Important','vwarn'],mistake:['✗ Common mistakes','vmis']}[kind]||['','vtip'];
  return `<div class="vbox ${T[1]}"><div class="vh">${T[0]}</div>${render(lines.join('\n'),{})}</div>`};
 while(i<L.length){const l=L[i];
  const fm=l.match(/^::fig (\w+)/);if(fm){h+=`<div class="fig">${figs[fm[1]]()}</div>`;i++;continue}
  const bm=l.match(/^:::(\w+)/);if(bm){const b=[];i++;while(i<L.length&&!/^:::\s*$/.test(L[i]))b.push(L[i++]);i++;h+=block(bm[1],b);continue}
  if(/^## /.test(l)){const t=l.slice(3),id='s'+toc.length;toc.push([id,t]);h+=`<h2 class="lh" id="${id}">${inline(t)}</h2>`;i++;continue}
  const b=[];while(i<L.length&&!/^(:::|::fig|## )/.test(L[i])){if(/^```/.test(L[i])){b.push(L[i++]);while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);if(i<L.length)b.push(L[i++]);continue}b.push(L[i++])}
  h+=render(b.join('\n'),st.chk)}
 return {h,toc}}
/* ---------- state ---------- */
let st={done:{},chk:{}};try{st=Object.assign(st,JSON.parse(localStorage.getItem('htmlhub3')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('htmlhub3',JSON.stringify(st))}catch(e){}};
let lastCode='',pendingTry=null;
/* ---------- theme ---------- */
const theme=()=>{try{return localStorage.getItem('hub-theme')||'auto'}catch(e){return 'auto'}};
function applyTheme(t){const r=document.documentElement;if(t==='auto')r.removeAttribute('data-mode');else r.setAttribute('data-mode',t);
 try{localStorage.setItem('hub-theme',t)}catch(e){}document.querySelectorAll('[data-theme-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeSet===t));
 const mt=document.getElementById('mt');if(mt)mt.textContent=isDark()?'☀':'☾'}
const isDark=()=>{const t=theme();return t==='dark'||(t==='auto'&&(document.documentElement.dataset.theme==='dark'||(document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)))};
applyTheme(theme());
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1500)};
/* ---------- sidebar ---------- */
function side(cur){
 $('#side').innerHTML=`<a class="brand" href="#home"><b>&lt;/&gt;</b>HTML Study Hub</a><small>Basic → Advanced → Master</small><button class="sclose" id="sclose" aria-label="Close menu">✕</button><div class="themes" role="group" aria-label="Theme"><button data-theme-set="light" aria-pressed="${theme()==='light'}">☀ Light</button><button data-theme-set="dark" aria-pressed="${theme()==='dark'}">☾ Dark</button><button data-theme-set="auto" aria-pressed="${theme()==='auto'}">Auto</button></div>
 <input type="search" id="fs" placeholder="Search topics or tags… e.g. table, <br>" aria-label="Search topics"><div class="fsn" id="fsn" aria-live="polite"></div>
 <a class="lk big${cur==='home'?' on':''}" href="#home">Start here</a>
 <a class="lk big${cur==='compiler'?' on':''}" href="#compiler">HTML Compiler</a>
 ${GROUPS.map(g=>`<div class="grp">${esc(g.name.toUpperCase())}</div>`+g.ids.map(n=>{const o=ORDER.find(x=>x.n===n);return `<a class="lk${cur===o.slug?' on':''}${st.done[o.slug]?' ok':''}" href="#${o.slug}" data-t="${esc(o.name.toLowerCase())}">${esc(o.name)}<span class="dot" aria-hidden="true"></span></a>`}).join('')).join('')}`;
 const fs=$('#fs');const runSearch=()=>{const q=fs.value.trim().toLowerCase();let shown=0;
  document.querySelectorAll('.side a[data-t]').forEach(a=>{const n=a.getAttribute('href').slice(1);const o=ORDER.find(x=>x.slug===n);
   const body=o?((LESSONS[o.n]||'')+' '+((PAGES[o.n]||{}).md||'')).toLowerCase():'';
   const ok=!q||a.dataset.t.includes(q)||body.includes(q);a.style.display=ok?'':'none';if(ok)shown++;a.classList.toggle('hit',!!q&&ok&&!a.dataset.t.includes(q))});
  document.querySelectorAll('.side .grp').forEach(g=>{let el=g.nextElementSibling,any=false;while(el&&!el.classList.contains('grp')){if(el.dataset.t&&el.style.display!=='none')any=true;el=el.nextElementSibling}g.style.display=any||!q?'':'none'});
  $('#fsn').textContent=q?(shown?shown+' topic'+(shown>1?'s':'')+' found':'No topics found'):'';try{sessionStorage.setItem('hub-q',fs.value)}catch(e){}};
 fs.addEventListener('input',runSearch);
 fs.addEventListener('keydown',e=>{if(e.key==='Enter'){const vis=[...document.querySelectorAll('.side a[data-t]')].filter(a=>a.style.display!=='none');const f=vis.find(a=>!a.classList.contains('hit'))||vis[0];if(f){location.hash=f.getAttribute('href')}}if(e.key==='Escape'){fs.value='';runSearch()}});
 try{const q=sessionStorage.getItem('hub-q');if(q){fs.value=q;runSearch()}}catch(e){}
 const on=$('.side a.lk.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});
}
/* ===== Preview helpers (outputs only; notes text untouched) ===== */
const TBL_CSS='<style id="hub-tbl">:where(table){border-collapse:collapse;margin:6px 0}:where(th,td){border:1px solid #9aa3ad;padding:6px 12px;text-align:left}:where(th){background:#f1f3f5}:where(caption){font-weight:bold;padding:6px}</style>';
const PV_JS=`<script>(function(){function ph(w,h,t){w=w||300;h=h||200;var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="#e8edf3"/><path d="M0 '+h+' L'+w*0.35+' '+h*0.45+' L'+w*0.55+' '+h*0.7+' L'+w*0.72+' '+h*0.5+' L'+w+' '+h+'Z" fill="#b9c6d6"/><circle cx="'+w*0.78+'" cy="'+h*0.28+'" r="'+Math.min(w,h)*0.1+'" fill="#f5c451"/><text x="50%" y="'+(h-12)+'" text-anchor="middle" font-family="Arial" font-size="13" fill="#44515f">'+t.replace(/[<&]/g,'')+'</text></svg>';return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}
addEventListener('error',function(e){var i=e.target;if(i&&i.tagName==='IMG'&&!i.dataset.ph){i.dataset.ph=1;var w=parseInt(i.getAttribute('width'))||parseInt(i.style.width)||300,h=parseInt(i.getAttribute('height'))||parseInt(i.style.height)||Math.round(w*0.66);i.src=ph(w,h,(i.getAttribute('src')||'image')+' (sample picture)')}},true);
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('iframe[src]').forEach(function(f){var s=f.getAttribute('src');if(/^(data:|blob:|about:)/.test(s)||f.hasAttribute('srcdoc'))return;f.srcdoc='<body style="margin:0;font-family:Arial;display:flex;align-items:center;justify-content:center;height:100vh;background:#f4f6f9;color:#44515f;text-align:center"><div><div style="font-size:28px">&#127760;</div><b>Embedded page</b><br><code>'+s.replace(/[<&]/g,'')+'</code><br><small>Shown here as a placeholder</small></div></body>'});});
addEventListener('load',function(){var b=document.body;if(b&&!b.innerText.trim()&&!b.querySelector('img,iframe,input,select,textarea,button,canvas,svg,hr,video,audio,table')){var p=document.createElement('p');p.style.cssText='color:#777;font:14px Arial;margin:0';p.textContent='No visible output: this code goes in <head> (it affects the browser tab, search engines or settings, not the page itself).';b.appendChild(p)}});})();<\/script>`;
function noFetch(c){
 const ph=(lab)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#e8edf3"/><path d="M0 200 L105 90 L165 140 L216 100 L300 200Z" fill="#b9c6d6"/><circle cx="234" cy="56" r="20" fill="#f5c451"/><text x="150" y="188" text-anchor="middle" font-family="Arial" font-size="13" fill="#44515f">'+lab.replace(/[<&"]/g,'')+' (sample picture)</text></svg>');
 c=c.replace(/(<img\b[^>]*?\s)src\s*=\s*(["'])(?!data:|blob:)([^"']*)\2/gi,(m,pre,q,s)=>pre+'src="'+ph(s.split('/').pop()||'image')+'" data-src="'+s.replace(/"/g,'')+'"');
 c=c.replace(/(<iframe\b[^>]*?\s)src\s*=\s*(["'])(?!data:|blob:|about:)([^"']*)\2/gi,(m,pre,q,s)=>/srcdoc/i.test(m)?m:pre+'data-src="'+s.replace(/"/g,'')+'" srcdoc="&lt;body style=&quot;margin:0;font-family:Arial;display:flex;align-items:center;justify-content:center;height:100vh;background:#f4f6f9;color:#44515f;text-align:center&quot;&gt;&lt;div&gt;&lt;div style=&quot;font-size:28px&quot;&gt;&#127760;&lt;/div&gt;&lt;b&gt;Embedded page&lt;/b&gt;&lt;br&gt;&lt;code&gt;'+s.replace(/[<>&"]/g,'')+'&lt;/code&gt;&lt;br&gt;&lt;small&gt;Shown here as a placeholder&lt;/small&gt;&lt;/div&gt;&lt;/body&gt;"');
 c=c.replace(/(<(?:link|script)\b[^>]*?\s)(href|src)\s*=\s*(["'])(?!data:|blob:|https?:)([^"']*)\3/gi,(m,pre,at,q,s)=>pre+'data-'+at+'="'+s.replace(/"/g,'')+'"');
 return c}
function wrapFrag(c){const t=c.trim();
 if(/^<(th|td)\b/i.test(t))return '<table><tr>'+c+'</tr></table>';
 if(/^<(tr|thead|tbody|tfoot|caption|colgroup)\b/i.test(t))return '<table>'+c+'</table>';
 if(/^<(option|optgroup)\b/i.test(t))return '<select>'+c+'</select>';
 if(/^<li\b/i.test(t))return '<ul>'+c+'</ul>';
 if(/^<(dt|dd)\b/i.test(t))return '<dl>'+c+'</dl>';
 return c}
let tblOn=true;try{tblOn=localStorage.getItem('hub-tbl')!=='0'}catch(e){}
/* ---------- previews ---------- */
const guard=`<script>document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){const h=a.getAttribute('href');if(h==='#'||!h.startsWith('#'))e.preventDefault()}},true);document.addEventListener('submit',e=>{if(!e.defaultPrevented){e.preventDefault();let m=e.target.querySelector('.demo-msg');if(!m){m=document.createElement('p');m.className='demo-msg';m.style.color='green';e.target.appendChild(m)}m.textContent='Form is valid and was submitted (demo, no server).'}});<\/script>`;
const doc=c=>{c=noFetch(wrapFrag(c));const inj='<style>body{font-family:Arial,Helvetica,sans-serif}</style>'+TBL_CSS+guard+PV_JS;return /<html|<!DOCTYPE/i.test(c)?(/<head[^>]*>/i.test(c)?c.replace(/<head[^>]*>/i,m=>m+inj):inj+c):'<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,Helvetica,sans-serif;margin:12px;color:#222;background:#fff}</style>'+inj+'</head><body>'+c+'</body></html>'};
const fit=f=>{try{const d=f.contentDocument;if(!d||!d.documentElement)return;const h=Math.min(Math.max(d.documentElement.scrollHeight,50),620);if(Math.abs((parseFloat(f.style.height)||0)-h)>2)f.style.height=h+'px'}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const f=en.target;io.unobserve(f);
 f.addEventListener('load',()=>{fit(f);try{const d=f.contentDocument,later=()=>setTimeout(()=>fit(f),80);['click','input','change','toggle','keyup','load'].forEach(ev=>d.addEventListener(ev,later,true));[150,600,1500].forEach(t=>setTimeout(()=>fit(f),t))}catch(e){}});
 f.srcdoc=doc(codes[f.dataset.run])}),{rootMargin:'400px'});
/* ---------- pages ---------- */
function home(){
 const c=TOPICS.filter(o=>st.done[o.slug]).length;
 return `<div class="hero"><h1>Master HTML, <mark>basic to advanced</mark></h1>
 <p>${TOPICS.length} lessons in W3Schools order, written like textbook chapters: every example runs live, is explained line by line, shows what you will see, and where it is used on real websites.</p>
 <div class="lvls"><div><b>📖 Explained line by line</b><span>Every example is broken down tag by tag and attribute by attribute.</span></div><div><b>👁 Live output</b><span>See the result of every example, and press Try it to edit it in the compiler.</span></div><div><b>🎯 Exam ready</b><span>Tables, common mistakes and an exam question with answer in every lesson.</span></div></div>
 <div class="cta"><a href="#${TOPICS[0].slug}">Start with Topic 1</a><a class="alt" href="#compiler">Open the compiler</a><a class="alt" href="#revision-checklist">Revision checklist</a></div>
 <div class="tree">${figs.tree()}</div></div>
 <div class="box" style="margin-top:18px"><b>Your progress:</b> ${c} of ${TOPICS.length} topics completed<div class="pbar"><i style="width:${c/TOPICS.length*100}%"></i></div></div>
 <div class="cards">${GROUPS.map(g=>`<div class="card"><h3>${esc(g.name)}</h3>${g.ids.map(n=>{const o=ORDER.find(x=>x.n===n);return `<a href="#${o.slug}">${st.done[o.slug]?'✓ ':''}${esc(o.name)}</a>`}).join('')}</div>`).join('')}</div>`}
function topic(o){
 const P=PAGES[o.n],mt=MINE[o.n],n=mt&&byT[mt],D=mt&&DEEP[mt],more=(mt&&MORE[mt])||[];
 const i=ORDER.indexOf(o),p=ORDER[i-1],x=ORDER[i+1];
 const isTopic=!['10','16','26','final'].includes(o.n)&&!/^[A-F]$/.test(o.n);
 const num=isTopic?`Topic ${TOPICS.indexOf(o)+1} of ${TOPICS.length}`:o.g.name;
 let h=`<div class="pg"><div class="crumb">${esc(o.g.name)} › ${num}</div><h1>${esc(o.name)}</h1>`;
 if(LESSONS[o.n]){const R=renderLesson(LESSONS[o.n]);const [first,...rest]=R.h.split('</p>');
  h+=`<div class="lead">${first}</p></div>`;
  if(R.toc.length>2)h+=`<nav class="toc" aria-label="In this lesson"><b>In this lesson</b><ol>${R.toc.map(t=>`<li><a href="#" data-jump="${t[0]}">${inline(t[1])}</a></li>`).join('')}</ol></nav>`;
  h+=rest.join('</p>');
  h+=`<label class="done"><input type="checkbox" id="dn"${st.done[o.slug]?' checked':''}> I have completed this lesson</label>`;
  if(MINE[o.n]&&W[MINE[o.n]])h+=`<p class="refs">References: <a href="https://www.w3schools.com/html/${W[MINE[o.n]]}">W3Schools – ${esc(o.name)}</a> · <a href="https://developer.mozilla.org/en-US/docs/Web/HTML">MDN HTML reference</a></p>`;
  h+=`<p class="hint">Tip: use <kbd>←</kbd> <kbd>→</kbd> for previous/next topic, <kbd>/</kbd> to search, <kbd>T</kbd> to switch theme.</p><div class="pn">${p?`<a href="#${p.slug}"><small>‹ Previous</small>${esc(p.name)}</a>`:'<span></span>'}${x?`<a href="#${x.slug}" style="text-align:right"><small>Next ›</small>${esc(x.name)}</a>`:''}</div></div>`;
  return h}
 if(n)h+=`<div class="why"><b>Why we use it:</b> ${md(n.why)}</div>`;
 if(n)h+=`<nav class="onpage" aria-label="On this page"><a href="#" data-jump="l1">Level 1 · Learn</a><a href="#" data-jump="l2">Level 2 · Understand</a><a href="#" data-jump="l3">Level 3 · Master</a><a href="#" data-jump="l4">Exam question</a></nav>`;
 if(n)h+=`<h2 class="lvl" id="l1"><span>1</span> Learn <small>basic notes</small></h2>`;
 if(o.n==='1')h+=`<div class="fig">${figs.tree()}</div>`;
 h+=`<div class="mdx">${render(P.md,st.chk)}</div>`;
 if(n){
  h+=`<h2 class="lvl" id="l2"><span>2</span> Understand <small>go deeper</small></h2>`;
  if(n.fig&&n.fig!=='tree')h+=`<div class="fig">${figs[n.fig]()}</div>`;
  if(D)h+=`<div class="prose">${D.ex.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
  h+=`<div class="box simple"><h3>Quick summary</h3><ul>${n.simple.map(s=>`<li>${md(s)}</li>`).join('')}</ul></div>`;
  if(D)h+=`<h3 class="mh">Reference table</h3><div class="tbl"><table class="ref"><thead><tr><th>${esc(D.refH[0])}</th><th>${esc(D.refH[1])}</th></tr></thead><tbody>${D.ref.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  h+=`<h3 class="mh">Practice example</h3>`+codeBlock(n.code,'html','','',n.prev);
  if(more.length)h+=`<h3 class="mh">More examples (${more.length})</h3>`+more.map(m=>codeBlock(m.code,'html',m.h,m.d)).join('');
  h+=`<h2 class="lvl" id="l3"><span>3</span> Master <small>advanced level</small></h2>`;
  h+=`<div class="box adv"><h3>Advanced points</h3><ul>${n.adv.map(s=>`<li>${md(s)}</li>`).join('')}</ul></div>`;
  if(D)h+=`<div class="cols"><div class="box mis"><h3>Common mistakes</h3><ul>${D.mis.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><div class="box key"><h3>Points to remember</h3><ul>${D.key.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div></div>`;
  h+=`<details class="q" id="l4"><summary><b>Exam question:</b> ${esc(n.q[0])}</summary><p>${esc(n.q[1])}</p></details>`;
 }
 if(isTopic)h+=`<label class="done"><input type="checkbox" id="dn"${st.done[o.slug]?' checked':''}> I have completed this topic</label>`;
 if(n&&window.W&&W[mt])h+=`<p class="refs">References: <a href="https://www.w3schools.com/html/${W[mt]}">W3Schools – ${esc(o.name)}</a> · <a href="https://developer.mozilla.org/en-US/docs/Web/HTML">MDN HTML reference</a></p>`;
 h+=`<p class="hint">Tip: use <kbd>←</kbd> <kbd>→</kbd> for previous/next topic, <kbd>/</kbd> to search, <kbd>T</kbd> to switch theme.</p><div class="pn">${p?`<a href="#${p.slug}"><small>‹ Previous</small>${esc(p.name)}</a>`:'<span></span>'}${x?`<a href="#${x.slug}" style="text-align:right"><small>Next ›</small>${esc(x.name)}</a>`:''}</div></div>`;
 return h}
/* ===== COMPILER (separate block) ===== */
function compiler(){
 return `<div class="cfull" id="cfull">
 <div class="ctool">
  <button class="btn cexit" id="cexit" aria-label="Exit compiler">✕ Exit</button>
  <span class="cname">HTML Compiler</span>
  <span class="csep"></span>
  <button class="btn try" id="run" title="Run (Ctrl+Enter)">▶ Run</button>
  <label class="cauto"><input type="checkbox" id="auto" checked> Auto-run</label>
  <label class="cauto" title="Show borders on tables (no CSS needed)"><input type="checkbox" id="tbl"${tblOn?' checked':''}> Table borders</label>
  <select id="pick" aria-label="Load an example"><option value="">Load example…</option>${TOPICS.filter(o=>MINE[o.n]).map(o=>`<option value="${o.n}">${esc(o.name)}</option>`).join('')}<option value="final">Final Project</option></select>
  <button class="btn" id="cc">Copy</button>
  <button class="btn" id="rst" title="Back to the starter page">Reset</button>
  <button class="btn" id="clr" title="Empty the editor">Clear</button>
  <button class="btn" id="dl">Download</button>
  <span class="csave" id="sv">Saved</span>
 </div>
 <div class="cbody" id="cbody">
  <div class="pane cedit"><div class="pane-h"><span>📄 index.html</span><span id="pos">Ln 1, Col 1</span></div>
   <div class="edwrap"><div class="gut" id="gut" aria-hidden="true"></div><div class="edin"><pre id="hlpre" aria-hidden="true"><code id="hlc"></code></pre><textarea id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTML code editor"></textarea></div></div>
   <div class="stat"><span>Auto-indent on · auto-close tags on</span><span id="cnt"></span></div></div>
  <div class="chandle" id="chandle" role="separator" aria-orientation="vertical" aria-label="Resize editor" tabindex="0"></div>
  <div class="pane bw">
   <div class="tabs"><div class="tab"><span class="fav">🌐</span><span id="tabt">Untitled</span><span class="x" aria-hidden="true">×</span></div><span class="newtab" aria-hidden="true">+</span></div>
   <div class="addr"><button id="bk" aria-label="Back" disabled>←</button><button id="rl" aria-label="Reload">⟳</button><div class="url"><span class="lock" id="lock">ⓘ</span><span id="url">file:///index.html</span></div></div>
   <iframe id="res" title="Result"></iframe></div>
 </div></div>`}
function finalProject(){const id='e'+(exN++);codes[id]=PROJECT;
 return `<div class="pg"><div class="crumb">Projects</div><h1>Final Project – College Portal</h1>
 <div class="why"><b>Goal:</b> one complete website that uses every topic from Fundamentals to Input Form Attributes. Run it, read the code, then try the challenges.</div>
 <ul class="feat"><li>DOCTYPE, head, meta, title</li><li>Internal CSS, classes, ids</li><li>header, nav, main, section, aside, footer</li><li>Headings, paragraphs, formatting</li><li>blockquote, abbr, entities</li><li>Links and bookmarks</li><li>Ordered + nested lists</li><li>Table with caption, colspan, rowspan</li><li>fieldset + legend</li><li>All input types</li><li>select, optgroup, datalist, textarea, output</li><li>required, minlength, maxlength, min, max, step, pattern</li><li>readonly, autofocus, placeholder</li><li>submit, reset, formnovalidate</li><li>iframe and JavaScript</li></ul>
 <div class="ex"><div class="codebar"><span>Running website</span><div><button class="btn" data-copy="${id}">Copy code</button><button class="btn try" data-try="${id}">Open in compiler ›</button></div></div><div class="out"><iframe title="Project preview" data-run="${id}"></iframe></div></div>
 <h3 class="mh">Full source code</h3><div class="ex"><pre><code>${hl(PROJECT)}</code></pre></div>
 <h3 class="mh">Challenges</h3><div class="box"><ol><li>Add a "Year of passing" dropdown (2022–2026).</li><li>Add a confirm-email field.</li><li>Add a B.Com row with its own hostel fee.</li><li>Change nav link colour on hover.</li><li>Add a Contact section with <code>&lt;address&gt;</code> and a <code>tel:</code> link.</li></ol></div>
 <div class="pn"><a href="#project-iv-multi-page-website"><small>‹ Previous</small>Project IV</a><a href="#complete-tag-reference" style="text-align:right"><small>Next ›</small>Complete Tag Reference</a></div></div>`}
/* ---------- interactions ---------- */
function spy(){const pills=[...document.querySelectorAll('.onpage a')];const secs=pills.map(p=>document.getElementById(p.dataset.jump)).filter(Boolean);
 const y=scrollY+140;let cur=null;secs.forEach(s=>{if(s.offsetTop<=y)cur=s.id});pills.forEach(p=>p.classList.toggle('cur',p.dataset.jump===cur));
 const h=document.documentElement.scrollHeight-innerHeight;$('#rp').style.width=(h>0?scrollY/h*100:0)+'%';$('#top').classList.toggle('show',scrollY>700)}
addEventListener('scroll',spy,{passive:true});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='/'){e.preventDefault();document.body.classList.add('menu');const f=$('#fs');if(f)f.focus()}
 const pn=document.querySelectorAll('.pn a');if(e.key==='ArrowRight'&&pn.length){const n=[...pn].find(a=>a.textContent.startsWith('Next'));if(n)location.hash=n.getAttribute('href')}
 if(e.key==='ArrowLeft'&&pn.length){const n=[...pn].find(a=>a.textContent.startsWith('‹'));if(n)location.hash=n.getAttribute('href')}
 if(e.key==='t')applyTheme(isDark()?'light':'dark')});
/* ---------- router ---------- */
const CKEY='hub-code';
const loadCode=()=>{try{return localStorage.getItem(CKEY)}catch(e){return null}};
const saveCode=c=>{try{localStorage.setItem(CKEY,c);return true}catch(e){return false}};
function hlx(src){const E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');let out='',last=0;
 const re=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>|$)/gi;let m;
 while((m=re.exec(src))){out+=hlHtml(src.slice(last,m.index))+hlHtml(m[1])+(m[2].toLowerCase()==='style'?hlCss(m[3],E):hlJs(m[3],E))+hlHtml(m[4]);last=m.index+m[0].length;if(!m[0].length)re.lastIndex++}
 return out+hlHtml(src.slice(last))}
function hlCss(c,E){return c.replace(/(\/\*[\s\S]*?(?:\*\/|$))|([^{}]+)(?=\{)|([\w-]+)(\s*:)([^;{}]*)|([^]+?)/g,(m,cm,sel,prop,col,val,o)=>cm?'<span class="c">'+E(cm)+'</span>':sel?'<span class="sel">'+E(sel)+'</span>':prop?'<span class="an">'+E(prop)+'</span>'+E(col)+'<span class="s">'+E(val)+'</span>':E(o))}
function hlJs(c,E){return c.replace(/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(let|const|var|function|return|if|else|for|while|do|new|class|this|true|false|null|undefined|of|in|switch|case|break|continue|try|catch|typeof|async|await)\b|\b(\d+(?:\.\d+)?)\b|([^]+?)/g,(m,cm,st,kw,num,o)=>cm?'<span class="c">'+E(cm)+'</span>':st?'<span class="s">'+E(st)+'</span>':kw?'<span class="kw">'+kw+'</span>':num?'<span class="num">'+num+'</span>':E(o))}
function hlHtml(src){const E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 return src.replace(/(<!--[\s\S]*?(?:-->|$))|(<!DOCTYPE[^>]*>)|(<\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)(\s*\/?>)?|([^<]+|<)/gi,(m,c,dt,lt,tag,attrs,end,txt)=>{
  if(c)return '<span class="c">'+E(c)+'</span>';if(dt)return '<span class="dt">'+E(dt)+'</span>';if(txt!==undefined)return E(txt);
  const at=(attrs||'').replace(/(\s+)([^\s=]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+))?/g,(m2,sp,n,eq,v)=>sp+'<span class="an">'+E(n)+'</span>'+(eq?E(eq)+'<span class="s">'+E(v)+'</span>':''));
  return '<span class="p">'+E(lt)+'</span><span class="k">'+E(tag)+'</span>'+at+(end?'<span class="p">'+E(end)+'</span>':'')})}
const BRIDGE=`<script>(function(){function post(m){try{parent.postMessage(m,'*')}catch(e){}}
document.addEventListener('submit',function(e){if(e.defaultPrevented)return;e.preventDefault();var f=e.target,b=e.submitter;var fd=new FormData(f);if(b&&b.name)fd.append(b.name,b.value);var d=[];fd.forEach(function(v,k){d.push([k,typeof v==='string'?v:(v.name||'(file)')])});
 post({hub:'submit',action:(b&&b.getAttribute('formaction'))||f.getAttribute('action')||'',method:((b&&b.getAttribute('formmethod'))||f.getAttribute('method')||'get').toUpperCase(),enctype:(b&&b.getAttribute('formenctype'))||f.getAttribute('enctype')||'application/x-www-form-urlencoded',target:(b&&b.getAttribute('formtarget'))||f.getAttribute('target')||'',data:d})});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(h.charAt(0)==='#'&&h.length>1)return;e.preventDefault();post({hub:'nav',href:h,target:a.getAttribute('target')||''})},true);
addEventListener('load',function(){post({hub:'title',title:document.title})});new MutationObserver(function(){post({hub:'title',title:document.title})}).observe(document.documentElement,{subtree:true,childList:true,characterData:true});})();<\/script>`;
const cdoc=c=>{c=noFetch(c);const inj=BRIDGE+(tblOn?TBL_CSS:'')+PV_JS;return /<html|<!DOCTYPE/i.test(c)?(/<head[^>]*>/i.test(c)?c.replace(/<head[^>]*>/i,m=>m+inj):inj+c):'<!DOCTYPE html><html><head><meta charset="utf-8">'+inj+'</head><body>'+c+'</body></html>'};
const STARTER='<!DOCTYPE html>\n<html>\n    <head>\n        <title>My Page</title>\n    </head>\n    <body>\n        <h1>Hello!</h1>\n        <p>Edit me and watch the result.</p>\n    </body>\n</html>';
let prevPage='home';
/* ===== Smart editor (VS Code-like indentation) ===== */
const IU='    ';
const VOID=/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr|!doctype)$/i;
const RAWT=/^(script|style)$/i, PRET=/^(pre|textarea)$/i;
function fmtCode(src){
 const out=[];let d=0,mode=null,base=0,br=0,inCom=false;
 for(const line of src.replace(/\r/g,'').replace(/\t/g,IU).split('\n')){
  let t=line.trim();
  if(mode==='pre'){out.push(line);if(/<\/(pre|textarea)>/i.test(t)){mode=null;d=Math.max(0,d-1)}continue}
  if(mode==='raw'){
   if(/^<\/(script|style)>/i.test(t)){mode=null;d=base;out.push(IU.repeat(d)+t);continue}
   if(!t){out.push('');continue}
   const lead=(t.match(/^[}\])]+/)||[''])[0].length;br=Math.max(0,br-lead);
   out.push(IU.repeat(base+1+br)+t);
   br=Math.max(0,br+(t.match(/[{[(]/g)||[]).length-(t.match(/[}\])]/g)||[]).length+lead);
   if(/<\/(script|style)>\s*$/i.test(t)){mode=null;d=base}
   continue}
  if(!t){out.push('');continue}
  if(inCom){out.push(IU.repeat(d)+t);if(t.includes('-->'))inCom=false;continue}
  let s=t.replace(/<!--[\s\S]*?-->/g,'');
  if(/<!--/.test(s)){inCom=true;s=s.slice(0,s.indexOf('<!--'))}
  const tags=[...s.matchAll(/<(\/?)([a-zA-Z][\w-]*|!doctype)\b[^>]*?(\/?)>/gi)];
  const lc=(s.trim().match(/^(<\/[\w-]+\s*>\s*)+/)||[''])[0];const i=(lc.match(/<\//g)||[]).length;
  d=Math.max(0,d-i);out.push(IU.repeat(d)+t);
  for(let k=i;k<tags.length;k++){const [,cl,name,self]=tags[k];
   if(VOID.test(name)||self)continue;
   if(cl){d=Math.max(0,d-1);continue}
   const rest=s.slice(tags[k].index+tags[k][0].length);
   if(RAWT.test(name)&&!new RegExp('</'+name+'>','i').test(rest)){mode='raw';base=d;br=0;d++;break}
   if(PRET.test(name)&&!new RegExp('</'+name+'>','i').test(rest)){mode='pre';d++;break}
   d++}
 }
 return out.join('\n')}
function attachSmartEditor(ed,changed){
 const lineStart=p=>ed.value.lastIndexOf('\n',p-1)+1;
 const inRaw=p=>{const b=ed.value.slice(0,p).toLowerCase();return Math.max(b.lastIndexOf('<script'),b.lastIndexOf('<style'))>Math.max(b.lastIndexOf('</script'),b.lastIndexOf('</style'))};
 const openStack=p=>{const b=ed.value.slice(0,p).replace(/<!--[\s\S]*?-->/g,m=>m.replace(/[^\n]/g,' ')).replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi,(m,a,n,c,z)=>a+c.replace(/[^\n]/g,' ')+z);
  const st=[];for(const m of b.matchAll(/<(\/?)([a-zA-Z][\w-]*)\b[^>]*?(\/?)>/g)){if(VOID.test(m[2])||m[3])continue;
   if(m[1]){for(let j=st.length-1;j>=0;j--)if(st[j].n.toLowerCase()===m[2].toLowerCase()){st.length=j;break}}
   else{const ls=b.lastIndexOf('\n',m.index-1)+1;st.push({n:m[2],ind:b.slice(ls).match(/^ */)[0]})}}
  return st};
 const put=(text,from,to,caret)=>{ed.setRangeText(text,from,to,'end');if(caret!=null)ed.selectionStart=ed.selectionEnd=caret;changed()};
 ed.addEventListener('keydown',e=>{
  const s=ed.selectionStart,en=ed.selectionEnd,v=ed.value;
  if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   e.preventDefault();const ls=lineStart(s);const before=v.slice(ls,s),after=v.slice(en,v.indexOf('\n',en)<0?v.length:v.indexOf('\n',en));
   let ind=before.match(/^ */)[0];const raw=inRaw(s);
   const openTag=!raw&&/<([a-zA-Z][\w-]*)\b[^<>]*>\s*$/.exec(before);
   const opens=(openTag&&!VOID.test(openTag[1])&&!/\/>\s*$/.test(before)&&!new RegExp('</'+openTag[1]+'>','i').test(before.slice(openTag.index)))||/[{[(]\s*$/.test(before)||(raw===false&&/<(script|style)\b[^>]*>\s*$/i.test(before));
   const closesNext=/^\s*(<\/|[}\])])/.test(after);
   if(opens&&closesNext){const mid='\n'+ind+IU;put(mid+'\n'+ind,s,en,s+mid.length);return}
   if(opens)ind+=IU;
   put('\n'+ind,s,en);return}
  if(e.key==='Tab'){e.preventDefault();
   if(s!==en&&v.slice(s,en).includes('\n')){const ls=lineStart(s);const blk=v.slice(ls,en);const nb=e.shiftKey?blk.replace(/^ {1,4}/gm,''):blk.replace(/^/gm,IU);ed.setRangeText(nb,ls,en,'select');changed();return}
   if(e.shiftKey){const ls=lineStart(s);const m=v.slice(ls).match(/^ {1,4}/);if(m)put('',ls,ls+m[0].length,Math.max(ls,s-m[0].length));return}
   const col=s-lineStart(s);put(' '.repeat(4-col%4),s,en);return}
  if(e.key==='Backspace'&&s===en){const ls=lineStart(s);const pre=v.slice(ls,s);if(pre.length&&/^ +$/.test(pre)){e.preventDefault();const k=pre.length%4||4;put('',s-k,s);return}}
  if(e.key==='>'&&s===en&&!inRaw(s)){const b=v.slice(0,s);const m=b.match(/<([a-zA-Z][\w-]*)(?:\s[^<>]*)?$/);
   if(m&&!VOID.test(m[1])&&!/\/$/.test(b)){e.preventDefault();put('></'+m[1]+'>',s,en,s+1);return}}
  if(e.key==='/'&&s===en&&v[s-1]==='<'&&!inRaw(s)){const st=openStack(s-1);const top=st[st.length-1];if(top){e.preventDefault();const ls=lineStart(s);
   if(/^ *<$/.test(v.slice(ls,s))){const txt=top.ind+'</'+top.n+'>';put(txt,ls,s)}else put('/'+top.n+'>',s,en);return}}
 });
 ed.addEventListener('paste',()=>setTimeout(()=>{const before=ed.value.length,p=ed.selectionStart;ed.value=fmtCode(ed.value);const np=Math.max(0,Math.min(ed.value.length,p+(ed.value.length-before)));ed.selectionStart=ed.selectionEnd=np;changed(true)},0));
}
function setupCompiler(start){
 const ed=$('#ed'),res=$('#res'),hc=$('#hlc'),pre=$('#hlpre'),gut=$('#gut');let showing='code';
 const paint=()=>{hc.innerHTML=hlx(ed.value)+'\n ';const n=ed.value.split('\n').length;let g='';for(let i=1;i<=n;i++)g+=i+'\n';gut.textContent=g;$('#cnt').textContent=n+' lines · '+ed.value.length+' chars';sync()};
 const sync=()=>{pre.scrollTop=ed.scrollTop;pre.scrollLeft=ed.scrollLeft;gut.scrollTop=ed.scrollTop};
 const pos=()=>{const b=ed.value.slice(0,ed.selectionStart).split('\n');$('#pos').textContent='Ln '+b.length+', Col '+(b[b.length-1].length+1)};
 const setTitle=t=>{const m=ed.value.match(/<title[^>]*>([\s\S]*?)<\/title>/i);t=(t&&t.trim())||(m&&m[1].trim())||'Untitled';$('#tabt').textContent=t};
 const run=()=>{showing='code';res.srcdoc=cdoc(ed.value);$('#url').textContent='file:///index.html';$('#lock').textContent='ⓘ';$('#bk').disabled=true;setTitle()};
 const persist=()=>{lastCode=ed.value;$('#sv').textContent=saveCode(ed.value)?'Saved ✓':'Not saved (storage blocked)'};
 ed.value=start;paint();run();persist();
 const H=[{v:ed.value,s:0,e:0}];let hi=0,ht=null,restoring=false;
 const rec=()=>{clearTimeout(ht);ht=null;if(H[hi].v===ed.value)return;H.length=hi+1;H.push({v:ed.value,s:ed.selectionStart,e:ed.selectionEnd});if(H.length>300)H.shift();hi=H.length-1};
 const recSoon=()=>{clearTimeout(ht);ht=setTimeout(rec,600)};
 const restore=x=>{restoring=true;ed.value=x.v;ed.selectionStart=x.s;ed.selectionEnd=x.e;ed.dispatchEvent(new Event('input'));restoring=false;ed.focus()};
 const undo=()=>{if(ht)rec();if(hi>0){hi--;restore(H[hi]);toast('Undo')}};
 const redo=()=>{if(ht)rec();if(hi<H.length-1){hi++;restore(H[hi]);toast('Redo')}};
 ed.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!(e.ctrlKey||e.metaKey))return;
  if(k==='z'&&!e.shiftKey){e.preventDefault();undo()}else if(k==='y'||(k==='z'&&e.shiftKey)){e.preventDefault();redo()}},true);
 ed.addEventListener('input',()=>{if(restoring)return;recSoon()});
 ['cut','paste','drop'].forEach(ev=>ed.addEventListener(ev,()=>{if(ht)rec();setTimeout(rec,30)}));
 const setCode=(c,f)=>{if(ht)rec();ed.value=f?fmtCode(c):c;paint();persist();run();rec()};let t,s;
 ed.addEventListener('input',()=>{paint();$('#sv').textContent='Saving…';clearTimeout(s);s=setTimeout(persist,300);if($('#auto').checked){clearTimeout(t);t=setTimeout(run,450)}});
 ed.addEventListener('scroll',sync);['keyup','click','select'].forEach(ev=>ed.addEventListener(ev,pos));
 attachSmartEditor(ed,()=>ed.dispatchEvent(new Event('input')));
 $('#tbl').addEventListener('change',e=>{tblOn=e.target.checked;try{localStorage.setItem('hub-tbl',tblOn?'1':'0')}catch(err){}run()});
 $('#run').addEventListener('click',run);$('#rl').addEventListener('click',run);$('#bk').addEventListener('click',run);
 $('#pick').addEventListener('change',e=>{const v=e.target.value;if(!v)return;setCode(v==='final'?PROJECT:byT[MINE[v]].code,true);e.target.value='';toast('Example loaded')});
 $('#rst').addEventListener('click',()=>{setCode(STARTER);toast('Reset to the starter page');ed.focus()});
 $('#clr').addEventListener('click',()=>{setCode('');toast('Editor cleared');ed.focus()});
 $('#dl').addEventListener('click',async()=>{const fn=(($('#tabt').textContent||'index').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-')||'index')+'.html';
  try{const dlns=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dlns){await dlns.save({filename:fn,data:ed.value});toast('Saved '+fn);return}}catch(err){toast('Download cancelled');return}
  try{const u=URL.createObjectURL(new Blob([ed.value],{type:'text/html'}));const l=document.createElement('a');l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Downloading '+fn)}catch(err){toast('Download not available here – use Copy')}});
 $('#cexit').addEventListener('click',()=>{location.hash=prevPage||'home'});
 const body=$('#cbody'),hd=$('#chandle');let ew=65;try{ew=+localStorage.getItem('hub-ew')||65}catch(e){}
 const setW=v=>{ew=Math.min(80,Math.max(30,v));body.style.setProperty('--ew',ew+'%');try{localStorage.setItem('hub-ew',ew)}catch(e){}};setW(ew);
 hd.addEventListener('pointerdown',e=>{e.preventDefault();hd.setPointerCapture(e.pointerId);body.classList.add('drag');const r=body.getBoundingClientRect();
  const mv=ev=>setW((ev.clientX-r.left)/r.width*100);const up=()=>{body.classList.remove('drag');hd.removeEventListener('pointermove',mv);hd.removeEventListener('pointerup',up)};hd.addEventListener('pointermove',mv);hd.addEventListener('pointerup',up)});
 hd.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setW(ew-2);if(e.key==='ArrowRight')setW(ew+2)});
 $('#cc').addEventListener('click',()=>{try{navigator.clipboard.writeText(ed.value).then(()=>toast('Code copied'),()=>toast('Select the code and press Ctrl+C'))}catch(err){toast('Select the code and press Ctrl+C')}});
 window.onmessage=e=>{const m=e.data;if(!m||!m.hub||e.source!==res.contentWindow)return;
  if(m.hub==='title'&&showing==='code')setTitle(m.title);
  const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  if(m.hub==='submit'){const q=new URLSearchParams(m.data).toString();const act=m.action||'index.html';const url=m.method==='GET'?act+(q?'?'+q:''):act;showing='resp';
   $('#url').textContent=url;$('#lock').textContent=/^https:/.test(act)?'🔒':'ⓘ';$('#tabt').textContent=act;$('#bk').disabled=false;
   res.srcdoc=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;margin:20px;color:#222}h2{margin:6px 0 4px}.ok{display:inline-block;background:#e6f4ea;color:#137333;font-weight:bold;padding:3px 10px;border-radius:4px}table{border-collapse:collapse;margin-top:12px;width:100%}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f3f3f3}code{background:#f3f3f3;padding:2px 5px}p{color:#555}</style></head><body><span class="ok">200 OK</span><h2>Form submitted</h2><p>The browser sent a <b>${E(m.method)}</b> request to <code>${E(act)}</code>${m.method==='POST'?' with the data in the request body ('+E(m.enctype)+')':' with the data in the URL'}${m.target?' (target='+E(m.target)+')':''}.</p><table><tr><th>name</th><th>value</th></tr>${m.data.length?m.data.map(r=>`<tr><td>${E(r[0])}</td><td>${E(r[1])}</td></tr>`).join(''):'<tr><td colspan="2">No fields with a name attribute were sent.</td></tr>'}</table><p>Demo response: a real server would process this data. Press ← in the toolbar to go back.</p></body></html>`}
  if(m.hub==='nav'){showing='resp';$('#url').textContent=m.href||'#';$('#tabt').textContent=m.href||'Link';$('#bk').disabled=false;
   res.srcdoc=`<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;margin:20px;color:#222"><h2>Link clicked</h2><p>This link would open <code style="background:#f3f3f3;padding:2px 5px">${E(m.href)}</code>${m.target?' in <b>'+E(m.target)+'</b>':''}.</p><p style="color:#555">The compiler shows a single page, so other pages and websites are not loaded here. Press ← to go back.</p></body></html>`}};
}
function route(){
 exN=0;for(const k in codes)delete codes[k];
 const h=location.hash.slice(1)||'home';const o=ORDER.find(x=>x.slug===h);
 const key=o?o.slug:['compiler'].includes(h)?h:'home';
 if(key!=='compiler')prevPage=h;
 side(key);document.body.classList.remove('menu');document.body.classList.toggle('cmpmode',key==='compiler');
 $('#main').innerHTML=o?(o.n==='final'?finalProject():topic(o)):key==='compiler'?compiler():home();
 document.title=(o?o.name+' – ':key==='compiler'?'Compiler – ':'')+'HTML Study Hub';
 if(key==='compiler'){const c=pendingTry!==null?fmtCode(pendingTry):(lastCode||loadCode()||STARTER);pendingTry=null;setupCompiler(c)}
 document.querySelectorAll('iframe[data-run]').forEach(f=>io.observe(f));
 const dn=$('#dn');if(dn)dn.addEventListener('change',()=>{if(dn.checked)st.done[o.slug]=1;else delete st.done[o.slug];save();side(o.slug);if(dn.checked)toast('✓ Topic completed – nice work!')});
 window.scrollTo(0,0);const m=$('#main');m.classList.remove('enter');void m.offsetWidth;m.classList.add('enter');spy();
}
document.addEventListener('click',e=>{
 const ts=e.target.closest('[data-theme-set]');if(ts){applyTheme(ts.dataset.themeSet);return}
 if(e.target.closest('#sclose')){document.body.classList.remove('menu');return}
 if(e.target.closest('#mt')){applyTheme(isDark()?'light':'dark');return}
 if(e.target.closest('#top')){scrollTo({top:0,behavior:'smooth'});return}
 const j=e.target.closest('[data-jump]');if(j){e.preventDefault();const t=document.getElementById(j.dataset.jump);if(t)t.scrollIntoView({behavior:'smooth'});return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.try){pendingTry=codes[b.dataset.try];lastCode=pendingTry;if(location.hash==='#compiler')route();else location.hash='compiler'}
 if(b.dataset.copy){const c=codes[b.dataset.copy];try{navigator.clipboard.writeText(c).then(()=>{toast('Code copied')},()=>{})}catch(err){}}});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.chk;if(!k)return;if(e.target.checked)st.chk[k]=1;else delete st.chk[k];save()});
$('#mb').addEventListener('click',()=>document.body.classList.toggle('menu'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu')});
window.addEventListener('hashchange',route);
route();
}
