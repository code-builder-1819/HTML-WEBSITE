import json,os,re
# rebuild lessons.json from lessons/*.md
os.chdir(os.path.dirname(os.path.abspath(__file__)))
_L={}
for _f in sorted(os.listdir('lessons')):
    for _p in re.split(r'^@@ ',open('lessons/'+_f).read(),flags=re.M)[1:]:
        _k,_,_b=_p.partition('\n');_L[_k.strip()]=_b.strip()
json.dump(_L,open('lessons.json','w'),ensure_ascii=False);os.chdir(os.path.dirname(os.path.abspath(__file__)))
a=open('app.js').read(); figs=a[a.index('/* ---------- figures'):a.index('/* ---------- state')]
a2=open('app2.js').read()
w=a2[a2.index('const W={'):a2.index('/* ---------- state')]
proj=a2[a2.index('const PROJECT=`'):a2.index('/* ---------- state')].replace(w,'')
w=w.replace("};",",'Computer Code':'html_computercode_elements.asp','HTML Entities':'html_entities.asp','HTTP Methods':'../tags/ref_httpmethods.asp'};",1)
a3=open('app3.js').read().replace('/*FIGS*/',figs+proj+w).replace('window.W&&W[mt]','W[mt]')
d=''.join(open(f).read()+'\n' for f in ['d1.js','d2.js','d3.js','d4.js','d5.js','d6.js'])+'const MDX='+json.dumps(json.load(open('md.json')),ensure_ascii=False)+';\n'+open('d7.js').read()+'const LESSONS='+json.dumps(json.load(open('lessons.json')),ensure_ascii=False)+';\n'
h=open('site4.html').read();s=open('site.html').read()
css=h[h.index('.lvl{'):h.index('</style>')]
h=s.replace('--tint:','--y:#fff27a;--p:#ffc6da;--b:#bfe4ff;--o:#ffd8a3;--board-ink:#1b1b1b;--tint:').replace('</style>',css+'</style>',1)
fix=lambda s:s.replace('<!--','<\\!--').replace('<script','<\\script').replace('</script','<\\/script')
open('site5.html','w').write(h.replace('/*DATA*/',fix(d)).replace('/*APP*/',fix(a3)))
