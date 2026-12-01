{
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md=t=>esc(t).replace(/\[\[(.+?)\]\]/g,'<code>$1</code>');
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const hl=code=>code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
 .replace(/(&lt;!--[\s\S]*?--&gt;)|("[^"\n]*")|(&lt;\/?)([a-zA-Z][a-zA-Z0-9-]*)/g,(m,c,s,lt,tag)=>c?'<span class="c">'+c+'</span>':s?'<span class="s">'+s+'</span>':lt+'<span class="k">'+tag+'</span>');
/*FIGS*/
/* ---------- data ---------- */
const all=NOTES.concat(EXTRA_NOTES);
const T={};all.forEach(n=>{if(KEEP.includes(n.t)||n.t==='Input Form Attributes')T[n.t]=n});
const ORDER=[];SITE.forEach(g=>g.topics.forEach(t=>{const n=T[t];n.id=slug(t);n.g=g;ORDER.push(n)}));
const PROJECT=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Registration Portal</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; background: #f2f4f8; color: #1d2433; }
    header { background: #0f1e3d; color: #fff; padding: 16px 24px; }
    header h1 { margin: 0; font-size: 24px; }
    nav ul { list-style: none; margin: 10px 0 0; padding: 0; display: flex; gap: 16px; flex-wrap: wrap; }
    nav a { color: #ffb547; text-decoration: none; }
    main { max-width: 900px; margin: 20px auto; padding: 0 16px; }
    section { background: #fff; border-radius: 10px; padding: 18px 22px; margin-bottom: 18px; }
    .highlight { background: #fff1ec; border-left: 5px solid #ff5a5f; padding: 10px; }
    fieldset { border: 1px solid #ccd; border-radius: 8px; margin-bottom: 14px; }
    legend { font-weight: bold; color: #ff5a5f; }
    label { display: inline-block; min-width: 140px; margin: 6px 0; }
    input, select, textarea { padding: 6px; margin: 4px 0; }
    #submitBtn { background: #ff5a5f; color: #fff; border: 0; padding: 10px 22px; border-radius: 6px; cursor: pointer; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ccd; padding: 8px; text-align: left; }
    th { background: #0f1e3d; color: #fff; }
    tr:nth-child(even) { background: #f6f7fb; }
    aside { font-size: 14px; color: #555; }
    footer { text-align: center; padding: 16px; background: #0f1e3d; color: #c9d3ea; }
  </style>
</head>
<body>
  <!-- HEADER + NAV (semantic, lists, links) -->
  <header>
    <h1>&#127891; Sri Sai Degree College</h1>
    <nav>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#register">Register</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- ABOUT: headings, paragraphs, formatting, quotation, abbr -->
    <section id="about">
      <h2>About the College</h2>
      <p>We offer <strong>quality education</strong> in <em>science</em> and <mark>computer applications</mark>.</p>
      <p class="highlight">Admissions are <b>open</b> for the year 2026&ndash;27.</p>
      <blockquote cite="https://example.com">Education is the most powerful weapon to change the world.</blockquote>
      <p>Affiliated to <abbr title="Osmania University">OU</abbr>. Formula of the year: E = mc<sup>2</sup>, H<sub>2</sub>O.</p>
    </section>

    <!-- COURSES: table with caption, thead, colspan, rowspan -->
    <section id="courses">
      <h2>Courses &amp; Fees</h2>
      <table>
        <caption>Course details 2026</caption>
        <thead>
          <tr><th>Course</th><th>Duration</th><th colspan="2">Fee (per year | hostel)</th></tr>
        </thead>
        <tbody>
          <tr><td>B.Sc Computers</td><td>3 years</td><td>&#8377;30,000</td><td rowspan="2">&#8377;45,000</td></tr>
          <tr><td>BCA</td><td>3 years</td><td>&#8377;35,000</td></tr>
          <tr><td>MCA</td><td>2 years</td><td>&#8377;60,000</td><td>&#8377;50,000</td></tr>
        </tbody>
      </table>
      <h3>Why choose us?</h3>
      <ol>
        <li>Experienced faculty</li>
        <li>Modern labs
          <ul><li>Computer lab</li><li>Physics lab</li></ul>
        </li>
        <li>Placement support</li>
      </ol>
    </section>

    <!-- REGISTRATION FORM: every input type and validation attribute -->
    <section id="register">
      <h2>Student Registration</h2>
      <form id="regForm" action="/register" method="post">
        <fieldset>
          <legend>Personal details</legend>
          <label for="fullname">Full name *</label>
          <input type="text" id="fullname" name="fullname" minlength="3" maxlength="40" placeholder="e.g. Ravi Kumar" required autofocus><br>

          <label for="email">Email *</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required><br>

          <label for="phone">Mobile *</label>
          <input type="tel" id="phone" name="phone" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" required><br>

          <label for="pwd">Password *</label>
          <input type="password" id="pwd" name="pwd" minlength="8" required><br>

          <label for="dob">Date of birth</label>
          <input type="date" id="dob" name="dob" min="1995-01-01" max="2010-12-31"><br>

          <label for="age">Age</label>
          <input type="number" id="age" name="age" min="16" max="35" step="1"><br>

          <span style="display:inline-block;min-width:140px">Gender</span>
          <input type="radio" id="male" name="gender" value="male"> <label for="male" style="min-width:0">Male</label>
          <input type="radio" id="female" name="gender" value="female"> <label for="female" style="min-width:0">Female</label>
        </fieldset>

        <fieldset>
          <legend>Course details</legend>
          <label for="course">Course *</label>
          <select id="course" name="course" required>
            <option value="">-- choose --</option>
            <optgroup label="Undergraduate">
              <option value="bsc">B.Sc Computers</option>
              <option value="bca">BCA</option>
            </optgroup>
            <optgroup label="Postgraduate">
              <option value="mca">MCA</option>
            </optgroup>
          </select><br>

          <label for="city">City</label>
          <input list="cities" id="city" name="city">
          <datalist id="cities"><option value="Hyderabad"><option value="Warangal"><option value="Vijayawada"></datalist><br>

          <span style="display:inline-block;min-width:140px">Interests</span>
          <input type="checkbox" id="i1" name="interest" value="coding"> <label for="i1" style="min-width:0">Coding</label>
          <input type="checkbox" id="i2" name="interest" value="sports"> <label for="i2" style="min-width:0">Sports</label><br>

          <label for="marks">12th marks %</label>
          <input type="range" id="marks" name="marks" min="35" max="100" value="75" oninput="mv.value=this.value">
          <output id="mv">75</output><br>

          <label for="fav">Favourite colour</label>
          <input type="color" id="fav" name="fav" value="#ff5a5f"><br>

          <label for="photo">Photo</label>
          <input type="file" id="photo" name="photo" accept="image/*"><br>

          <label for="about">About you</label><br>
          <textarea id="about" name="about" rows="3" cols="45" maxlength="200" placeholder="Max 200 characters"></textarea><br>

          <label for="appno">Application no.</label>
          <input type="text" id="appno" name="appno" value="APP-2026-0042" readonly>
          <input type="hidden" name="source" value="website">
        </fieldset>

        <input type="checkbox" id="terms" name="terms" required>
        <label for="terms" style="min-width:0">I agree to the rules *</label><br><br>
        <button type="submit" id="submitBtn">Register</button>
        <button type="reset">Clear</button>
        <button type="submit" formnovalidate>Save draft</button>
      </form>
      <p id="result"></p>
    </section>

    <!-- IFRAME + ASIDE -->
    <section>
      <h2>Campus map</h2>
      <iframe title="Campus note" style="width:100%;height:80px;border:1px solid #ccd" srcdoc="<p style='font-family:Arial'>Main block &rarr; Library &rarr; Labs</p>"></iframe>
      <aside>Office hours: 9:00 AM &ndash; 5:00 PM, Monday to Saturday.</aside>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Sri Sai Degree College &middot; <a href="mailto:info@college.edu" style="color:#ffb547">info@college.edu</a></p>
  </footer>

  <script>
    document.getElementById("regForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("fullname").value || "Student";
      document.getElementById("result").innerHTML = "&#9989; Thank you, <b>" + name + "</b>! Registration received.";
    });
  <\/script>
</body>
</html>`;
const W={'Introduction':'html_intro.asp','HTML Editors':'html_editors.asp','HTML Basic':'html_basic.asp','HTML Elements':'html_elements.asp','HTML Attributes':'html_attributes.asp','HTML Headings':'html_headings.asp','HTML Paragraphs':'html_paragraphs.asp','HTML Styles':'html_styles.asp','HTML Formatting':'html_formatting.asp','HTML Quotations':'html_quotation_elements.asp','HTML Comments':'html_comments.asp','HTML Colors':'html_colors.asp','HTML CSS':'html_css.asp','HTML Links':'html_links.asp','HTML Images':'html_images.asp','HTML Favicon':'html_favicon.asp','HTML Page Title':'html_page_title.asp','HTML Tables':'html_tables.asp','HTML Lists':'html_lists.asp','Block & Inline':'html_blocks.asp','HTML Div':'html_div.asp','HTML Classes':'html_classes.asp','HTML Id':'html_id.asp','HTML Buttons':'html_buttons.asp','HTML Iframes':'html_iframe.asp','HTML Semantics':'html5_semantic_elements.asp','HTML Forms':'html_forms.asp','Form Attributes':'html_forms_attributes.asp','Form Elements':'html_form_elements.asp','Input Types':'html_form_input_types.asp','Input Attributes':'html_form_attributes.asp','Input Form Attributes':'html_form_attributes_form.asp'};
/* ---------- state ---------- */
let done={};try{done=JSON.parse(localStorage.getItem('htmlhub-done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('htmlhub-done',JSON.stringify(done))}catch(e){}};
let lastCode='';
/* ---------- sidebar ---------- */
function side(cur){
 $('#side').innerHTML=`<a class="brand" href="#home"><b>&lt;/&gt;</b>HTML Study Hub</a><small>Notes · Examples · Compiler</small>
 <input type="search" id="fs" placeholder="Find a topic…" aria-label="Find a topic">
 <a class="lk big${cur==='home'?' on':''}" href="#home">Home</a>
 <a class="lk big${cur==='compiler'?' on':''}" href="#compiler">HTML Compiler</a>
 ${SITE.map(g=>`<div class="grp">${esc(g.name.toUpperCase())}</div>`+g.topics.map(t=>{const n=T[t];return `<a class="lk${cur===n.id?' on':''}${done[n.id]?' ok':''}" href="#${n.id}" data-t="${esc(t.toLowerCase())}">${esc(t.startsWith('HTML')||t.startsWith('Input')||t.startsWith('Form')?t:'HTML '+t)}<span class="dot" aria-hidden="true"></span></a>`}).join('')).join('')}
 <div class="grp">FINAL</div><a class="lk big${cur==='project'?' on':''}" href="#project">Final Project</a>`;
 $('#fs').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.side a[data-t]').forEach(a=>a.hidden=q&&!a.dataset.t.includes(q))});
}
/* ---------- example block ---------- */
let exN=0;const codes={};
function ex(title,desc,code,prev){const id='e'+(exN++);codes[id]=code;
 return `<div class="ex">${title?`<div class="exh"><h3>${esc(title)}</h3>${desc?`<p>${esc(desc)}</p>`:''}</div>`:''}
 <div class="codebar"><span>Example</span><div><button class="btn" data-copy="${id}">Copy</button><button class="btn try" data-try="${id}">Try it yourself ›</button></div></div>
 <pre><code>${hl(code)}</code></pre>
 ${prev!==false?`<div class="out"><span>Output</span><iframe title="Output" data-run="${id}"></iframe></div>`:`<p class="noprev">This one needs real files or a server — press Try it to experiment in the compiler.</p>`}</div>`}
const guard=`<script>document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){const h=a.getAttribute('href');if(h==='#'||!h.startsWith('#'))e.preventDefault()}},true);document.addEventListener('submit',e=>{if(!e.defaultPrevented){e.preventDefault();let m=e.target.querySelector('.demo-msg');if(!m){m=document.createElement('p');m.className='demo-msg';m.style.color='green';e.target.appendChild(m)}m.textContent='Form is valid and was submitted (demo, no server).'}});<\/script>`;
const doc=c=>'<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,Helvetica,sans-serif;margin:12px;color:#222;background:#fff}</style>'+guard+'</head><body>'+c+'</body></html>';
const fit=(f,max)=>{try{const d=f.contentDocument;if(d&&d.documentElement)f.style.height=Math.min(Math.max(d.documentElement.scrollHeight,50),max||600)+'px'}catch(e){}};
function runFrames(){document.querySelectorAll('iframe[data-run]').forEach(f=>{f.addEventListener('load',()=>{fit(f);try{new ResizeObserver(()=>fit(f)).observe(f.contentDocument.body);f.contentDocument.addEventListener('click',()=>setTimeout(()=>fit(f),80))}catch(e){}});f.srcdoc=doc(codes[f.dataset.run])})}
/* ---------- pages ---------- */
function home(){
 const c=ORDER.filter(n=>done[n.id]).length;
 return `<div class="hero"><h1>Learn HTML, <mark>one topic at a time</mark></h1>
 <p>${ORDER.length} topics from Introduction to Input Form Attributes. Each page explains why we use it, simple and advanced points, working code you can edit, and an exam question. Finish with a complete project.</p>
 <div class="cta"><a href="#${ORDER[0].id}">Start learning</a><a class="alt" href="#compiler">Open the compiler</a><a class="alt" href="#project">Final project</a></div>
 <div class="tree">${figs.tree()}</div></div>
 <div class="box" style="margin-top:18px"><b>Your progress:</b> ${c} of ${ORDER.length} topics marked as learned<div class="pbar"><i style="width:${c/ORDER.length*100}%"></i></div></div>
 <div class="cards">${SITE.map(g=>`<div class="card"><h3>${esc(g.name)}</h3>${g.topics.map(t=>`<a href="#${T[t].id}">${done[T[t].id]?'✓ ':''}${esc(t)}</a>`).join('')}</div>`).join('')}
 <div class="card"><h3>Practice</h3><a href="#compiler">HTML Compiler</a><a href="#project">Final Project: Student Registration Portal</a></div></div>`}
function topic(n){
 const D=DEEP[n.t];const i=ORDER.indexOf(n),p=ORDER[i-1],x=ORDER[i+1],more=MORE[n.t]||[];
 return `<div class="pg"><div class="crumb">${esc(n.g.name)} › Topic ${i+1} of ${ORDER.length}</div><h1>${esc(n.t)}</h1><span class="tagline">${esc(n.tag)}</span>
 <div class="why"><b>Why we use it:</b> ${md(n.why)}</div>
 ${n.fig?`<div class="fig">${figs[n.fig]()}</div>`:''}
 ${D?`<h2 class="sub">Explanation</h2><div class="prose">${D.ex.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}
 <h2 class="sub">Notes</h2>
 <div class="cols"><div class="box simple"><h3>Simple <i>basics</i></h3><ul>${n.simple.map(s=>`<li>${md(s)}</li>`).join('')}</ul></div>
 <div class="box adv"><h3>Advanced <i>go deeper</i></h3><ul>${n.adv.map(s=>`<li>${md(s)}</li>`).join('')}</ul></div></div>
 ${D?`<h2 class="sub">Reference table</h2><div class="tbl"><table class="ref"><thead><tr><th>${esc(D.refH[0])}</th><th>${esc(D.refH[1])}</th></tr></thead><tbody>${D.ref.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`:''}
 <h2 class="sub">Main example</h2>${ex('','',n.code,n.prev)}
 ${more.length?`<h2 class="sub">More examples (${more.length})</h2>`+more.map(m=>ex(m.h,m.d,m.code,true)).join(''):''}
 ${D?`<h2 class="sub">Before the exam</h2><div class="cols"><div class="box mis"><h3>Common mistakes</h3><ul>${D.mis.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="box key"><h3>Points to remember</h3><ul>${D.key.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`:''}
 <details class="q"><summary><b>Exam question:</b> ${esc(n.q[0])}</summary><p>${esc(n.q[1])}</p></details>
 <p class="refs">Reference: <a href="https://www.w3schools.com/html/${W[n.t]||''}">W3Schools – ${esc(n.t)}</a> · <a href="https://developer.mozilla.org/en-US/docs/Web/HTML">MDN HTML reference</a></p>
 <label class="done"><input type="checkbox" id="dn"${done[n.id]?' checked':''}> I have learned this topic</label>
 <div class="pn">${p?`<a href="#${p.id}"><small>‹ Previous</small>${esc(p.t)}</a>`:'<span></span>'}${x?`<a href="#${x.id}" style="text-align:right"><small>Next ›</small>${esc(x.t)}</a>`:`<a href="#project" style="text-align:right"><small>Next ›</small>Final Project</a>`}</div></div>`}
function compiler(){
 return `<div class="pg"><h1>HTML Compiler</h1><p style="color:var(--mute);margin:8px 0 0">Write HTML, CSS and JavaScript on the left; the result appears on the right. Press <code>Ctrl</code> + <code>Enter</code> to run.</p>
 <div class="tools"><button class="btn try" id="run">▶ Run</button><label><input type="checkbox" id="auto" checked> Auto-run</label>
 <select id="pick" aria-label="Load an example"><option value="">Load an example…</option>${ORDER.map(n=>`<option value="${n.id}">${esc(n.t)}</option>`).join('')}<option value="__project">Final Project</option></select>
 <button class="btn" id="cc">Copy code</button><button class="btn" id="clr">New blank page</button></div>
 <div class="cmp"><div class="pane"><div class="pane-h"><span>index.html</span><span id="cnt"></span></div><textarea id="ed" spellcheck="false" aria-label="HTML code editor"></textarea></div>
 <div class="pane"><div class="pane-h"><span>Result</span></div><iframe id="res" title="Result"></iframe></div></div></div>`}
function project(){
 codes.proj=PROJECT;
 return `<div class="pg"><div class="crumb">Final</div><h1>Final Project: Student Registration Portal</h1>
 <div class="why"><b>Goal:</b> build one complete, real-looking college website that uses every topic you studied — then change it and make it yours.</div>
 <h2 class="sub">What it uses</h2>
 <ul class="feat"><li>DOCTYPE, head, meta, title</li><li>Internal CSS & classes / ids</li><li>Semantic header, nav, main, section, aside, footer</li><li>Headings, paragraphs, formatting</li><li>Blockquote & abbr</li><li>Entities (&amp;copy; &amp;#8377;)</li><li>Links & bookmarks</li><li>Ordered + nested lists</li><li>Table: caption, thead, colspan, rowspan</li><li>Form with fieldset & legend</li><li>text, email, tel, password, date, number</li><li>radio, checkbox, range, color, file, hidden</li><li>select + optgroup, datalist, textarea, output</li><li>required, minlength, maxlength, min, max, step, pattern</li><li>readonly, autofocus, placeholder</li><li>submit, reset, formnovalidate</li><li>iframe & JavaScript</li><li>Comments</li></ul>
 <h2 class="sub">Live project</h2>
 <div class="ex"><div class="codebar"><span>Running website</span><div><button class="btn" data-copy="proj">Copy code</button><button class="btn try" data-try="proj">Open in compiler ›</button></div></div>
 <div class="out"><iframe title="Project preview" data-run="proj"></iframe></div></div>
 <h2 class="sub">Full source code</h2><div class="ex"><pre><code>${hl(PROJECT)}</code></pre></div>
 <h2 class="sub">Challenges to try</h2>
 <div class="box"><ol><li>Add a <code>&lt;select&gt;</code> for "Year of passing" with years 2022–2026.</li><li>Add a confirm-email field with <code>type="email"</code> and <code>required</code>.</li><li>Add a new table row for "B.Com" and give it its own hostel fee.</li><li>Make the nav links change colour on hover using CSS.</li><li>Add a "Contact" section with a <code>&lt;address&gt;</code> element and a <code>tel:</code> link.</li></ol></div></div>`}
/* ---------- router ---------- */
function setupCompiler(start){
 const ed=$('#ed'),res=$('#res');
 const run=()=>{res.srcdoc=ed.value.includes('<html')||ed.value.includes('<!DOCTYPE')?ed.value.replace(/<head>/i,'<head>'+guard):doc(ed.value);$('#cnt').textContent=ed.value.length+' chars'};
 ed.value=start;run();let t;
 ed.addEventListener('input',()=>{lastCode=ed.value;if($('#auto').checked){clearTimeout(t);t=setTimeout(run,400)}});
 ed.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const s=ed.selectionStart;ed.setRangeText('  ',s,ed.selectionEnd,'end')}if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run()}});
 $('#run').addEventListener('click',run);
 $('#pick').addEventListener('change',e=>{const v=e.target.value;if(!v)return;ed.value=v==='__project'?PROJECT:ORDER.find(n=>n.id===v).code;lastCode=ed.value;run()});
 $('#clr').addEventListener('click',()=>{ed.value='<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n\n  <h1>Hello!</h1>\n\n</body>\n</html>';lastCode=ed.value;run();ed.focus()});
 $('#cc').addEventListener('click',e=>{try{navigator.clipboard.writeText(ed.value).then(()=>e.target.textContent='Copied',()=>{})}catch(err){}});
}
function route(){
 exN=0;for(const k in codes)delete codes[k];
 let h=location.hash.slice(1)||'home';const n=ORDER.find(x=>x.id===h);
 if(!n&&!['home','compiler','project'].includes(h))h='home';
 side(n?n.id:h);document.body.classList.remove('menu');
 $('#main').innerHTML=n?topic(n):h==='compiler'?compiler():h==='project'?project():home();
 document.title=(n?n.t+' – ':h==='compiler'?'Compiler – ':h==='project'?'Project – ':'')+'HTML Study Hub';
 if(h==='compiler')setupCompiler(lastCode||'<!DOCTYPE html>\n<html>\n<body>\n\n  <h1>Try HTML here</h1>\n  <p>Edit me and watch the result.</p>\n  <input type="text" maxlength="10" placeholder="max 10 chars">\n\n</body>\n</html>');
 runFrames();
 const dn=$('#dn');if(dn)dn.addEventListener('change',()=>{if(dn.checked)done[n.id]=1;else delete done[n.id];save();side(n.id)});
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.try){lastCode=codes[b.dataset.try];if(location.hash==='#compiler')route();else location.hash='compiler'}
 if(b.dataset.copy){const c=codes[b.dataset.copy];try{navigator.clipboard.writeText(c).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400)},()=>{})}catch(err){}}});
$('#mb').addEventListener('click',()=>document.body.classList.toggle('menu'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu')});
window.addEventListener('hashchange',route);
route();
}
