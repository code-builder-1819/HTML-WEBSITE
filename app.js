{
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md=t=>esc(t).replace(/\[\[(.+?)\]\]/g,'<code>$1</code>');
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const hl=code=>{
  let h=code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return h.replace(/(&lt;!--[\s\S]*?--&gt;)|("[^"\n]*")|(&lt;\/?)([a-zA-Z][a-zA-Z0-9-]*)/g,(m,c,s,lt,tag)=>
    c?'<span class="c">'+c+'</span>':s?'<span class="s">'+s+'</span>':lt+'<span class="k">'+tag+'</span>');
};
/* ---------- figures ---------- */
const sn=(x,y,w,h,col,label,rot)=>`<g transform="rotate(${rot||0} ${x+w/2} ${y+h/2})"><rect x="${x+3}" y="${y+4}" width="${w}" height="${h}" rx="3" fill="rgba(0,0,0,.18)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:var(--${col})"/><circle cx="${x+w/2}" cy="${y+4}" r="5" fill="#c2163f"/><text x="${x+w/2}" y="${y+h/2+6}" text-anchor="middle" class="svgm" font-size="16" font-weight="600">${esc(label)}</text></g>`;
const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} C ${x1} ${(y1+y2)/2}, ${x2} ${(y1+y2)/2}, ${x2} ${y2}" stroke="#7a1030" stroke-width="2" fill="none" stroke-dasharray="1 0"/>`;
function tree(){
  const W=118,H=52,top=[391,18],mid=[[170,118,'head','o'],[612,118,'body','b']];
  const kids=[[40,224,'title','y'],[170,224,'meta','y'],[300,224,'link','y'],[480,224,'h1','p'],[612,224,'p','p'],[744,224,'img','p']];
  let s=`<svg viewBox="0 0 900 318" role="img" aria-label="HTML document tree: html contains head (title, meta, link) and body (h1, p, img)">`;
  s+=line(top[0]+W/2,top[1]+H,mid[0][0]+W/2,mid[0][1])+line(top[0]+W/2,top[1]+H,mid[1][0]+W/2,mid[1][1]);
  kids.forEach((k,i)=>{const p=i<3?mid[0]:mid[1];s+=line(p[0]+W/2,p[1]+H,k[0]+W/2,k[1])});
  s+=sn(top[0],top[1],W,H,'y','<html>',-2);
  mid.forEach((m,i)=>s+=sn(m[0],m[1],W,H,m[3],'<'+m[2]+'>',i?2:-1.5));
  kids.forEach((k,i)=>s+=sn(k[0],k[1],W,H,k[3],'<'+k[2]+'>',[1.5,-1,2,-2,1,-1.5][i]));
  s+=`<text x="229" y="304" text-anchor="middle" class="svgt" font-size="19" style="fill:var(--board-ink)">head = info about the page (not shown)</text>`;
  s+=`<text x="671" y="304" text-anchor="middle" class="svgt" font-size="19" style="fill:var(--board-ink)">body = everything you see</text>`;
  s+=`<text x="520" y="50" class="svgt" font-size="19" style="fill:var(--board-ink)">root element</text></svg>`;
  return s;
}
const figs={
 tree,
 blockinline:()=>`<svg viewBox="0 0 520 210" role="img" aria-label="Block elements stack and take full width; inline elements sit side by side in a line">
  <rect x="6" y="6" width="508" height="198" rx="6" fill="none" stroke="#2b2118" stroke-dasharray="5 4"/>
  <text x="14" y="24" class="svgt" font-size="15">page width</text>
  <rect x="16" y="34" width="488" height="40" rx="4" fill="#ff8a65"/><text x="28" y="60" class="svgm" font-size="14">&lt;div&gt; block – new line, full width</text>
  <rect x="16" y="82" width="488" height="40" rx="4" fill="#64b5f6"/><text x="28" y="108" class="svgm" font-size="14">&lt;p&gt; block – starts on its own line</text>
  <rect x="16" y="132" width="488" height="58" rx="4" fill="#fff" stroke="#2b2118"/>
  <text x="26" y="166" class="svgm" font-size="13">text</text>
  <rect x="64" y="148" width="104" height="26" rx="3" fill="#81c784"/><text x="74" y="166" class="svgm" font-size="13">&lt;span&gt;</text>
  <text x="176" y="166" class="svgm" font-size="13">more text</text>
  <rect x="262" y="148" width="76" height="26" rx="3" fill="#ffd54f"/><text x="272" y="166" class="svgm" font-size="13">&lt;a&gt;</text>
  <rect x="346" y="148" width="88" height="26" rx="3" fill="#ce93d8"/><text x="356" y="166" class="svgm" font-size="13">&lt;img&gt;</text>
  <text x="442" y="166" class="svgt" font-size="14">← inline</text></svg>`,
 layout:()=>`<svg viewBox="0 0 520 270" role="img" aria-label="Semantic layout: header, nav, main with section and article, aside, footer">
  <rect x="10" y="8" width="500" height="42" rx="4" fill="#90a4ae"/><text x="260" y="35" text-anchor="middle" class="svgm" font-size="15">&lt;header&gt;</text>
  <rect x="10" y="56" width="500" height="30" rx="4" fill="#b0bec5"/><text x="260" y="76" text-anchor="middle" class="svgm" font-size="14">&lt;nav&gt; links</text>
  <rect x="10" y="92" width="350" height="124" rx="4" fill="#fff" stroke="#2b2118"/><text x="20" y="110" class="svgm" font-size="13">&lt;main&gt;</text>
  <rect x="22" y="118" width="326" height="40" rx="3" fill="#ffcc80"/><text x="185" y="143" text-anchor="middle" class="svgm" font-size="13">&lt;section&gt;</text>
  <rect x="22" y="164" width="326" height="42" rx="3" fill="#f48fb1"/><text x="185" y="190" text-anchor="middle" class="svgm" font-size="13">&lt;article&gt;</text>
  <rect x="368" y="92" width="142" height="124" rx="4" fill="#a5d6a7"/><text x="439" y="158" text-anchor="middle" class="svgm" font-size="14">&lt;aside&gt;</text>
  <rect x="10" y="222" width="500" height="40" rx="4" fill="#78909c"/><text x="260" y="248" text-anchor="middle" class="svgm" font-size="15" fill="#fff">&lt;footer&gt;</text></svg>`,
 table:()=>{let s=`<svg viewBox="0 0 520 220" role="img" aria-label="Table parts: caption, tr rows, th header cells, td data cells, colspan and rowspan">
  <text x="170" y="22" text-anchor="middle" class="svgm" font-size="13">&lt;caption&gt; Exam Marks</text>`;
  const X=[20,120,220],Y=[34,74,114,154];
  s+=`<rect x="20" y="34" width="100" height="40" fill="#5c6bc0"/><text x="70" y="59" text-anchor="middle" class="svgm" font-size="13" fill="#fff">th</text>`;
  s+=`<rect x="120" y="34" width="200" height="40" fill="#5c6bc0"/><text x="220" y="59" text-anchor="middle" class="svgm" font-size="13" fill="#fff">th colspan="2"</text>`;
  [[0,1],[1,1],[2,1],[1,2],[2,2],[1,3],[2,3]].forEach(([c,r])=>s+=`<rect x="${X[c]}" y="${Y[r]}" width="100" height="40" fill="#fff" stroke="#2b2118"/><text x="${X[c]+50}" y="${Y[r]+25}" text-anchor="middle" class="svgm" font-size="13">td</text>`);
  s+=`<rect x="20" y="34" width="300" height="160" fill="none" stroke="#2b2118" stroke-width="2"/>`;
  s+=`<rect x="20" y="114" width="100" height="80" fill="#ffe082" stroke="#2b2118"/><text x="70" y="158" text-anchor="middle" class="svgm" font-size="11">td rowspan=2</text>`;
  ['&lt;tr&gt; row 1 (thead)','&lt;tr&gt; row 2','&lt;tr&gt; row 3','&lt;tr&gt; row 4'].forEach((t,i)=>s+=`<text x="334" y="${Y[i]+25}" class="svgm" font-size="13">← ${t}</text>`);
  return s+`<text x="20" y="214" class="svgt" font-size="15">rows hold cells; cells merge with colspan / rowspan</text></svg>`},
 form:()=>`<svg viewBox="0 0 560 200" role="img" aria-label="Form data travels from the browser to the server with GET in the URL or POST in the body, and the server sends a response">
  <rect x="10" y="20" width="190" height="160" rx="8" fill="#fff" stroke="#2b2118"/><rect x="10" y="20" width="190" height="24" rx="8" fill="#cfd8dc"/>
  <text x="22" y="37" class="svgm" font-size="11">browser</text>
  <text x="24" y="68" class="svgm" font-size="12">&lt;label&gt; Name</text><rect x="24" y="76" width="160" height="26" rx="3" fill="#fff" stroke="#888"/><text x="32" y="94" class="svgm" font-size="12">John</text>
  <rect x="24" y="116" width="80" height="28" rx="4" fill="#43a047"/><text x="64" y="135" text-anchor="middle" class="svgm" font-size="12" fill="#fff">Submit</text>
  <path d="M206 70 H350" stroke="#c2163f" stroke-width="3" marker-end="url(#ar)"/>
  <text x="212" y="58" class="svgm" font-size="11">GET /action?name=John</text>
  <text x="212" y="88" class="svgm" font-size="11">POST body: name=John</text>
  <path d="M350 140 H206" stroke="#1e88e5" stroke-width="3" marker-end="url(#ar2)"/>
  <text x="222" y="130" class="svgm" font-size="11">response (new page)</text>
  <rect x="360" y="30" width="190" height="140" rx="8" fill="#455a64"/><text x="455" y="96" text-anchor="middle" class="svgm" font-size="14" fill="#fff">server</text><text x="455" y="116" text-anchor="middle" class="svgm" font-size="11" fill="#cfd8dc">action="/action"</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#c2163f"/></marker><marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#1e88e5"/></marker></defs></svg>`
};
/* ---------- state ---------- */
let done={};try{done=JSON.parse(localStorage.getItem('htmlnotes-done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('htmlnotes-done',JSON.stringify(done))}catch(e){}};
const secOf=id=>SECTIONS.find(s=>s.id===id);
const colours=['y','p','b','o'];
NOTES.forEach((n,i)=>{n.id=slug(n.t);n.col=colours[i%4];n.text=(n.t+' '+n.tag+' '+n.why+' '+n.simple.join(' ')+' '+n.adv.join(' ')+' '+n.code+' '+n.q.join(' ')).toLowerCase()});
$('#stats').innerHTML=`<span>${NOTES.length} topic notes</span><span>${SECTIONS.length} sections</span><span>${NOTES.filter(n=>n.prev).length} live previews</span><span>${NOTES.length} exam questions</span>`;
$('#hero').innerHTML=tree();
$('#secs').innerHTML=SECTIONS.map(s=>`<a href="#${s.id}">${esc(s.name)}</a>`).join('');
const card=n=>`<article class="note ${n.col}${done[n.id]?' ok':''}" id="n-${n.id}" data-id="${n.id}">
 <span class="pin" aria-hidden="true"></span>
 <div class="nh"><div><h3>${esc(n.t)}</h3><span class="tag">${esc(n.tag)}</span></div>
 <label class="done"><input type="checkbox" data-done="${n.id}"${done[n.id]?' checked':''}> Mastered</label></div>
 <p class="why"><b>Why we use it:</b> ${md(n.why)}</p>
 ${n.fig&&n.fig!=='tree'?`<div class="fig scroll">${figs[n.fig]()}</div>`:''}
 <div class="cols">
  <div class="lv simple"><h4>Simple</h4><ul>${n.simple.map(x=>`<li>${md(x)}</li>`).join('')}</ul></div>
  <div class="lv adv"><h4>Advanced</h4><ul>${n.adv.map(x=>`<li>${md(x)}</li>`).join('')}</ul></div>
 </div>
 <div class="ex"><div class="exh"><span>Example code</span><button type="button" data-copy="${n.id}">Copy</button></div>
  <pre><code>${hl(n.code)}</code></pre>
  ${n.prev?`<div class="out"><span class="lbl">Live output</span><iframe title="Output of ${esc(n.t)} example" data-frame="${n.id}" loading="lazy"></iframe></div>`
   :`<p class="noprev">Try it on your computer: this example needs real files, a server or a permission prompt, so it is shown as code only.</p>`}
 </div>
 <details class="q"><summary><span>Exam Q:</span> ${esc(n.q[0])}</summary><p>${esc(n.q[1])}</p></details>
</article>`;
$('#board').innerHTML=SECTIONS.map(s=>{const ns=NOTES.filter(n=>n.s===s.id);return `<section data-sec="${s.id}" id="${s.id}"><h2 class="sec-h">${esc(s.name)}</h2><div class="grid">${ns.map(card).join('')}</div></section>`}).join('');
/* ---------- previews ---------- */
const guard=`<script>document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){const h=a.getAttribute('href');if(h==='#'||!h.startsWith('#'))e.preventDefault()}},true);document.addEventListener('submit',e=>{if(!e.defaultPrevented){e.preventDefault();let m=e.target.querySelector('.demo-msg');if(!m){m=document.createElement('p');m.className='demo-msg';m.style.color='green';e.target.appendChild(m)}m.textContent='Form submitted (demo only, no server).'}});<\/script>`;
const fit=f=>{try{const d=f.contentDocument;if(!d||!d.documentElement)return;f.style.height=Math.min(Math.max(d.documentElement.scrollHeight,60),560)+'px'}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const f=en.target;io.unobserve(f);const n=NOTES.find(x=>x.id===f.dataset.frame);
 f.addEventListener('load',()=>{fit(f);try{const ro=new ResizeObserver(()=>fit(f));ro.observe(f.contentDocument.body);f.contentDocument.addEventListener('click',()=>setTimeout(()=>fit(f),60))}catch(e){}});
 f.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,Helvetica,sans-serif;margin:10px;color:#222;background:#fff}</style>'+guard+'</head><body>'+n.code+'</body></html>';
}),{rootMargin:'300px'});
document.querySelectorAll('iframe[data-frame]').forEach(f=>io.observe(f));
/* ---------- controls ---------- */
const prog=()=>{const c=NOTES.filter(n=>done[n.id]).length;$('#pt').textContent=c+' / '+NOTES.length+' mastered';$('#pm').style.width=(c/NOTES.length*100)+'%'};
const filter=()=>{const q=$('#q').value.trim().toLowerCase(),hide=$('#hideok').checked;let any=0;
 document.querySelectorAll('section[data-sec]').forEach(sec=>{let vis=0;sec.querySelectorAll('.note').forEach(el=>{const n=NOTES.find(x=>x.id===el.dataset.id);const show=(!q||n.text.includes(q))&&!(hide&&done[n.id]);el.hidden=!show;if(show)vis++});sec.hidden=!vis;any+=vis});
 $('#empty').style.display=any?'none':'block'};
$('#q').addEventListener('input',filter);$('#hideok').addEventListener('change',filter);
const lv={'lv-all':'','lv-s':'only-simple','lv-a':'only-adv'};
Object.keys(lv).forEach(id=>$('#'+id).addEventListener('click',()=>{document.body.classList.remove('only-simple','only-adv');if(lv[id])document.body.classList.add(lv[id]);Object.keys(lv).forEach(k=>$('#'+k).setAttribute('aria-pressed',k===id))}));
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.done;if(!id)return;if(e.target.checked)done[id]=1;else delete done[id];save();e.target.closest('.note').classList.toggle('ok',e.target.checked);prog();filter()});
document.addEventListener('click',e=>{const id=e.target.dataset&&e.target.dataset.copy;if(!id)return;const b=e.target,n=NOTES.find(x=>x.id===id);
 const ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400)};
 try{navigator.clipboard.writeText(n.code).then(ok,()=>{b.textContent='Select code to copy'})}catch(err){b.textContent='Select code to copy'}});
prog();
}
