// Baut content/<lang>.js aus words.py (+ <lang>.tsv) und prüft alle Python-Beispiele in der Zielsprache.
// Aufruf: node content/src/build.js [en es fr pt it tr]
const vm=require('vm'),fs=require('fs'),cp=require('child_process'),path=require('path');
const ROOT=path.join(__dirname,'../../');const LANGS=['en','es','fr','pt','it','tr'];
const words=JSON.parse(cp.execSync(`python3 -I -c "import json,runpy;d=runpy.run_path('${__dirname}/words.py');print(json.dumps({'W':d['W'],'C':d['C'],'X':d.get('X',{}),'F':d.get('FINAL',{})}))"`,{encoding:'utf8'}));
const src=f=>fs.readFileSync(ROOT+f,'utf8');
function ctx(packs){
 const win={};const c={window:win,JSON,Math,Object,Array,RegExp,String,Set,Promise};
 vm.runInNewContext(src('courses.js')+src('python.js')+src('py2.js')+src('launchpad.js')+src('digital.js')+src('css.js')+src('checks.js')+src('html.js')+src('js2.js')+src('sql2.js')+src('git.js')+src('algo.js')+src('secfund.js')+src('game.js').replace(/^[\s\S]*?const DUEL=/m,'window.GAME={DUEL:').replace(/;\s*\nconst BOTS[\s\S]*$/,'};'),c);
 win.CT=packs;vm.runInNewContext(src('content/l10n.js'),c);return win;
}
const run=items=>JSON.parse(cp.spawnSync('python3',['-I',__dirname+'/batchrun.py'],{input:JSON.stringify(items),encoding:'utf8',maxBuffer:1<<28}).stdout);
const norm=s=>String(s??'').replace(/\r/g,'').split('\n').map(l=>l.trimEnd()).join('\n').trim();
const normT=s=>norm(s).replace(/\s+/g,' ').replace(/^["']|["']$/g,'').replace(/"/g,"'");
const tsv=f=>{const T={};if(fs.existsSync(f))for(const ln of fs.readFileSync(f,'utf8').split('\n')){const i=ln.indexOf('\t');if(i>0)T[ln.slice(0,i)]=ln.slice(i+1).replace(/\\n/g,'\n')}return T};
function pack(lang){
 const li=LANGS.indexOf(lang),W={},C={},X={};
 for(const[k,v]of Object.entries(words.W))if(v[li]!=null&&v[li]!==k)W[k]=v[li];
 for(const[k,v]of Object.entries(words.C))if(v[li]!=null&&v[li]!==k)C[k]=v[li];
 for(const[k,v]of Object.entries(words.X))if(v[li]!=null)X[k]=v[li];
 const T=lang==='en'?{}:tsv(__dirname+'/'+lang+'.tsv'),fin=(words.F||{})[lang]||[];
 /* F: Texte, in denen W nicht angewendet wird (echtes Wort der Zielsprache, z. B. fr "monde", it "liste") */
 const F=Object.keys(T).filter(h=>fin.some(f=>T[h].includes(f)));
 if(fin.length){const used=fin.filter(f=>!F.some(h=>T[h].includes(f)));if(used.length)console.log('  FINAL ohne Treffer:',used)}
 return{W,C,X,T,F};
}
const PYC=['py','algo','secfund'];
function check(lang,P,autofix){
 const de=ctx({}),lo=ctx({[lang]:P});lo.ContentL10n.apply(lang);
 const jobs=[],meta=[];const add=(m,code,inputs)=>{meta.push(m);jobs.push({code,inputs:inputs||[]})};
 for(const cid of PYC){const D=de.COURSES.find(c=>c.id===cid),L=lo.COURSES.find(c=>c.id===cid);if(!D)continue;const pre=cid==='py'?'':cid+':';
 D.L.forEach((dl,li)=>{const ll=L.L[li];
  (dl.X||[]).forEach((x,xi)=>{if(x.code&&x.out!=null&&!x.lang){add({t:'card',id:`${pre}L${li}X${xi}`,path:`${cid}/${li}/X/${xi}/out`,deOut:x.out,out:ll.X[xi].out},ll.X[xi].code);add({t:'de',id:`${pre}L${li}X${xi}`},x.code)}});
  dl.Q.forEach((q,qi)=>{const lq=ll.Q[qi],id=`${pre}L${li}Q${qi}`;
   if(q.k==='w'){add({t:'w',id,path:`${cid}/${li}/Q/${qi}/out`,deOut:q.out,out:lq.out,need:lq.need,sol:lq.sol},lq.sol+(lq.test?'\n\n'+lq.test:''),lq.inputs);add({t:'de',id},q.sol+(q.test?'\n\n'+q.test:''),q.inputs)}
   else if(q.k==='t'){add({t:'t',id,path:`${cid}/${li}/Q/${qi}/a`,deA:q.a,a:lq.a},lq.code,lq.inputs)}
   else if(q.k==='c'&&q.code&&/print/.test(q.code)){add({t:'cde',id},q.code);add({t:'c',id,deO:q.o[q.a],o:lq.o[q.a]},lq.code)}
   else if(q.k==='o'&&lq.t){const pool=[...lq.t];const okO=lq.a.split(' ').every(w=>{const i=pool.indexOf(w);if(i<0)return false;pool.splice(i,1);return true});if(!okO)meta.push({t:'obad',id,a:lq.a,tok:lq.t})}
  })});}
 const res=run(jobs);const probs=[],fix={};let deRes={};
 meta.forEach((m,i)=>{if(m.t==='de')deRes[m.id]=res[jobs.indexOf?i:i]});
 let j=0;const R=meta.map(m=>m.t==='obad'?null:res[j++]);
 // de-Ergebnisse zuordnen
 const DEO={};meta.forEach((m,i)=>{if(m.t==='de'||m.t==='cde')DEO[m.id]=R[i]});
 meta.forEach((m,i)=>{const r=R[i];
  if(m.t==='obad')probs.push(`${m.id} ordnen passt nicht: ${m.a} | ${m.tok}`);
  if(m.t==='card'||m.t==='w'){
   if(r.err){probs.push(`${m.id} Fehler: ${r.err}`);return}
   if(norm(r.out)!==norm(m.out)){const d=DEO[m.id];if(autofix&&d&&!d.err&&norm(d.out)===norm(m.deOut)){fix[m.path]=norm(r.out)}else probs.push(`${m.id} Ausgabe: ${JSON.stringify(r.out)} statt ${JSON.stringify(m.out)}`)}
   if(m.t==='w')for(const n of(m.need||[]))for(const tok of n.split(/[|+]/)){const mm=tok.match(/^(var|use|func|class|call2?):(.+)$/);if(mm&&!new RegExp('\\b'+mm[2]+'\\b','u').test(m.sol)&&!n.includes('|'))probs.push(`${m.id} need ${tok} fehlt in Lösung`)}
  }
  if(m.t==='t'){const acc=[].concat(m.a).map(normT);if(r.err||!acc.includes(normT(r.out))){if(autofix&&!r.err&&typeof m.deA==='string'){fix[m.path]=norm(r.out)}else probs.push(`${m.id} Tipp-Antwort: ${JSON.stringify(r.out)} statt ${JSON.stringify(m.a)}`)}}
  if(m.t==='c'){const d=DEO[m.id];const dok=typeof m.deO==='string'&&d&&!d.err&&normT(d.out)===normT(typeof m.deO==='string'?m.deO:'');if(dok&&(r.err||normT(r.out)!==normT(m.o)))probs.push(`${m.id} Auswahl: Code gibt ${JSON.stringify(r.out)} aus, richtige Option ist ${JSON.stringify(m.o)}`)}
 });
 return{probs,fix,lo};
}
function emit(lang,P){
 const out=`/* Orbitcode – Lerninhalte (${lang}). Erzeugt von content/src/build.js – nicht von Hand bearbeiten. */\n(window.CT=window.CT||{})[${JSON.stringify(lang)}]=${JSON.stringify({W:P.W,C:P.C,X:P.X,T:P.T,F:P.F})};\n`;
 fs.writeFileSync(ROOT+'content/'+lang+'.js',out);
}
const only=process.argv.slice(2);
for(const lang of(only.length?only:LANGS)){
 const P=pack(lang);let r=check(lang,P,true);
 if(Object.keys(r.fix).length){Object.assign(P.X,r.fix);r=check(lang,P,false)}
 const de=ctx({});const texts=new Set();
 const walkT=(o,k,p)=>{if(Array.isArray(o)){if(k==='o'){o.forEach(x=>Array.isArray(x)&&texts.add(x[1]));return}if(k==='m'){o.forEach(p=>p.forEach(x=>Array.isArray(x)&&texts.add(x[1])));return}if(k==='steps'){o.forEach(x=>texts.add(x[1]));return}if(k==='code'&&o.length===2&&typeof o[0]==='string'){texts.add(o[1]);return}if(['name','sub','t','d','h','p','q','e','hint'].includes(k)&&!(k==='t'&&p&&p.k)){if(o.length===2&&typeof o[0]==='string')texts.add(o[1]);return}o.forEach(x=>walkT(x,k,p));return}if(o&&typeof o==='object')for(const kk in o)walkT(o[kk],kk,o)};
 walkT(de.COURSES);walkT(de.GAME.DUEL);
 const miss=lang==='en'?0:[...texts].filter(s=>P.T[de.ContentL10n.fnv(s)]==null).length;
 emit(lang,P);
 console.log(`== ${lang}: Autofix ${Object.keys(r.fix).length}, Probleme ${r.probs.length}, Texte ohne Übersetzung ${miss}/${texts.size}`);
 r.probs.forEach(p=>console.log('  '+p));
 if(process.env.SHOWFIX)console.log(P.X);
}
