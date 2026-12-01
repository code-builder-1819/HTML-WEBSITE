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
