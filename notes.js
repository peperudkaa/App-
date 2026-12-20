/* Orbitcode – Notizen: Code-Notizbuch mit Editor und Terminal */
(function(){
const PY_BASE=(window.ORBIT_CONFIG&&window.ORBIT_CONFIG.pyodideBase)||'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/';
const LIMIT_MS=10000,MAX_NOTES=60,MAX_CODE=60000;
const L={
de:{title:'Notizen',sub:'Dein Code-Notizbuch. Schreib Code, führ ihn aus und behalte alles, was du gelernt hast.',newN:'Neue Notiz',run:'Ausführen',stop:'Stopp',clear:'Leeren',del:'Löschen',delQ:'„{n}“ wirklich löschen?',yes:'Ja, löschen',no:'Abbrechen',
 name:'Name',lang:'Sprache',create:'Erstellen',untitled:'Ohne Titel',terminal:'Terminal',preview:'Vorschau',saved:'Gespeichert',saving:'Speichert …',
 loadingPy:'Python wird gestartet … (beim ersten Mal ein paar Sekunden)',done:'Fertig in {s} s',stopped:'Gestoppt.',timeout:'Abgebrochen: Das Programm lief länger als 10 Sekunden. Vielleicht eine Endlosschleife?',
 needIn:'Eingabe:',inHint:'Tippe deine Antwort und drück Enter',empty:'Noch keine Notizen. Leg deine erste an!',list:'Deine Notizen',
 hint:'Tipp: Strg/Cmd + Enter führt den Code aus.',offline:'Python konnte nicht geladen werden. Prüfe deine Internetverbindung.',noOut:'(keine Ausgabe)',max:'Maximal {n} Notizen.',htmlHint:'HTML wird rechts als Vorschau angezeigt und aktualisiert sich beim Ausführen.',
 welcome:'Willkommen'},
en:{title:'Notes',sub:'Your code notebook. Write code, run it and keep everything you have learned.',newN:'New note',run:'Run',stop:'Stop',clear:'Clear',del:'Delete',delQ:'Really delete “{n}”?',yes:'Yes, delete',no:'Cancel',
 name:'Name',lang:'Language',create:'Create',untitled:'Untitled',terminal:'Terminal',preview:'Preview',saved:'Saved',saving:'Saving …',
 loadingPy:'Starting Python … (a few seconds the first time)',done:'Done in {s} s',stopped:'Stopped.',timeout:'Stopped: the program ran longer than 10 seconds. Maybe an endless loop?',
 needIn:'Input:',inHint:'Type your answer and press Enter',empty:'No notes yet. Create your first one!',list:'Your notes',
 hint:'Tip: Ctrl/Cmd + Enter runs the code.',offline:'Python could not be loaded. Check your internet connection.',noOut:'(no output)',max:'At most {n} notes.',htmlHint:'HTML is shown as a preview and updates when you run it.',
 welcome:'Welcome'},
es:{title:'Notas',sub:'Tu cuaderno de código. Escribe código, ejecútalo y guarda todo lo que aprendes.',newN:'Nueva nota',run:'Ejecutar',stop:'Detener',clear:'Limpiar',del:'Borrar',delQ:'¿Borrar “{n}”?',yes:'Sí, borrar',no:'Cancelar',
 name:'Nombre',lang:'Lenguaje',create:'Crear',untitled:'Sin título',terminal:'Terminal',preview:'Vista previa',saved:'Guardado',saving:'Guardando …',
 loadingPy:'Iniciando Python … (unos segundos la primera vez)',done:'Listo en {s} s',stopped:'Detenido.',timeout:'Detenido: el programa tardó más de 10 segundos. ¿Un bucle infinito?',
 needIn:'Entrada:',inHint:'Escribe tu respuesta y pulsa Enter',empty:'Aún no hay notas. ¡Crea la primera!',list:'Tus notas',
 hint:'Consejo: Ctrl/Cmd + Enter ejecuta el código.',offline:'No se pudo cargar Python. Revisa tu conexión.',noOut:'(sin salida)',max:'Máximo {n} notas.',htmlHint:'El HTML se muestra como vista previa y se actualiza al ejecutar.',
 welcome:'Bienvenida'},
fr:{title:'Notes',sub:'Ton carnet de code. Écris du code, exécute-le et garde tout ce que tu apprends.',newN:'Nouvelle note',run:'Exécuter',stop:'Arrêter',clear:'Effacer',del:'Supprimer',delQ:'Supprimer « {n} » ?',yes:'Oui, supprimer',no:'Annuler',
 name:'Nom',lang:'Langage',create:'Créer',untitled:'Sans titre',terminal:'Terminal',preview:'Aperçu',saved:'Enregistré',saving:'Enregistrement …',
 loadingPy:'Démarrage de Python … (quelques secondes la première fois)',done:'Terminé en {s} s',stopped:'Arrêté.',timeout:'Arrêté : le programme a duré plus de 10 secondes. Une boucle infinie ?',
 needIn:'Entrée :',inHint:'Tape ta réponse et appuie sur Entrée',empty:'Pas encore de notes. Crée la première !',list:'Tes notes',
 hint:'Astuce : Ctrl/Cmd + Entrée exécute le code.',offline:'Impossible de charger Python. Vérifie ta connexion.',noOut:'(aucune sortie)',max:'{n} notes au maximum.',htmlHint:'Le HTML s’affiche en aperçu et se met à jour à l’exécution.',
 welcome:'Bienvenue'}
};
for(const c in (window.LANG_PACKS||{}))if(window.LANG_PACKS[c].notes)L[c]=window.LANG_PACKS[c].notes;
const LANGS={py:{n:'Python',file:'main.py',cmd:'python main.py',c:'#ffd166'},js:{n:'JavaScript',file:'main.js',cmd:'node main.js',c:'#5ef2c1'},html:{n:'HTML',file:'index.html',cmd:'open index.html',c:'#ff8f6b'}};
const TPL={
 py:'# Python-Notiz\nname = input("Wie heißt du? ")\nprint("Hallo,", name + "!")\n\nfor i in range(3):\n    print("Countdown:", 3 - i)\nprint("Start! 🚀")\n',
 js:'// JavaScript-Notiz\nconst planeten = ["Merkur", "Venus", "Erde"];\nfor (const p of planeten) {\n  console.log("Anflug auf", p);\n}\nconsole.log("Anzahl:", planeten.length);\n',
 html:'<!doctype html>\n<html>\n<body style="background:#0b1030;color:#eaf3ff;font-family:sans-serif">\n  <h1>Hallo Weltall!</h1>\n  <p>Das ist meine erste Webseite.</p>\n  <button onclick="this.textContent=\'🚀 Gestartet\'">Start</button>\n</body>\n</html>\n'
};
const TPL_EN={
 py:'# Python note\nname = input("What is your name? ")\nprint("Hello,", name + "!")\n\nfor i in range(3):\n    print("Countdown:", 3 - i)\nprint("Liftoff! 🚀")\n',
 js:'// JavaScript note\nconst planets = ["Mercury", "Venus", "Earth"];\nfor (const p of planets) {\n  console.log("Approaching", p);\n}\nconsole.log("Count:", planets.length);\n',
 html:'<!doctype html>\n<html>\n<body style="background:#0b1030;color:#eaf3ff;font-family:sans-serif">\n  <h1>Hello, space!</h1>\n  <p>This is my first web page.</p>\n  <button onclick="this.textContent=\'🚀 Launched\'">Start</button>\n</body>\n</html>\n'
};
const tpl=l=>((H.lang&&H.lang())==='de'?TPL:TPL_EN)[l];
let H={},sel=null,runner=null,pyW=null,pyReady=false,runId=0,inputs=[],lastPrompt=null,saveT=null,modal=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(k,v={})=>{const lg=(H.lang&&H.lang())||'de';let s=(L[lg]||L.en)[k]??L.de[k]??k;for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const st=()=>H.getState();
function notes(){const S=st();if(!Array.isArray(S.notes)){S.notes=[{id:'n'+Date.now(),name:tx('welcome'),lang:'py',code:tpl('py'),upd:Date.now()}];S.noteSel=S.notes[0].id;H.save()}return S.notes}
const cur=()=>notes().find(n=>n.id===st().noteSel)||notes()[0];

/* ---------- Syntax-Hervorhebung (leichtgewichtig) ---------- */
const KW={py:'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield print input len range int str float list dict set tuple bool type',
 js:'break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null return super switch this throw true try typeof undefined var void while with yield async await of console log'};
const KWS={py:new Set(KW.py.split(' ')),js:new Set(KW.js.split(' '))};
function hl(code,lang){
 if(lang==='html')return esc(code).replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([a-zA-Z0-9-]+)|([a-zA-Z-]+)(=)(&quot;.*?&quot;|&#39;.*?&#39;)/g,(m,c,lt,tag,attr,eq,val)=>c?`<i class="c">${c}</i>`:lt?`${lt}<i class="k">${tag}</i>`:`<i class="a">${attr}</i>${eq}<i class="s">${val}</i>`)+'\n';
 const re=lang==='py'?/(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/gm
  :/(\/\/.*$|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/gm;
 let out='',last=0,m;
 while((m=re.exec(code))){out+=esc(code.slice(last,m.index));last=re.lastIndex;
  if(m[1])out+=`<i class="c">${esc(m[1])}</i>`;else if(m[2])out+=`<i class="s">${esc(m[2])}</i>`;else if(m[3])out+=`<i class="n">${m[3]}</i>`;
  else{const w=m[4];out+=KWS[lang].has(w)?`<i class="k">${w}</i>`:(code[re.lastIndex]==='('?`<i class="f">${w}</i>`:esc(w))}}
 return out+esc(code.slice(last))+'\n';
}

/* ---------- Oberfläche ---------- */
function render(){
 const root=$('notesRoot');if(!root)return;const ns=notes(),n=cur();st().noteSel=n.id;
 const lg=LANGS[n.lang];
 root.innerHTML=`<div class="nbh"><div><h1 class="vh">${esc(tx('title'))}</h1><p class="muted nbsub">${esc(tx('sub'))}</p></div><button class="btn" data-nb="new">+ ${esc(tx('newN'))}</button></div>
 <div class="nb">
  <aside class="nblist card px" aria-label="${esc(tx('list'))}"><p class="kind">&gt; ${esc(tx('list'))}</p><ul>${ns.map(x=>`<li><button class="nbi ${x.id===n.id?'on':''}" data-nsel="${x.id}" style="--c:${LANGS[x.lang].c}"><b>${esc(x.name||tx('untitled'))}</b><small>${LANGS[x.lang].n} · ${new Date(x.upd).toLocaleDateString(H.lang())}</small></button></li>`).join('')}</ul></aside>
  <div class="nbmain">
   <div class="nbed card px" style="--c:${lg.c}">
    <div class="nbbar"><span class="nbtag">${esc(lg.n)}</span><input id="nbName" class="nbname" maxlength="40" value="${esc(n.name)}" aria-label="${esc(tx('name'))}"><span class="nbsave" id="nbSave">${esc(tx('saved'))}</span><button class="ghost px sm" data-nb="del" aria-label="${esc(tx('del'))}">${esc(tx('del'))}</button></div>
    <div class="nbcode"><div class="nbgut" id="nbGut" aria-hidden="true"></div><div class="nbwrap"><pre class="nbhl" id="nbHl" aria-hidden="true"></pre><textarea id="nbTa" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code">${esc(n.code)}</textarea></div></div>
    <div class="nbacts"><button class="btn" id="nbRun" data-nb="run">▶ ${esc(tx('run'))}</button><button class="ghost px" id="nbStop" data-nb="stop" hidden>■ ${esc(tx('stop'))}</button><button class="ghost px" data-nb="clear">${esc(tx('clear'))}</button><span class="note nbhint">${esc(tx('hint'))}</span></div>
   </div>
   ${n.lang==='html'?`<div class="nbterm card px nbprev"><div class="ntbar"><i></i><i></i><i></i><span>${esc(tx('preview'))} · ${lg.file}</span></div><iframe id="nbFrame" sandbox="allow-scripts allow-modals" title="${esc(tx('preview'))}"></iframe></div>`
   :`<div class="nbterm card px"><div class="ntbar"><i></i><i></i><i></i><span>${esc(tx('terminal'))} · ${lg.file}</span></div><div class="ntout" id="nbOut" role="log" aria-live="polite"></div></div>`}
  </div>
 </div>`;
 const ta=$('nbTa');paint();
 ta.addEventListener('input',()=>{paint();queueSave()});
 ta.addEventListener('scroll',()=>{$('nbHl').scrollTop=ta.scrollTop;$('nbHl').scrollLeft=ta.scrollLeft;$('nbGut').scrollTop=ta.scrollTop});
 ta.addEventListener('keydown',keys);
 $('nbName').addEventListener('input',e=>{cur().name=e.target.value;queueSave()});
 $('nbName').addEventListener('change',()=>render());
 if(n.lang==='html')preview();else prompt0();
}
function paint(){const ta=$('nbTa');if(!ta)return;const n=cur();$('nbHl').innerHTML=hl(ta.value,n.lang);const lines=ta.value.split('\n').length;$('nbGut').innerHTML=Array.from({length:lines},(_,i)=>`<span>${i+1}</span>`).join('');$('nbHl').scrollTop=ta.scrollTop;$('nbGut').scrollTop=ta.scrollTop}
function queueSave(){const s=$('nbSave');if(s)s.textContent=tx('saving');clearTimeout(saveT);saveT=setTimeout(flush,500)}
function flush(){clearTimeout(saveT);saveT=null;const ta=$('nbTa');if(!ta)return;const n=cur();const v=ta.value.slice(0,MAX_CODE);if(n.code!==v||true){n.code=v;n.upd=Date.now()}H.save();const s=$('nbSave');if(s)s.textContent='✓ '+tx('saved')}
function keys(e){edKeys(e,cur().lang,()=>{paint();queueSave()},run)}
function edKeys(e,lang,changed,onRun){
 const ta=e.target,ind=lang==='py'?'    ':'  ';
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();e.stopPropagation();return onRun&&onRun()}
 if(e.key==='Tab'){const s=ta.selectionStart,en=ta.selectionEnd,v=ta.value;
  if(e.shiftKey&&s===en&&!/^\s/.test(v.slice(v.lastIndexOf('\n',s-1)+1)))return;
  e.preventDefault();
  if(s===en&&!e.shiftKey){ta.setRangeText(ind,s,en,'end');return changed()}
  const a=v.lastIndexOf('\n',s-1)+1,block=v.slice(a,en),nb=e.shiftKey?block.replace(new RegExp('^'+ind,'gm'),''):block.replace(/^/gm,ind);
  ta.setRangeText(nb,a,en,'select');return changed()}
 if(e.key==='Enter'&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){const s=ta.selectionStart,v=ta.value,a=v.lastIndexOf('\n',s-1)+1,line=v.slice(a,s),lead=line.match(/^\s*/)[0];
  const more=lang==='py'?/:\s*$/.test(line):/[{(\[]\s*$/.test(line);e.preventDefault();e.stopPropagation();ta.setRangeText('\n'+lead+(more?ind:''),s,ta.selectionEnd,'end');changed()}
}
/* Editor für Lektionen */
function attachEditor(el,{code='',lang='py',onInput,onRun}){
 el.classList.add('nbcode','lcode');
 el.innerHTML=`<div class="nbgut" aria-hidden="true"></div><div class="nbwrap"><pre class="nbhl" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code"></textarea></div>`;
 const ta=el.querySelector('textarea'),pre=el.querySelector('.nbhl'),gut=el.querySelector('.nbgut');ta.value=code;
 const pt=()=>{pre.innerHTML=hl(ta.value,lang);gut.innerHTML=Array.from({length:ta.value.split('\n').length},(_,i)=>`<span>${i+1}</span>`).join('');pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop};
 const ch=()=>{pt();onInput&&onInput(ta.value)};
 ta.addEventListener('input',ch);ta.addEventListener('scroll',()=>{pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop});
 ta.addEventListener('keydown',e=>edKeys(e,lang,ch,onRun));pt();
 return{get value(){return ta.value},set value(v){ta.value=v;ch()},focus:()=>ta.focus({preventScroll:true}),ta};
}
/* Code ausführen und Ergebnis zurückgeben (für Lektionen) */
let exId=1e6;
function exec(lang,code,inp=[]){
 return new Promise(resolve=>{
  const id=++exId,res={out:'',err:'',need:false,timeout:false};let fin=false,timer;
  const done=()=>{if(fin)return;fin=true;clearTimeout(timer);resolve(res)};
  const onMsg=d=>{if(d.id!==id)return;if(d.t==='out')res.out+=d.s;else if(d.t==='err')res.err+=d.s;else if(d.t==='need'){res.need=true;res.prompt=d.p;done()}else if(d.t==='done')done()};
  if(lang==='js'){
   const src=jsSrc(code,id,inp);const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
   w.onmessage=e=>{onMsg(e.data);if(fin)w.terminate()};w.onerror=e=>{e.preventDefault();res.err+=(e.message||'SyntaxError')+'\n';done();w.terminate()};
   timer=setTimeout(()=>{res.timeout=true;w.terminate();done()},LIMIT_MS);return}
  const w=pyWorker();const h=e=>{onMsg(e.data);if(fin)w.removeEventListener('message',h)};w.addEventListener('message',h);
  const arm=()=>{timer=setTimeout(()=>{res.timeout=true;w.removeEventListener('message',h);w.terminate();pyW=null;done()},LIMIT_MS)};
  if(pyReady)arm();else{const r=e=>{if(e.data.t==='ready'){w.removeEventListener('message',r);arm()}if(e.data.t==='fail'){res.err=tx('offline');done()}};w.addEventListener('message',r)}
  w.postMessage({id,code,inputs:inp.slice()});
 });
}
function warm(){try{pyWorker()}catch(e){}}

/* ---------- Terminal ---------- */
function term(){return $('nbOut')}
function tw(s,cls=''){const o=term();if(!o)return;const sp=document.createElement('span');if(cls)sp.className=cls;sp.textContent=s;o.appendChild(sp);o.scrollTop=o.scrollHeight}
function prompt0(){const o=term();if(!o)return;o.innerHTML='';tw('orbit@notizen:~$ ','pr')}
function busy(on){const r=$('nbRun'),s=$('nbStop');if(r)r.disabled=on;if(s)s.hidden=!on}
function run(fresh=true){
 flush();const n=cur();
 if(n.lang==='html'){preview();const f=$('nbFrame');if(f){const r=f.getBoundingClientRect();if(r.top>innerHeight-180)f.scrollIntoView({block:'center',behavior:'smooth'})}H.onRun&&H.onRun(n);return}
 if(fresh)inputs=[];
 const o=term();o.innerHTML='';tw('orbit@notizen:~$ ','pr');tw(LANGS[n.lang].cmd+'\n','cmd');
 busy(true);const id=++runId,t0=performance.now();
 const finish=(kind,msg)=>{if(id!==runId)return;clearTimeout(runner&&runner.timer);busy(false);
  if(kind==='need'){askInput(msg);return}
  if(kind==='timeout')tw('\n'+tx('timeout')+'\n','err');
  else if(kind==='stopped')tw('\n'+tx('stopped')+'\n','err');
  else{if(!o.dataset.any)tw(tx('noOut')+'\n','dim');tw(tx('done',{s:((performance.now()-t0)/1000).toFixed(2)})+'\n','dim');H.onRun&&H.onRun(n)}
  tw('orbit@notizen:~$ ','pr');runner=null};
 const onMsg=d=>{if(d.id!==id)return;if(d.t==='out'){o.dataset.any=1;tw(d.s)}else if(d.t==='err'){o.dataset.any=1;tw(d.s,'err')}else if(d.t==='need')finish('need',d.p);else if(d.t==='done')finish('done');else if(d.t==='status')tw(d.s+'\n','dim')};
 delete o.dataset.any;
 const tb=o.closest('.nbterm');if(tb){const r=tb.getBoundingClientRect();if(r.top>innerHeight-180)tb.scrollIntoView({block:'center',behavior:'smooth'})}
 if(n.lang==='py')runPy(n.code,id,onMsg,finish);else runJs(n.code,id,onMsg,finish);
}
function askInput(p){
 const o=term();const wrap=document.createElement('form');wrap.className='ntin';
 wrap.innerHTML=`<input id="nbIn" autocomplete="off" spellcheck="false" aria-label="${esc(tx('needIn'))}" placeholder="${esc(tx('inHint'))}"><button class="ghost px sm" type="submit">↵</button>`;
 o.appendChild(wrap);o.scrollTop=o.scrollHeight;const i=wrap.querySelector('input');i.focus({preventScroll:true});
 wrap.addEventListener('submit',e=>{e.preventDefault();inputs.push(i.value);run(false)});
}
function stop(){if(!runner)return;const r=runner;runner=null;clearTimeout(r.timer);if(r.kill)r.kill();busy(false);tw('\n'+tx('stopped')+'\n','err');tw('orbit@notizen:~$ ','pr');runId++}

/* Python im Worker (Pyodide) */
const PY_WORKER=`
import { loadPyodide } from "${PY_BASE}pyodide.mjs";
let py=null;
const init=(async()=>{py=await loadPyodide({indexURL:"${PY_BASE}"});
 py.runPython(\`
import builtins, sys
class _NeedInput(Exception): pass
_orbit_inputs=[]
def _orbit_input(prompt=''):
    sys.stdout.write(str(prompt)); sys.stdout.flush()
    if _orbit_inputs:
        v=_orbit_inputs.pop(0); sys.stdout.write(v+'\\\\n'); return v
    raise _NeedInput(str(prompt))
builtins.input=_orbit_input
\`);postMessage({t:'ready'})})().catch(e=>postMessage({t:'fail',s:String(e)}));
onmessage=async e=>{const {id,code,inputs}=e.data;
 try{await init}catch(x){return}
 if(!py){return}
 const dec=new TextDecoder();
 py.setStdout({write:b=>{postMessage({id,t:'out',s:dec.decode(b)});return b.length}});
 py.setStderr({write:b=>{postMessage({id,t:'err',s:dec.decode(b)});return b.length}});
 py.globals.get('_orbit_inputs').clear();for(const v of inputs)py.globals.get('_orbit_inputs').append(v);
 const ns=py.globals.get('dict')();ns.set('__name__','__main__');
 try{await py.runPythonAsync(code,{globals:ns,filename:'main.py'});postMessage({id,t:'done'})}
 catch(err){const m=String(err.message||err);
  if(m.includes('_NeedInput')){const p=(m.match(/_NeedInput: (.*)\\s*$/)||[])[1]||'';postMessage({id,t:'need',p})}
  else{const lines=m.trim().split('\\n');const i=lines.findIndex(l=>l.includes('File "main.py"'));
   const msg=(i>=0?['Traceback (most recent call last):',...lines.slice(i)]:lines.slice(-3)).join('\\n');postMessage({id,t:'err',s:msg+'\\n'});postMessage({id,t:'done'})}}
 finally{ns.destroy&&ns.destroy()}
};`;
function pyWorker(onStatus){
 if(pyW)return pyW;
 const url=URL.createObjectURL(new Blob([PY_WORKER],{type:'text/javascript'}));
 pyW=new Worker(url,{type:'module'});pyReady=false;
 pyW.addEventListener('message',e=>{if(e.data.t==='ready')pyReady=true;if(e.data.t==='fail'){tw(tx('offline')+'\n','err');pyW.terminate();pyW=null;busy(false);runner=null;tw('orbit@notizen:~$ ','pr')}});
 pyW.addEventListener('error',e=>{tw(tx('offline')+'\n','err');console.warn(e);pyW&&pyW.terminate();pyW=null;busy(false);runner=null});
 return pyW;
}
function runPy(code,id,onMsg,finish){
 const fresh=!pyW;const w=pyWorker();
 if(fresh||!pyReady)tw(tx('loadingPy')+'\n','dim');
 const h=e=>onMsg(e.data);w.addEventListener('message',h);
 runner={kill:()=>{w.removeEventListener('message',h);w.terminate();pyW=null}};
 const arm=()=>{runner&&(runner.timer=setTimeout(()=>{if(runner){const r=runner;runner=null;r.kill();finish('timeout')}},LIMIT_MS))};
 if(pyReady)arm();else{const r=e=>{if(e.data.t==='ready'){w.removeEventListener('message',r);arm()}};w.addEventListener('message',r)}
 const done=e=>{if(e.data.id===id&&(e.data.t==='done'||e.data.t==='need')){w.removeEventListener('message',h);w.removeEventListener('message',done)}};w.addEventListener('message',done);
 w.postMessage({id,code,inputs:inputs.slice()});
}
/* JavaScript im Worker */
function runJs(code,id,onMsg,finish){
 const src=jsSrc(code,id,inputs);
 const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));const w=new Worker(url);
 let ended=false;
 w.onmessage=e=>{const d=e.data;if(d.t==='done'||d.t==='need'){if(ended)return;ended=true;setTimeout(()=>w.terminate(),1500)}onMsg(d)};
 w.onerror=e=>{e.preventDefault();onMsg({id,t:'err',s:(e.message||'SyntaxError')+'\n'});if(!ended){ended=true;onMsg({id,t:'done'});w.terminate()}};
 runner={kill:()=>w.terminate()};
 runner.timer=setTimeout(()=>{if(runner&&!ended){const r=runner;runner=null;r.kill();finish('timeout')}},LIMIT_MS);
}
function jsSrc(code,id,inputs){return `const _in=${JSON.stringify(inputs)};let _i=0;const _id=${id};
const fmt=v=>{if(typeof v==='string')return v;try{return JSON.stringify(v)??String(v)}catch(e){return String(v)}};
const out=(t,a)=>postMessage({id:_id,t,s:a.map(fmt).join(' ')+'\\n'});
console.log=(...a)=>out('out',a);console.info=console.log;console.warn=(...a)=>out('err',a);console.error=(...a)=>out('err',a);
class NeedInput{constructor(p){this.p=p}}
self.prompt=(q='')=>{postMessage({id:_id,t:'out',s:String(q)});if(_i<_in.length){const v=_in[_i++];postMessage({id:_id,t:'out',s:v+'\\n'});return v}throw new NeedInput(String(q))};
self.alert=m=>out('out',[m]);
(async()=>{try{await (async()=>{${'\n'}${code}${'\n'}})();postMessage({id:_id,t:'done'})}catch(e){if(e instanceof NeedInput)postMessage({id:_id,t:'need',p:e.p});else{postMessage({id:_id,t:'err',s:(e&&e.name?e.name+': '+e.message:String(e))+'\\n'});postMessage({id:_id,t:'done'})}}})();`}
function preview(){const f=$('nbFrame');if(f)f.srcdoc=cur().code}

/* ---------- Neue Notiz / Löschen ---------- */
function openNew(){
 if(notes().length>=MAX_NOTES){alert(tx('max',{n:MAX_NOTES}));return}
 modal='new';$('nbm').classList.add('open');
 $('nbmIn').innerHTML=`<h2>${esc(tx('newN'))}</h2><form id="nbForm"><label class="acf"><span>${esc(tx('name'))}</span><input id="nbNewName" maxlength="40" placeholder="${esc(tx('untitled'))}"></label><p class="acf"><span>${esc(tx('lang'))}</span></p><div class="pick nbpick">${Object.entries(LANGS).map(([k,v],i)=>`<button type="button" class="px" data-nlang="${k}" aria-pressed="${i===0}" style="--c:${v.c}"><b>${v.n}</b></button>`).join('')}</div><div class="acbtns"><button class="btn" type="submit">${esc(tx('create'))}</button><button class="ghost px" type="button" data-nb="close">${esc(tx('no'))}</button></div></form>`;
 setTimeout(()=>$('nbNewName').focus(),50);
}
function openDel(){const n=cur();modal='del';$('nbm').classList.add('open');
 $('nbmIn').innerHTML=`<h2>${esc(tx('delQ',{n:n.name||tx('untitled')}))}</h2><div class="acbtns"><button class="btn red" data-nb="delY">${esc(tx('yes'))}</button><button class="ghost px" data-nb="close">${esc(tx('no'))}</button></div>`}
function closeM(){$('nbm').classList.remove('open');modal=null}

function mount(hooks){
 H=hooks;
 document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="nbm" role="dialog" aria-modal="true"><div class="win px acwin"><div class="tbar"><span>orbitcode://notizen</span><button data-nb="close" aria-label="×">×</button></div><div class="obin" id="nbmIn"></div></div></div>`);
 document.addEventListener('click',e=>{
  const l=e.target.closest('[data-nlang]');if(l){document.querySelectorAll('[data-nlang]').forEach(b=>b.setAttribute('aria-pressed',b===l));return}
  const s=e.target.closest('[data-nsel]');if(s){flush();stop();st().noteSel=s.dataset.nsel;H.save();render();if(innerWidth<861)$('nbTa').scrollIntoView({block:'center'});return}
  const b=e.target.closest('[data-nb]');if(!b)return;const a=b.dataset.nb;
  if(a==='new')return openNew();if(a==='close')return closeM();if(a==='del')return openDel();
  if(a==='delY'){const S=st();S.notes=notes().filter(x=>x.id!==S.noteSel);if(!S.notes.length)S.notes=[{id:'n'+Date.now(),name:tx('untitled'),lang:'py',code:'',upd:Date.now()}];S.noteSel=S.notes[0].id;H.save();closeM();return render()}
  if(a==='run')return run();if(a==='stop')return stop();if(a==='clear'){if(cur().lang==='html'){const f=$('nbFrame');if(f)f.srcdoc=''}else prompt0();return}
 });
 document.addEventListener('submit',e=>{if(e.target.id!=='nbForm')return;e.preventDefault();
  const lang=(document.querySelector('[data-nlang][aria-pressed="true"]')||{}).dataset?.nlang||'py';
  const n={id:'n'+Date.now(),name:($('nbNewName').value.trim()||tx('untitled')).slice(0,40),lang,code:tpl(lang),upd:Date.now()};
  const S=st();notes().unshift(n);S.noteSel=n.id;H.save();closeM();render();setTimeout(()=>$('nbTa').focus(),50)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal){e.stopPropagation();closeM()}},true);
 addEventListener('beforeunload',()=>{if(saveT)flush()});
}
/* Für Lektionen: Code direkt als Notiz öffnen */
function saveCode(name,lang,code){const S=st();const n={id:'n'+Date.now(),name:String(name).slice(0,40),lang,code,upd:Date.now()};notes().unshift(n);S.noteSel=n.id;H.save();return n}
function openCode(name,lang,code){const S=st();const n={id:'n'+Date.now(),name:String(name).slice(0,40),lang,code,upd:Date.now()};notes().unshift(n);S.noteSel=n.id;H.save();H.go&&H.go()}
window.Notes={mount,render,flush,openCode,saveCode,attachEditor,exec,warm,hl,leave:()=>{flush();}};
})();
