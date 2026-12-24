/* Orbitcode – Code Library: intergalaktisches Wissensarchiv.
   Begriffe liegen in lib/<kategorie>.js (werden erst bei Bedarf geladen), Kategorien in lib/cats.js.
   Lernstand pro Nutzer in S.lib = {m:{id:{b,d,n,c}}, fav:[], h:[{id,ok,md,t}], seen:[], intro, tips}
   und wird mit dem übrigen Spielstand im Konto gespeichert. */
(function(){
const FILES=['prog','cs','hw','sw','db','net','sec','ai','math'];
const VER='2612241400';
let A=null,loaded=null,V={p:'home',a:null},Q={q:'',lv:'',cat:'',st:''},SES=null,IDX=null,LIX=null,RX={},tipOff=false;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=()=>A?A.lang():'de';
const c=x=>Array.isArray(x)?(x[lang()==='de'?0:1]??x[1]??x[0]):(x||'');
const norm=s=>String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/\s+/g,' ').trim();
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const INT=[0,1,2,4,8,16,32,64];
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const LV=['','Beginner','Intermediate','Advanced'];

/* ---------- Texte der Oberfläche ---------- */
const L={
de:{dock:'Library',title:'Code Library',sub:'Das intergalaktische Wissensarchiv von Orbitcode',search:'Begriff, Abkürzung oder Thema suchen …',allLv:'Alle Stufen',allCat:'Alle Kategorien',allSt:'Jeder Status',
 st_new:'Neu',st_learn:'Unsicher',st_sure:'Sicher',st_due:'Fällig',st_fav:'Gespeichert',found:'{n} Begriffe gefunden',none:'Nichts gefunden. Versuch es mit einem anderen Wort oder einer Abkürzung.',
 learned:'Sicher gelernt',unsure:'Unsicher',dueL:'Fällig',disc:'Entdeckt',reviewT:'Wiederholung',reviewD:'{n} Begriffe sind heute dran.',reviewNone:'Heute ist nichts fällig. Du kannst trotzdem üben.',reviewGo:'Wiederholung starten',
 own:'Eigenes Training',stats:'Fortschritt & Verlauf',mission:'Passt zu deiner Mission',missionD:'Begriffe aus „{l}“',rec:'Empfohlen für dich',recent:'Zuletzt gelernt',favs:'Gespeicherte Begriffe',favNone:'Tippe auf ☆ bei einem Begriff, um ihn hier zu speichern.',
 cats:'Kategorien',shelf:'Bücherregal',shelfD:'Jedes Thema ist ein Buch. Wähle eins aus und blättere durch die Kapitel.',chap:'Kapitel',toc:'Inhalt',startRead:'Lesen beginnen',progress:'Fortschritt',terms:'{n} Begriffe',back:'Zurück',home:'Library',learnCat:'Karten lernen',quizCat:'Quiz starten',
 term:'Begriff (Englisch)',deL:'Deutsch',def:'Definition',exp:'Ausführliche Erklärung',ex:'Beispiel',app:'In der Praxis',vs:'Nicht verwechseln',rel:'Verwandte Begriffe',syn:'Auch genannt',diff:'Schwierigkeit',
 inLessons:'Kommt vor in',practice:'Diesen Begriff üben',fav:'Speichern',unfav:'Gespeichert',open:'In der Library öffnen',close:'Schließen',
 setupT:'Training zusammenstellen',scope:'Welche Begriffe?',sc_due:'Fällige zuerst',sc_all:'Alle',sc_fav:'Gespeicherte',sc_learn:'Unsichere',sc_new:'Neue',mode:'Lernmethode',
 md_mix:'Gemischt',md_fc:'Flashcards',md_mc:'Multiple Choice',md_def:'Definition Challenge',md_rec:'Active Recall',md_pr:'Praxis-Verständnis',count:'Anzahl',start:'Starten',emptyScope:'Für diese Auswahl gibt es keine Begriffe.',
 md_fcD:'Begriff vorne, Erklärung hinten',md_mcD:'Welche Definition stimmt?',md_defD:'Welcher Begriff passt zur Definition?',md_recD:'Erkläre den Begriff selbst',md_prD:'Welches Konzept steckt in der Situation?',md_mixD:'Passend zu deinem Lernstand',
 quit:'Beenden',flip:'Umdrehen',know:'Kenne ich',notyet:'Noch nicht',qMc:'Was beschreibt „{t}“ am besten?',qDef:'Welcher Begriff passt zu dieser Definition?',qDefT:'Tippe den Begriff zu dieser Definition.',
 qRec:'Erkläre „{t}“ in deinen eigenen Worten.',recPh:'Was bedeutet der Begriff, wie funktioniert er, wofür braucht man ihn?',qPr:'Welches Konzept wird hier angewendet?',check:'Prüfen',next:'Weiter',dunno:'Weiß ich nicht',
 right:'Richtig!',wrong:'Nicht ganz',yourPick:'Deine Wahl beschreibt „{t}“.',correctIs:'Richtig ist: {t}',recFound:'Erkannte Schlüsselkonzepte',recMiss:'Das fehlte noch',recOk:'Stark erklärt! Die wichtigsten Konzepte sind drin.',
 recLow:'Da fehlen noch wichtige Konzepte. Vergleiche mit der Musterantwort.',model:'Musterantwort',selfOk:'Ich lag doch richtig',recNote:'Bewertet wird, ob die fachlichen Schlüsselkonzepte vorkommen. Die Formulierung ist frei.',typePh:'Begriff eingeben',
 doneT:'Training geschafft!',doneD:'{a} von {b} richtig',again:'Noch eine Runde',toLib:'Zur Library',moved:'Fortschritt gespeichert. Die Wiederholung passt sich an.',
 statsT:'Dein Fortschritt',perCat:'Fortschritt pro Kategorie',hist:'Lernhistorie',histNone:'Noch keine Übungen. Starte eine Wiederholung!',last14:'Letzte 14 Tage',answers:'{n} Antworten',
 newFound:'Neu entdeckt',intro:'Eingangsanimation',intro_full:'Ganz',intro_short:'Kurz',intro_off:'Aus',tipsL:'Bibliothekare',tipsOn:'An',tipsOff:'Aus',settings:'Einstellungen',skip:'Überspringen',
 loading:'Das Archiv wird geöffnet …',reviewOf:'Karte {i} von {n}',hide:'Ausblenden',newTerm:'Neu',lvL:['','Beginner','Intermediate','Advanced']},
en:{dock:'Library',title:'Code Library',sub:'Orbitcode’s intergalactic knowledge archive',search:'Search a term, abbreviation or topic …',allLv:'All levels',allCat:'All categories',allSt:'Any status',
 st_new:'New',st_learn:'Unsure',st_sure:'Mastered',st_due:'Due',st_fav:'Saved',found:'{n} terms found',none:'Nothing found. Try another word or an abbreviation.',
 learned:'Mastered',unsure:'Unsure',dueL:'Due',disc:'Discovered',reviewT:'Review',reviewD:'{n} terms are due today.',reviewNone:'Nothing is due today. You can still practise.',reviewGo:'Start review',
 own:'Custom practice',stats:'Progress & history',mission:'Fits your mission',missionD:'Terms from “{l}”',rec:'Recommended for you',recent:'Recently learned',favs:'Saved terms',favNone:'Tap ☆ on a term to save it here.',
 cats:'Categories',shelf:'Bookshelf',shelfD:'Every topic is a book. Pick one and browse its chapters.',chap:'Chapter',toc:'Contents',startRead:'Start reading',progress:'Progress',terms:'{n} terms',back:'Back',home:'Library',learnCat:'Learn cards',quizCat:'Start quiz',
 term:'Term',deL:'German',def:'Definition',exp:'Detailed explanation',ex:'Example',app:'In practice',vs:'Don’t confuse',rel:'Related terms',syn:'Also called',diff:'Difficulty',
 inLessons:'Appears in',practice:'Practise this term',fav:'Save',unfav:'Saved',open:'Open in the library',close:'Close',
 setupT:'Build your practice',scope:'Which terms?',sc_due:'Due first',sc_all:'All',sc_fav:'Saved',sc_learn:'Unsure',sc_new:'New',mode:'Method',
 md_mix:'Mixed',md_fc:'Flashcards',md_mc:'Multiple choice',md_def:'Definition challenge',md_rec:'Active recall',md_pr:'Practical understanding',count:'Amount',start:'Start',emptyScope:'There are no terms for this selection.',
 md_fcD:'Term on the front, explanation on the back',md_mcD:'Which definition is right?',md_defD:'Which term fits the definition?',md_recD:'Explain the term yourself',md_prD:'Which concept is in the situation?',md_mixD:'Matched to your progress',
 quit:'Quit',flip:'Flip',know:'I know it',notyet:'Not yet',qMc:'What best describes “{t}”?',qDef:'Which term fits this definition?',qDefT:'Type the term for this definition.',
 qRec:'Explain “{t}” in your own words.',recPh:'What does the term mean, how does it work, what is it used for?',qPr:'Which concept is used here?',check:'Check',next:'Continue',dunno:'I don’t know',
 right:'Correct!',wrong:'Not quite',yourPick:'Your pick describes “{t}”.',correctIs:'Correct: {t}',recFound:'Key concepts found',recMiss:'Still missing',recOk:'Well explained! The key concepts are there.',
 recLow:'Some key concepts are missing. Compare with the model answer.',model:'Model answer',selfOk:'I was right after all',recNote:'We check whether the key technical concepts appear. Your wording is up to you.',typePh:'Type the term',
 doneT:'Practice complete!',doneD:'{a} of {b} correct',again:'Another round',toLib:'Back to the library',moved:'Progress saved. Your reviews adapt.',
 statsT:'Your progress',perCat:'Progress per category',hist:'Learning history',histNone:'No practice yet. Start a review!',last14:'Last 14 days',answers:'{n} answers',
 newFound:'Newly discovered',intro:'Entrance animation',intro_full:'Full',intro_short:'Short',intro_off:'Off',tipsL:'Librarians',tipsOn:'On',tipsOff:'Off',settings:'Settings',skip:'Skip',
 loading:'Opening the archive …',reviewOf:'Card {i} of {n}',hide:'Hide',newTerm:'New',lvL:['','Beginner','Intermediate','Advanced']}
};
const u=(k,v={})=>{let s=(L[lang()]||L.en)[k]??L.en[k]??k;if(typeof s==='string')for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};

/* ---------- Alien-Bibliothekare ---------- */
const CREW=[
 {id:'bibli',n:'Bibli',look:{col:1,head:'round',eyes:'two',mouth:'smile',ant:'curly',acc:1,cheeks:true,wear:{face:'glasses'}},
  hi:[['Willkommen im Wissensarchiv!','Welcome to the Knowledge Archive!'],['Schön, dass du da bist. Was entdecken wir heute?','Good to see you. What shall we discover today?']]},
 {id:'kodex',n:'Kodex',look:{col:3,head:'tall',eyes:'one',mouth:'smile',ant:'one',acc:4,wear:{face:'monocle'}},
  hi:[['Bereit, etwas Neues zu erkunden?','Ready to explore something new?'],['Psst … in Regal 404 fehlt nie etwas.','Psst … nothing is ever missing on shelf 404.']]},
 {id:'pixa',n:'Pixa',look:{col:5,head:'bean',eyes:'star',mouth:'open',ant:'two',acc:2,cheeks:true},
  hi:[['Ooh, Besuch! Ich hab die Bücher extra sortiert.','Ooh, a visitor! I sorted the books just for you.'],['Jeder Begriff ist ein kleiner Stern. Sammeln wir welche!','Every term is a little star. Let’s collect some!']]},
 {id:'nuli',n:'Nuli',look:{col:4,head:'wide',eyes:'happy',mouth:'cat',ant:'none',acc:6,spots:true},
  hi:[['Hallo … ich bin Nuli. Ich zähle ab null.','Hi … I’m Nuli. I count from zero.'],['Wiederholen ist mein Lieblingshobby. Wirklich!','Reviewing is my favourite hobby. Really!']]}
];
const TIPS=[
 ['Tipp: Bei „Active Recall“ erklärst du selbst. Das merkt sich dein Gehirn am besten.','Tip: in “Active recall” you explain things yourself. Your brain remembers that best.'],
 ['Tipp: Mit ☆ speicherst du Begriffe, die du später noch einmal ansehen willst.','Tip: use ☆ to save terms you want to look at again later.'],
 ['Tipp: Du kannst auch nach Abkürzungen suchen, zum Beispiel „DNS“ oder „CPU“.','Tip: you can also search for abbreviations, like “DNS” or “CPU”.'],
 ['Tipp: Begriffe, die du gut kannst, siehst du seltener. Schwierige öfter.','Tip: terms you know well come back less often. Tricky ones more often.'],
 ['Tipp: In Lektionen sind Fachbegriffe unterstrichen. Ein Tipp darauf öffnet die Wissenskarte.','Tip: in lessons, technical terms are underlined. Tap one to open its knowledge card.'],
 ['Tipp: Unter „Nicht verwechseln“ steht, wie sich ähnliche Begriffe unterscheiden.','Tip: “Don’t confuse” explains how similar terms differ.']
];
const alien=(cr,cls='')=>`<span class="lal ${cls}" aria-hidden="true">${window.Alien?Alien.svg(cr.look):''}</span>`;
const crewOf=n=>CREW[((n%CREW.length)+CREW.length)%CREW.length];

/* ---------- Laden ---------- */
function load(){
 if(loaded)return loaded;
 loaded=new Promise(res=>{let left=FILES.length;const one=()=>{if(--left===0){IDX=null;LIX=null;RX={};res()}};
  if(!window.LIB){res();return}
  for(const f of FILES){const s=document.createElement('script');s.src='lib/'+f+'.js?v='+VER;s.onload=one;s.onerror=one;document.head.appendChild(s)}});
 return loaded;
}
const T=()=>window.LIB?LIB.terms:[];
const byId=id=>window.LIB&&LIB.byId[id];

/* ---------- Lernstand ---------- */
function st(){const S=A.getState();if(!S.lib||typeof S.lib!=='object')S.lib={};const l=S.lib;if(!l.m||Object.getPrototypeOf(l.m)!==null)l.m=Object.assign(Object.create(null),l.m||{});l.fav=l.fav||[];l.h=l.h||[];l.seen=l.seen||[];if(l.intro==null)l.intro=0;if(l.tips==null)l.tips=1;return l}
const status=id=>{const m=st().m[id];if(!m)return 'new';return m.b>=3?'sure':'learn'};
const isDue=id=>{const m=st().m[id];return !!m&&m.d<=today()};
const isFav=id=>st().fav.includes(id);
function grade(id,ok,md){
 const l=st(),m=l.m[id]||{b:0,n:0,c:0};
 m.n++;if(ok){m.c++;m.b=Math.min(m.b+1,INT.length-1);m.d=today()+INT[m.b]}else{m.b=m.b>=3?1:0;m.d=today()}
 l.m[id]=m;l.h.push({id,ok:ok?1:0,md,t:Date.now()});if(l.h.length>400)l.h.splice(0,l.h.length-400);
 if(!l.seen.includes(id))l.seen.push(id);
 A.save();
}
function toggleFav(id){const l=st(),i=l.fav.indexOf(id);if(i>=0)l.fav.splice(i,1);else l.fav.push(id);A.save()}
function counts(list=T()){let sure=0,learn=0,due=0,nw=0;for(const t of list){const s=status(t.id);if(s==='sure')sure++;else if(s==='learn')learn++;else nw++;if(isDue(t.id))due++}return{sure,learn,due,nw}}

/* ---------- Suche ---------- */
function index(){
 if(IDX&&IDX.lang===lang())return IDX;
 const it=T().map(t=>{const cat=LIB.cat(t.cat),sub=cat&&cat.sub.find(s=>s.id===t.sub);
  return{t,n:[norm(t.en),norm(t.de)],s:(t.syn||[]).map(norm),a:(t.ab||[]).map(norm),k:norm([cat&&cat.n.join(' '),sub&&sub.n.join(' ')].join(' ')),d:norm(c(t.def))}});
 return IDX={lang:lang(),it};
}
function search(q){
 const n=norm(q);if(!n)return T().slice();
 const out=[];
 for(const x of index().it){let s=0;
  for(const v of x.n){if(v===n)s=Math.max(s,100);else if(v.startsWith(n))s=Math.max(s,70);else if(v.includes(n))s=Math.max(s,45)}
  for(const v of x.a){if(v===n)s=Math.max(s,95);else if(v.startsWith(n))s=Math.max(s,50)}
  for(const v of x.s){if(v===n)s=Math.max(s,85);else if(v.includes(n))s=Math.max(s,40)}
  if(!s&&x.k.includes(n))s=20;if(!s&&n.length>3&&x.d.includes(n))s=8;
  if(s)out.push([s,x.t])}
 return out.sort((a,b)=>b[0]-a[0]||a[1].lv-b[1].lv).map(x=>x[1]);
}
function filtered(){
 let r=search(Q.q);
 if(Q.lv)r=r.filter(t=>t.lv===+Q.lv);if(Q.cat)r=r.filter(t=>t.cat===Q.cat);
 if(Q.st==='due')r=r.filter(t=>isDue(t.id));else if(Q.st==='fav')r=r.filter(t=>isFav(t.id));else if(Q.st)r=r.filter(t=>status(t.id)===Q.st);
 return r;
}

/* ---------- Verbindung zu Lektionen ---------- */
function rx(lg){
 const key=lg==='de'?'de':'en';if(RX[key]!==undefined)return RX[key];
 const names=[];
 for(const t of T()){
  const ns=new Set([t.en,...(t.syn||[])]);if(key==='de')ns.add(t.de);
  for(const n of ns)if(n&&n.length>=4&&!/[^\p{L}\p{N} \-/.+#]/u.test(n))names.push([n,t.id,false]);
  for(const a of t.ab||[])if(a.length>=2&&a===a.toUpperCase())names.push([a,t.id,true]);
 }
 if(!names.length)return RX[key]=null;
 names.sort((a,b)=>b[0].length-a[0].length);
 const map=Object.create(null),parts=[];
 for(const [n,id,cs] of names){const k=cs?n:n.toLowerCase();if(map[k]||(!cs&&NOLINK.has(k)))continue;map[k]=id;parts.push(n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))}
 const suf=key==='de'?'(?:e|en|n|s|es)?':'(?:s|es)?';
 return RX[key]={re:new RegExp('(?<![\\p{L}\\p{N}])('+parts.join('|')+')'+suf+'(?![\\p{L}\\p{N}])','giu'),map};
}
/* Alltagswörter, die in Lektionen meist nicht den Fachbegriff meinen. Über die Suche bleiben sie auffindbar. */
const NOLINK=new Set(['menge','abbildung','union','vereinigung','aussage','beweis','proof','proposition','zufall','chance','random','average','durchschnitt','mean','kante','knoten','wurzel','blatt','root','leaf','node','edge','mapping','term','kombination','combination','ausdruck','value','wert','event','frame','record','field','feld','order','reihenfolge','zeile','zeilen','row','column','spalte','schema','index','byte','domain','get','post']);
function idFor(m,R){return R.map[m]||R.map[m.toLowerCase()]}
function termsIn(text,lg){
 const R=rx(lg);if(!R||!text)return[];const ids=new Set();
 for(const m of String(text).matchAll(R.re)){const id=idFor(m[1],R);if(id&&(R.map[m[1]]||m[1].toLowerCase()!==m[1].toUpperCase()||true))ids.add(id)}
 return [...ids];
}
function link(html){
 const R=rx(lang());if(!R||!html)return html;let n=0;const used=new Set();
 return html.replace(R.re,(all,w)=>{const id=idFor(w,R);if(!id||used.has(id)||n>=3)return all;
  const ab=R.map[w]&&w===w.toUpperCase();if(!ab&&!R.map[w.toLowerCase()])return all;
  used.add(id);n++;return `<button type="button" class="libl" data-lib="${id}">${all}</button>`});
}
const lessonText=ls=>{const p=[c(ls.t),c(ls.d)];for(const x of ls.X||[])p.push(c(x.h),c(x.p));for(const q of ls.Q||[])p.push(c(q.q));return p.join(' \n ')};
function lessonIndex(){
 if(LIX&&LIX.lang===lang())return LIX;
 const by=Object.create(null),ofL=Object.create(null);
 for(const co of window.COURSES||[])(co.L||[]).forEach((ls,li)=>{const ids=termsIn(lessonText(ls),lang());ofL[co.id+':'+li]=ids;for(const id of ids)(by[id]=by[id]||[]).push({co,li,ls})});
 return LIX={lang:lang(),by,ofL};
}
function missionTerms(){
 const S=A.getState(),co=(window.COURSES||[]).find(x=>x.id===S.course);if(!co||!co.L)return null;
 const done=(S.done&&S.done[co.id])||[];let li=co.L.findIndex((_,i)=>!done.includes(i));if(li<0)li=co.L.length-1;
 const ids=lessonIndex().ofL[co.id+':'+li]||[];return ids.length?{ls:co.L[li],ids}:null;
}

/* ---------- Bausteine ---------- */
const dot=id=>{const s=status(id);return `<i class="lst st-${s}${isDue(id)?' due':''}" title="${esc(u('st_'+s))}"></i>`};
const lvTag=lv=>`<span class="llv l${lv}">${LV[lv]}</span>`;
const chip=t=>t?`<button class="lchip px" data-t="${t.id}" style="--c:${LIB.cat(t.cat).col}">${dot(t.id)}<span>${esc(t.en)}</span>${lang()!=='en'&&t.de!==t.en?`<small>${esc(t.de)}</small>`:''}</button>`:'';
const chips=list=>`<div class="lchips">${list.map(chip).join('')}</div>`;
const catName=id=>c(LIB.cat(id).n);
const subName=t=>{const s=LIB.cat(t.cat).sub.find(s=>s.id===t.sub);return s?c(s.n):''};
const bar=(a,b,col)=>`<div class="lbar"><i style="width:${b?Math.round(a/b*100):0}%;background:${col||'var(--ok)'}"></i></div>`;
function bubble(cr,text,close=true){return `<div class="lcrew">${alien(cr,'wave')}<div class="lbub px"><b>${esc(cr.n)}</b><span>${esc(text)}</span>${close?`<button class="lx" data-lx="1" aria-label="${esc(u('hide'))}">×</button>`:''}</div></div>`}

/* ---------- Seiten ---------- */
function render(){
 const root=$('libRoot');if(!root||!A)return;
 if(!window.LIB||!T().length){root.innerHTML=`<p class="muted">${esc(u('loading'))}</p>`;load().then(()=>{if(T().length)render()});return}
 const p=V.p;
 root.innerHTML=p==='cat'?pBook(V.a,V.t):p==='term'?(()=>{const t=byId(V.a);return t?pBook(t.cat,t.id):pHome()})():p==='setup'?pSetup():p==='ses'?pSes():p==='stats'?pStats():pHome();
 if(window.LibScene){LibScene.calm=A.calm;LibScene.bg(true)}document.body.classList.add('inlib');
 if(p==='home'){const i=$('lq');if(i&&Q.q&&document.activeElement!==i&&V.focus){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
 V.focus=false;
}
function go(p,a){V={p,a};render();const r=$('libRoot');if(r&&r.scrollIntoView&&p!=='home')window.scrollTo({top:0})}

function pHome(){
 const l=st(),cn=counts(),all=T().length,day=today();
 const head=`<div class="lhall px"><div class="lhead"><div><h1 class="vh">${esc(u('title'))}</h1><p class="muted">${esc(u('sub'))}</p></div><button class="ghost px lset" data-act="set" aria-label="${esc(u('settings'))}">⚙</button></div></div>`;
 const tip=l.tips&&!tipOff?bubble(crewOf(day),c(TIPS[day%TIPS.length])):'';
 const sel=(k,opts,cur)=>`<select data-f="${k}" aria-label="${esc(opts[0][1])}">${opts.map(([v,n])=>`<option value="${v}"${String(cur)===String(v)?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
 const filt=`<div class="lsearch"><input id="lq" type="search" autocomplete="off" placeholder="${esc(u('search'))}" value="${esc(Q.q)}" aria-label="${esc(u('search'))}"><div class="lfil">${sel('lv',[['',u('allLv')],[1,'Beginner'],[2,'Intermediate'],[3,'Advanced']],Q.lv)}${sel('cat',[['',u('allCat')],...LIB.cats.map(x=>[x.id,c(x.n)])],Q.cat)}${sel('st',[['',u('allSt')],['new',u('st_new')],['learn',u('st_learn')],['sure',u('st_sure')],['due',u('st_due')],['fav',u('st_fav')]],Q.st)}</div></div>`;
 if(Q.q||Q.lv||Q.cat||Q.st){const r=filtered();return head+filt+`<p class="muted lcount">${esc(u('found',{n:r.length}))}</p>`+(r.length?`<div class="lres">${r.slice(0,120).map(resRow).join('')}</div>`:`<p class="lempty px">${esc(u('none'))}</p>`)}
 const tiles=`<div class="ltiles">${[['learned',cn.sure,'var(--ok)'],['unsure',cn.learn,'var(--gold)'],['dueL',cn.due,'#5ddcff'],['disc',`${l.seen.length}/${all}`,'var(--ice)']].map(([k,v,col])=>`<button class="ltile px" data-act="stats"><b style="color:${col}">${v}</b><span>${esc(u(k))}</span></button>`).join('')}</div>`;
 const rev=`<div class="card px lrev"><div><h2>${esc(u('reviewT'))}</h2><p class="muted">${esc(cn.due?u('reviewD',{n:cn.due}):u('reviewNone'))}</p></div><div class="btns"><button class="btn" data-act="review">${esc(u('reviewGo'))}</button><button class="ghost px" data-act="setup">${esc(u('own'))}</button><button class="ghost px" data-act="stats">${esc(u('stats'))}</button></div></div>`;
 const mt=missionTerms();
 const mis=mt?`<section class="lsec"><h2 class="sh">${esc(u('mission'))}</h2><p class="muted">${esc(u('missionD',{l:c(mt.ls.t)}))}</p>${chips(mt.ids.slice(0,8).map(byId))}</section>`:'';
 const recent=[];for(let i=l.h.length-1;i>=0&&recent.length<8;i--){const id=l.h[i].id;if(!recent.includes(id)&&byId(id))recent.push(id)}
 const recS=recommend(mt?mt.ids:[]);
 const sec=(k,list,empty)=>`<section class="lsec"><h2 class="sh">${esc(u(k))}</h2>${list.length?chips(list.map(byId)):`<p class="muted">${esc(empty||'')}</p>`}</section>`;
 const grid=shelfHtml();
 return head+tip+filt+tiles+rev+mis+sec('rec',recS)+(recent.length?sec('recent',recent):'')+sec('favs',l.fav.filter(byId),u('favNone'))+grid;
}
function resRow(t){return `<button class="lrow px" data-t="${t.id}" style="--c:${LIB.cat(t.cat).col}">${dot(t.id)}<span class="lrn"><b>${esc(t.en)}</b>${lang()!=='en'&&t.de!==t.en?` <small>· ${esc(t.de)}</small>`:''}<em>${esc(c(t.def))}</em></span><span class="lrm">${lvTag(t.lv)}<small>${esc(catName(t.cat))}</small></span></button>`}
const catIc=x=>window.LibArt&&LibArt.icon(x.id,x.col)||esc(x.ic);
function catCard(x){const list=T().filter(t=>t.cat===x.id),cn=counts(list);return `<button class="lcat px" data-cat="${x.id}" style="--c:${x.col}"><span class="lci">${catIc(x)}</span><b>${esc(c(x.n))}</b><small>${esc(u('terms',{n:list.length}))}</small>${bar(cn.sure,list.length,x.col)}</button>`}
function recommend(skip){
 const l=st(),out=[],add=id=>{if(id&&byId(id)&&!out.includes(id)&&!skip.includes(id)&&status(id)!=='sure')out.push(id)};
 for(let i=l.h.length-1;i>=0&&out.length<4;i--){const t=byId(l.h[i].id);if(t)for(const r of t.rel||[])if(!l.seen.includes(r))add(r)}
 const S=A.getState(),co=S.course,pref={py:'prog',js2:'prog',js:'prog',sql:'db',sql2:'db',git:'sw',algo:'prog',secfund:'sec',hw:'hw',digfund:'cs',html:'sw',css:'sw'}[co];
 const fresh=T().filter(t=>!l.seen.includes(t.id)).sort((a,b)=>a.lv-b.lv||((b.cat===pref)-(a.cat===pref)));
 for(const t of fresh){if(out.length>=8)break;add(t.id)}
 return out;
}

function pCat(id){
 const x=LIB.cat(id),list=T().filter(t=>t.cat===id),cn=counts(list),l=st();
 const crumb=`<nav class="crumb"><button data-act="home">${esc(u('home'))}</button> › <span>${esc(c(x.n))}</span></nav>`;
 const cr=crewOf(LIB.cats.indexOf(x));
 const head=`<div class="card px lchead" style="--c:${x.col}"><span class="lci big">${catIc(x)}</span><div><h1 class="vh">${esc(c(x.n))}</h1><p class="muted">${esc(u('terms',{n:list.length}))} · ${cn.sure} ${esc(u('st_sure'))} · ${cn.learn} ${esc(u('st_learn'))}</p>${bar(cn.sure,list.length,x.col)}</div><div class="btns"><button class="btn" data-act="catfc">${esc(u('learnCat'))}</button><button class="ghost px" data-act="catq">${esc(u('quizCat'))}</button></div></div>`;
 const pt=l.tips&&!tipOff?`<div class="lpoint">${bubble(cr,lang()==='de'?`Hier lagern ${list.length} Begriffe zu ${c(x.n)}. Fang mit den Beginner-Karten an!`:`This wing holds ${list.length} terms on ${c(x.n)}. Start with the beginner cards!`)}</div>`:'';
 const subs=x.sub.map(s=>{const ts=list.filter(t=>t.sub===s.id).sort((a,b)=>a.lv-b.lv);return ts.length?`<section class="lsec"><h2 class="sh">${esc(c(s.n))}</h2>${chips(ts)}</section>`:''}).join('');
 return crumb+head+pt+subs;
}

/* ---------- Buch-Animationen und Geräusche ---------- */
let AC=null;
function bookSnd(kind){
 const S=A.getState();if(!S||!S.sound)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const n=AC.currentTime,sr=AC.sampleRate;
  const noise=(dur)=>{const b=AC.createBuffer(1,Math.ceil(sr*dur),sr),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=b;return s};
  // Papier-Rascheln: gefiltertes Rauschen mit Frequenz-Sweep
  const swish=(t0,dur,f0,f1,vol)=>{const s=noise(dur),bp=AC.createBiquadFilter(),g=AC.createGain();bp.type='bandpass';bp.Q.value=.9;bp.frequency.setValueAtTime(f0,t0);bp.frequency.exponentialRampToValueAtTime(f1,t0+dur);
   g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+dur*.25);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(bp);bp.connect(g);g.connect(AC.destination);s.start(t0);s.stop(t0+dur)};
  // Seite legt sich ab: kurzer weicher Klaps
  const tap=(t0,vol,f)=>{const s=noise(.07),lp=AC.createBiquadFilter(),g=AC.createGain();lp.type='lowpass';lp.frequency.value=f||900;g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.07);s.connect(lp);lp.connect(g);g.connect(AC.destination);s.start(t0);s.stop(t0+.07)};
  if(kind==='open'){
   const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(110,n+.05);o.frequency.exponentialRampToValueAtTime(45,n+.25);g.gain.setValueAtTime(.0001,n+.05);g.gain.exponentialRampToValueAtTime(.35,n+.07);g.gain.exponentialRampToValueAtTime(.0001,n+.3);o.connect(g);g.connect(AC.destination);o.start(n+.05);o.stop(n+.32);
   swish(n+.2,.55,700,2600,.22);tap(n+.75,.3,500);
  }else if(kind==='card'){swish(n,.18,3200,1200,.16);tap(n+.16,.14,1200)}
  else{swish(n,.32,2400,700,.25);swish(n+.05,.2,4200,1800,.08);tap(n+.3,.22)}
 }catch(e){}
}
function openBook(cid,el){
 const fromShelf=el&&el.classList.contains('lbook'),tab=el&&el.classList.contains('lbtab');
 if(A.calm()){bookSnd(fromShelf||tab?'open':'page');go('cat',cid);return}
 if(fromShelf){bookSnd('open');el.classList.add('lpull');setTimeout(()=>{V={p:'cat',a:cid,open:1};render();V.open=0;window.scrollTo({top:0})},260);return}
 if(tab){bookSnd('open');V={p:'cat',a:cid,open:1};render();V.open=0;return}
 const cur=V.p==='cat'&&V.a===cid&&V.t;
 if(cur){turn(()=>{V={p:'cat',a:cid};render()},true);return}
 go('cat',cid);
}
function visPage(){const all=[...document.querySelectorAll('.lbk .lpg')].filter(p=>p.offsetParent);return all.length>1?all[1]:all[0]}
function turn(fn,back){
 const bk=document.querySelector('.lbk'),pg=visPage();
 if(!bk||!pg||A.calm()){bookSnd('page');fn();return}
 const br=bk.getBoundingClientRect(),pr=pg.getBoundingClientRect(),st=pg.scrollTop;
 const ov=pg.cloneNode(true);ov.removeAttribute('id');ov.classList.add('lturn');if(back)ov.classList.add('back');ov.setAttribute('aria-hidden','true');
 Object.assign(ov.style,{left:(pr.left-br.left)+'px',top:(pr.top-br.top)+'px',width:pr.width+'px',height:pr.height+'px',maxHeight:'none'});
 bookSnd('page');fn();
 const nb=document.querySelector('.lbk');if(!nb)return;nb.appendChild(ov);ov.scrollTop=st;
 ov.addEventListener('animationend',e=>{if(e.target===ov)ov.remove()});setTimeout(()=>ov.remove(),900);
}
function turnTo(t,el){
 const inBook=V.p==='cat'&&V.a===t.cat&&!!document.querySelector('.lbk');
 if(!inBook){V={p:'cat',a:t.cat,t:t.id,open:document.querySelector('.lbk')?1:0};if(V.open)bookSnd('open');render();V.open=0;window.scrollTo({top:0});return}
 const all=[...document.querySelectorAll('.lbk .lpl [data-t]')].map(x=>x.dataset.t),from=all.indexOf(V.t),to=all.indexOf(t.id);
 const back=from>=0&&to>=0&&to<from;
 turn(()=>{V={p:'cat',a:t.cat,t:t.id};render()},back);
 const pg=document.querySelector('.lbk .lpr');
 if(pg&&el&&!el.closest('.lpr')&&pg.getBoundingClientRect().top<70)window.scrollTo({top:Math.max(0,pg.getBoundingClientRect().top+scrollY-90)});
}

/* ---------- Bücher: jedes Thema ist ein Buch, jede Unterkategorie ein Kapitel ---------- */
let SHELF_IN=false;
function shelfHtml(){
 const books=LIB.cats.map((x,i)=>{const list=T().filter(t=>t.cat===x.id),cn=counts(list),pc=list.length?Math.round(cn.sure/list.length*100):0;
  return `<button class="lbook" data-cat="${x.id}" style="--i:${i};--c:${x.col};--h:${[0,6,2,8,4,1,7,3,5][i]}" aria-label="${esc(c(x.n))}, ${esc(u('terms',{n:list.length}))}">
   <span class="lbcov"><span class="lbic">${catIc(x)}</span><b lang="${lang()}">${esc(c(x.n))}</b><small>${esc(u('terms',{n:list.length}))}</small><i class="lbpc"><i style="width:${pc}%"></i></i></span></button>`}).join('');
 const anim=!SHELF_IN&&!A.calm();SHELF_IN=true;
 return `<section class="lsec lnop"><h2 class="sh">${esc(u('shelf'))}</h2><p class="muted">${esc(u('shelfD'))}</p><div class="lshelf${anim?' lin':''}">${books}</div></section>`;
}
function pBook(cid,tid){
 const x=LIB.cat(cid);if(!x)return pHome();
 const list=T().filter(t=>t.cat===cid),cn=counts(list),l=st();
 const t=tid&&byId(tid);
 const crumb=`<nav class="crumb"><button data-act="home">${esc(u('home'))}</button> › <button data-cat="${x.id}">${esc(c(x.n))}</button>${t?` › <span>${esc(t.en)}</span>`:''}</nav>`;
 let n=0;
 const chapters=x.sub.map(s=>{const ts=list.filter(q=>q.sub===s.id).sort((a,b)=>a.lv-b.lv||a.en.localeCompare(b.en));if(!ts.length)return '';n++;
  return `<li class="lbch"><h3><span>${esc(u('chap'))} ${n}</span> ${esc(c(s.n))}</h3><ul>${ts.map(q=>`<li><button class="lbt${t&&q.id===t.id?' on':''}" data-t="${q.id}"${t&&q.id===t.id?' aria-current="true"':''}>${dot(q.id)}<span>${esc(q.en)}</span>${lang()!=='en'&&q.de!==q.en?`<small>${esc(q.de)}</small>`:''}</button></li>`).join('')}</ul></li>`}).join('');
 const left=`<div class="lpg lpl"><header class="lpgh"><span class="lbic big">${catIc(x)}</span><div><h2>${esc(c(x.n))}</h2><p>${esc(u('terms',{n:list.length}))} · ${cn.sure} ${esc(u('st_sure'))} · ${cn.learn} ${esc(u('st_learn'))}</p></div></header>
  <div class="lbbtn"><button class="btn" data-act="catfc">${esc(u('learnCat'))}</button><button class="ghost px" data-act="catq">${esc(u('quizCat'))}</button></div>
  <h3 class="lbtoc">${esc(u('toc'))}</h3><ol class="lbchs">${chapters}</ol></div>`;
 let right;
 if(t){
  let fresh=false;if(!l.seen.includes(t.id)){l.seen.push(t.id);A.save();fresh=true}
  const all=x.sub.flatMap(s=>list.filter(q=>q.sub===s.id).sort((a,b)=>a.lv-b.lv||a.en.localeCompare(b.en)));const i=all.findIndex(q=>q.id===t.id);
  const prev=all[i-1],next=all[i+1];
  const sec=(k,v)=>v?`<section class="lpf"><h4>${esc(u(k))}</h4><p>${esc(v)}</p></section>`:'';
  const alt=[...(t.ab||[]),...(t.syn||[])];const les=(lessonIndex().by[t.id]||[]).slice(0,4);const fav=isFav(t.id);
  right=`<div class="lpg lpr"><button class="lbback" data-cat="${x.id}">‹ ${esc(u('toc'))}</button>
   <p class="lpk">${esc(subName(t))} ${lvTag(t.lv)}</p><h2 class="lpt">“${esc(t.en)}”</h2><p class="lpde">${esc(u('deL'))}: <b>${esc(t.de)}</b></p>
   <div class="lpmeta"><span>${dot(t.id)} ${esc(u('st_'+status(t.id)))}</span><button class="lbfav" data-fav="${t.id}" aria-pressed="${fav}">${fav?'★ '+esc(u('unfav')):'☆ '+esc(u('fav'))}</button></div>
   ${alt.length?`<p class="lpalt">${esc(u('syn'))}: ${esc(alt.join(', '))}</p>`:''}
   <div class="lnote"><h4>${esc(u('def'))}</h4><p>${esc(c(t.def))}</p></div>
   ${sec('exp',c(t.exp))}
   <section class="lpf"><h4>${esc(u('ex'))}</h4><p>${esc(c(t.ex))}</p>${t.code?`<pre class="code">${esc(c(t.code))}</pre>`:''}</section>
   ${sec('app',c(t.app))}${t.vs?`<section class="lpf lpvs"><h4>${esc(u('vs'))}</h4><p>${esc(c(t.vs))}</p></section>`:''}
   ${(t.rel||[]).length?`<section class="lpf"><h4>${esc(u('rel'))}</h4><p class="lprel">${t.rel.map(byId).filter(Boolean).map(r=>`<button class="lbt" data-t="${r.id}">${dot(r.id)}<span>${esc(r.en)}</span></button>`).join('')}</p></section>`:''}
   ${les.length?`<section class="lpf"><h4>${esc(u('inLessons'))}</h4><p>${les.map(o=>esc(c(o.co.name)+' · '+c(o.ls.t))).join('<br>')}</p></section>`:''}
   <div class="lbbtn"><button class="btn" data-pr="${t.id}">${esc(u('practice'))}</button></div>
   <nav class="lpnav">${prev?`<button class="lbt" data-t="${prev.id}" data-flip="1">‹ ${esc(prev.en)}</button>`:'<span></span>'}${next?`<button class="lbt" data-t="${next.id}" data-flip="1">${esc(next.en)} ›</button>`:'<span></span>'}</nav>
   ${fresh?`<div class="ldisc" role="status"><span>✦</span> ${esc(u('newFound'))}: <b>${esc(t.en)}</b></div>`:''}</div>`;
 }else{
  const cr=crewOf(LIB.cats.indexOf(x));
  const first=x.sub.map(s=>list.filter(q=>q.sub===s.id).sort((a,b)=>a.lv-b.lv)[0]).find(Boolean);
  right=`<div class="lpg lpr lpintro">${l.tips&&!tipOff?bubble(cr,lang()==='de'?`Willkommen im Buch „${c(x.n)}“! ${list.length} Begriffe in ${n} Kapiteln. Tippe links auf einen Begriff.`:`Welcome to the book “${c(x.n)}”! ${list.length} terms in ${n} chapters. Tap a term on the left.`):''}
   <div class="lnote"><h4>${esc(u('progress'))}</h4><p>${cn.sure} / ${list.length} ${esc(u('st_sure'))}</p>${bar(cn.sure,list.length,x.col)}<p>${cn.due} ${esc(u('dueL'))}</p></div>
   ${first?`<div class="lbbtn"><button class="btn" data-t="${first.id}">${esc(u('startRead'))}: ${esc(first.en)}</button></div>`:''}</div>`;
 }
 const tabs=`<nav class="lbtabs" aria-label="${esc(u('shelf'))}">${LIB.cats.map(y=>`<button class="lbtab${y.id===cid?' on':''}" data-cat="${y.id}" style="--c:${y.col}" title="${esc(c(y.n))}" aria-label="${esc(c(y.n))}"${y.id===cid?' aria-current="true"':''}>${catIc(y)}</button>`).join('')}</nav>`;
 const cov=V.open&&!A.calm()?`<div class="lcov" aria-hidden="true"><span class="lbic">${catIc(x)}</span><b>${esc(c(x.n))}</b></div>`:'';
 return crumb+`<div class="lbkw"><div class="lbk${t?' has-t':''}${cov?' lopen':''}" style="--c:${x.col}">${left}<div class="lbind" aria-hidden="true"></div>${right}${cov}</div>${tabs}</div>`;
}

function pTerm(id){
 const t=byId(id);if(!t)return pHome();
 const x=LIB.cat(t.cat),l=st();
 let fresh=false;if(!l.seen.includes(id)){l.seen.push(id);A.save();fresh=true}
 const crumb=`<nav class="crumb"><button data-act="home">${esc(u('home'))}</button> › <button data-cat="${x.id}">${esc(c(x.n))}</button> › <span>${esc(subName(t))}</span></nav>`;
 const les=(lessonIndex().by[id]||[]).slice(0,4);
 return crumb+termCard(t,true)+(les.length?`<section class="lsec"><h2 class="sh">${esc(u('inLessons'))}</h2><div class="lchips">${les.map(o=>`<span class="lles px" style="--c:${o.co.c||'var(--ice)'}">${esc(c(o.co.name))} · ${esc(c(o.ls.t))}</span>`).join('')}</div></section>`:'')+
  (fresh?`<div class="ldisc" role="status"><span>✦</span> ${esc(u('newFound'))}: <b>${esc(t.en)}</b></div>`:'');
}
function termCard(t,full){
 const x=LIB.cat(t.cat),fav=isFav(t.id);
 const sec=(k,v,cls='')=>v?`<section class="lfield ${cls}"><h3>${esc(u(k))}</h3><p>${esc(v)}</p></section>`:'';
 const alt=[...(t.ab||[]),...(t.syn||[])];
 return `<article class="lcard px" style="--c:${x.col}">
 <header class="lch"><div><p class="kind">${esc(catName(t.cat))} · ${esc(subName(t))}</p><h2 class="lterm">${esc(t.en)}</h2><p class="lde"><span>${esc(u('deL'))}:</span> ${esc(t.de)}</p></div>
 <div class="lcm">${lvTag(t.lv)}<span class="lsts">${dot(t.id)} ${esc(u('st_'+status(t.id)))}</span><button class="ghost px lfav" data-fav="${t.id}" aria-pressed="${fav}">${fav?'★ '+esc(u('unfav')):'☆ '+esc(u('fav'))}</button></div></header>
 ${alt.length?`<p class="muted lalt">${esc(u('syn'))}: ${esc(alt.join(', '))}</p>`:''}
 ${sec('def',c(t.def),'ldef')}${full?sec('exp',c(t.exp)):''}
 ${full||t.code?`<section class="lfield"><h3>${esc(u('ex'))}</h3><p>${esc(c(t.ex))}</p>${t.code?`<pre class="code">${esc(c(t.code))}</pre>`:''}</section>`:''}
 ${full?sec('app',c(t.app)):''}${t.vs&&full?sec('vs',c(t.vs),'lvs'):''}
 ${full&&(t.rel||[]).length?`<section class="lfield"><h3>${esc(u('rel'))}</h3>${chips(t.rel.map(byId).filter(Boolean))}</section>`:''}
 ${full?`<div class="btns lcb"><button class="btn" data-pr="${t.id}">${esc(u('practice'))}</button></div>`:''}
 </article>`;
}

/* ---------- Training ---------- */
let SET={sc:'due',md:'mix',cat:'',lv:'',n:10};
function pSetup(){
 const crumb=`<nav class="crumb"><button data-act="home">${esc(u('home'))}</button> › <span>${esc(u('setupT'))}</span></nav>`;
 const seg=(k,opts)=>`<div class="seg lseg" role="group">${opts.map(([v,n,d])=>`<button class="px" data-set="${k}" data-v="${v}" aria-pressed="${String(SET[k])===String(v)}"><b>${esc(n)}</b>${d?`<small>${esc(d)}</small>`:''}</button>`).join('')}</div>`;
 const sel=(k,opts)=>`<select data-setsel="${k}">${opts.map(([v,n])=>`<option value="${v}"${String(SET[k])===String(v)?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
 return crumb+`<div class="card px lsetup"><h1 class="vh">${esc(u('setupT'))}</h1>
 <h3>${esc(u('scope'))}</h3>${seg('sc',[['due',u('sc_due')],['all',u('sc_all')],['learn',u('sc_learn')],['new',u('sc_new')],['fav',u('sc_fav')]])}
 <div class="lfil">${sel('cat',[['',u('allCat')],...LIB.cats.map(x=>[x.id,c(x.n)])])}${sel('lv',[['',u('allLv')],[1,'Beginner'],[2,'Intermediate'],[3,'Advanced']])}${sel('n',[[5,'5'],[10,'10'],[20,'20']])}</div>
 <h3>${esc(u('mode'))}</h3>${seg('md',[['mix',u('md_mix'),u('md_mixD')],['fc',u('md_fc'),u('md_fcD')],['mc',u('md_mc'),u('md_mcD')],['def',u('md_def'),u('md_defD')],['rec',u('md_rec'),u('md_recD')],['pr',u('md_pr'),u('md_prD')]])}
 <p id="lsErr" class="muted" hidden>${esc(u('emptyScope'))}</p>
 <div class="btns"><button class="btn" data-act="go">${esc(u('start'))}</button></div></div>`;
}
function pickTerms(sc,cat,lv,n){
 let list=T().filter(t=>(!cat||t.cat===cat)&&(!lv||t.lv===+lv));
 const m=st().m;
 if(sc==='fav')list=list.filter(t=>isFav(t.id));else if(sc==='learn')list=list.filter(t=>status(t.id)==='learn');else if(sc==='new')list=list.filter(t=>status(t.id)==='new');
 if(sc==='due'){const due=list.filter(t=>isDue(t.id)).sort((a,b)=>m[a.id].d-m[b.id].d||m[a.id].b-m[b.id].b);const rest=shuf(list.filter(t=>!isDue(t.id))).sort((a,b)=>(status(a.id)==='learn'?0:status(a.id)==='new'?1:2)-(status(b.id)==='learn'?0:status(b.id)==='new'?1:2)||a.lv-b.lv);list=[...due,...rest]}
 else list=shuf(list);
 return list.slice(0,n);
}
function modeFor(t,md){
 if(md!=='mix')return md==='pr'&&!t.pr?'def':md;
 const b=(st().m[t.id]||{b:-1}).b;
 return b<0?'fc':b===0?'mc':b===1?'def':b===2?(t.pr?'pr':'mc'):b===3?'def':'rec';
}
function startSes(terms,md,title){
 if(!terms.length){const e=$('lsErr');if(e)e.hidden=false;return}
 SES={items:terms.map(t=>({id:t.id,md:modeFor(t,md)})),i:0,ok:0,res:[],requeue:new Set(),md,title,ans:null};
 go('ses');
}
function distract(t,n,hard){
 const pool=[],add=x=>{if(x&&x.id!==t.id&&!pool.includes(x))pool.push(x)};
 const same=shuf(T().filter(x=>x.cat===t.cat&&x.id!==t.id));
 if(hard){(t.rel||[]).map(byId).forEach(add);same.filter(x=>x.sub===t.sub).forEach(add)}
 same.forEach(add);shuf(T()).forEach(add);
 return (hard?pool:shuf(pool.slice(0,Math.max(n*2,6)))).slice(0,n);
}
function mask(text,t){let s=text;for(const n of [t.en,t.de,...(t.syn||[]),...(t.ab||[])].filter(x=>x&&x.length>1).sort((a,b)=>b.length-a.length))s=s.replace(new RegExp('(?<![\\p{L}\\p{N}])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:e|en|n|s|es)?(?![\\p{L}\\p{N}])','giu'),'▢▢▢');return s}
function build(it){
 const t=byId(it.id),b=(st().m[t.id]||{b:0}).b,hard=b>=2;
 if(it.md==='mc')it.opts=shuf([t,...distract(t,3,hard)]);
 if(it.md==='def'){it.typed=b>=4;it.opts=shuf([t,...distract(t,3,hard)])}
 if(it.md==='pr')it.opts=shuf([t,...distract(t,3,true)]);
}
function pSes(){
 const s=SES;if(!s)return pHome();
 if(s.i>=s.items.length)return pDone();
 const it=s.items[s.i],t=byId(it.id);if(!it.opts&&it.md!=='fc'&&it.md!=='rec')build(it);
 const x=LIB.cat(t.cat),N=s.items.length;
 const top=`<div class="lstop"><button class="ghost px" data-act="quit">✕ ${esc(u('quit'))}</button><div class="lprog"><i style="width:${Math.round(s.i/N*100)}%"></i></div><span class="muted">${s.i+1}/${N}</span></div>`;
 const kind=`<p class="kind" style="--c:${x.col}">&gt; ${esc(u('md_'+it.md))} · ${esc(catName(t.cat))} ${lvTag(t.lv)}</p>`;
 let body='';
 if(it.md==='fc'){
  body=`<div class="lflip${s.ans?' on':''}"><div class="lface px front"><h2 class="lterm">${esc(t.en)}</h2><p class="lde">${esc(u('deL'))}: ${esc(t.de)}</p>${s.ans?'':`<button class="btn" data-act="flip">${esc(u('flip'))}</button>`}</div>
  ${s.ans?`<div class="lface px back"><p class="ldefb">${esc(c(t.def))}</p><p class="muted">${esc(c(t.exp))}</p>${t.code?`<pre class="code">${esc(c(t.code))}</pre>`:''}<div class="btns"><button class="ghost px red2" data-fc="0">${esc(u('notyet'))}</button><button class="btn" data-fc="1">${esc(u('know'))}</button><button class="ghost px lfav" data-fav="${t.id}" aria-pressed="${isFav(t.id)}">${isFav(t.id)?'★':'☆'}</button></div></div>`:''}</div>`;
 }else if(it.md==='mc'){
  body=`<h2 class="lq">${esc(u('qMc',{t:t.en}))}</h2>${t.de!==t.en&&lang()!=='en'?`<p class="muted">${esc(u('deL'))}: ${esc(t.de)}</p>`:''}<div class="lopts">${it.opts.map((o,i)=>optBtn(i,mask(c(o.def),o),it,o.id===t.id)).join('')}</div>${feedback(it,t)}`;
 }else if(it.md==='def'){
  body=`<h2 class="lq">${esc(u(it.typed?'qDefT':'qDef'))}</h2><blockquote class="lbq px">${esc(mask(c(t.def),t))}</blockquote>`+
   (it.typed?`<div class="ltype"><input id="lti" autocomplete="off" placeholder="${esc(u('typePh'))}" ${s.ans?'disabled':''} value="${esc(s.ans?s.ans.v:'')}"><button class="btn" data-act="tcheck" ${s.ans?'hidden':''}>${esc(u('check'))}</button></div>`
   :`<div class="lopts">${it.opts.map((o,i)=>optBtn(i,o.en+(lang()!=='en'&&o.de!==o.en?' · '+o.de:''),it,o.id===t.id)).join('')}</div>`)+feedback(it,t);
 }else if(it.md==='pr'){
  body=`<h2 class="lq">${esc(u('qPr'))}</h2><blockquote class="lbq px">${esc(mask(c(t.pr),t))}</blockquote>${t.prc?`<pre class="code">${esc(c(t.prc))}</pre>`:''}<div class="lopts">${it.opts.map((o,i)=>optBtn(i,o.en+(lang()!=='en'&&o.de!==o.en?' · '+o.de:''),it,o.id===t.id)).join('')}</div>${feedback(it,t)}`;
 }else if(it.md==='rec'){
  body=`<h2 class="lq">${esc(u('qRec',{t:t.en}))}</h2>${lang()!=='en'?`<p class="muted">${esc(u('deL'))}: ${esc(t.de)}</p>`:''}<textarea id="lra" rows="4" placeholder="${esc(u('recPh'))}" ${s.ans?'disabled':''}>${esc(s.ans?s.ans.v:'')}</textarea><p class="note">${esc(u('recNote'))}</p>`+
   (s.ans?recFb(it,t):`<div class="btns"><button class="ghost px" data-act="rdunno">${esc(u('dunno'))}</button><button class="btn" data-act="rcheck">${esc(u('check'))}</button></div>`);
 }
 return top+`<div class="card px lses" style="--c:${x.col}">${kind}${body}</div>`;
}
function optBtn(i,label,it,isRight){const a=SES.ans;let cls='';if(a){if(isRight)cls=' ok';else if(a.v===i)cls=' bad'}return `<button class="opt px lopt${cls}" data-o="${i}" ${a?'disabled':''}>${esc(label)}</button>`}
function feedback(it,t){
 const a=SES.ans;if(!a)return '';
 let h=`<div class="lfb ${a.ok?'ok':'bad'}"><b>${esc(a.ok?u('right'):u('wrong'))}</b>`;
 if(!a.ok){if(it.opts&&a.v!=null&&it.opts[a.v]){const o=it.opts[a.v];h+=`<p>${esc(it.md==='mc'?u('yourPick',{t:o.en}):o.en+': '+c(o.def))}</p>`}h+=`<p>${esc(u('correctIs',{t:t.en+(lang()!=='en'&&t.de!==t.en?' ('+t.de+')':'')}))}</p>`}
 h+=`<p class="muted">${esc(it.md==='mc'||it.md==='def'?c(t.exp):c(t.def))}</p><div class="btns"><button class="ghost px" data-t="${t.id}" data-peek="1">${esc(u('open'))}</button><button class="btn" data-act="next">${esc(u('next'))}</button></div></div>`;
 return h;
}
function recScore(t,text){
 const groups=c(t.kw).split(';').map(g=>g.split('|').map(w=>norm(w)).filter(Boolean)).filter(g=>g.length);
 const a=' '+norm(text)+' ';const hit=groups.map(g=>g.some(w=>a.includes(w)));
 const need=Math.max(1,Math.round(groups.length*.6));const n=hit.filter(Boolean).length;
 const word=w=>{const i=a.indexOf(w);let s=i,e=i+w.length;while(s>0&&a[s-1]!==' ')s--;while(e<a.length&&a[e]!==' ')e++;return a.slice(s,e).trim()};
 const found=[],miss=[];groups.forEach((g,i)=>{if(hit[i])found.push(word(g.find(w=>a.includes(w))));else miss.push(g[0]+'…')});
 return{ok:n>=need&&text.trim().length>=8,found:[...new Set(found)],miss};
}
function recFb(it,t){
 const a=SES.ans,r=a.r;
 return `<div class="lfb ${a.ok?'ok':'bad'}"><b>${esc(a.ok?u('right'):u('wrong'))}</b><p>${esc(a.ok?u('recOk'):u('recLow'))}</p>
 ${r.found.length?`<p><span class="muted">${esc(u('recFound'))}:</span> ${r.found.map(w=>`<span class="lkw ok">✓ ${esc(w)}</span>`).join(' ')}</p>`:''}
 ${r.miss.length?`<p><span class="muted">${esc(u('recMiss'))}:</span> ${r.miss.map(w=>`<span class="lkw">${esc(w)}</span>`).join(' ')}</p>`:''}
 <p><span class="muted">${esc(u('model'))}:</span> ${esc(c(t.def))}</p>
 <div class="btns">${!a.ok&&!a.self&&a.v.trim()?`<button class="ghost px" data-act="selfok">${esc(u('selfOk'))}</button>`:''}<button class="btn" data-act="next">${esc(u('next'))}</button></div></div>`;
}
function answer(ok,v,extra={}){
 const s=SES,it=s.items[s.i];s.ans={ok,v,...extra};
 grade(it.id,ok,it.md);
 if(ok)s.ok++;else if(!s.requeue.has(it.id)&&it.md!=='fc'){s.requeue.add(it.id);s.items.push({id:it.id,md:'fc',again:1})}
 s.res.push({id:it.id,ok});
 render();fx(ok);
}
function nextItem(){SES.i++;SES.ans=null;render();const f=$('lra')||$('lti');if(f)f.focus()}
function pDone(){
 const s=SES,cr=crewOf(s.ok);
 const first=new Map();for(const r of s.res)if(!first.has(r.id))first.set(r.id,r.ok);
 const okN=[...first.values()].filter(Boolean).length;
 return `<div class="card px ldone"><h1 class="vh">${esc(u('doneT'))}</h1>${bubble(cr,u('doneD',{a:okN,b:first.size})+'. '+u('moved'),false)}
 <div class="lchips">${[...first].map(([id,ok])=>{const t=byId(id);return `<button class="lchip px ${ok?'':'miss'}" data-t="${id}" style="--c:${ok?'var(--ok)':'var(--bad)'}">${ok?'✓':'✗'} <span>${esc(t.en)}</span></button>`}).join('')}</div>
 <div class="btns"><button class="btn" data-act="again">${esc(u('again'))}</button><button class="ghost px" data-act="home">${esc(u('toLib'))}</button></div></div>`;
}
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function typedOk(t,v){const a=norm(v);if(!a)return false;return [t.en,t.de,...(t.syn||[]),...(t.ab||[])].map(norm).some(n=>n===a||(n.length>=6&&lev(n,a)<=1))}

function pStats(){
 const l=st(),cn=counts(),all=T().length,d0=today();
 const crumb=`<nav class="crumb"><button data-act="home">${esc(u('home'))}</button> › <span>${esc(u('statsT'))}</span></nav>`;
 const tiles=`<div class="ltiles">${[['learned',cn.sure,'var(--ok)'],['unsure',cn.learn,'var(--gold)'],['dueL',cn.due,'#5ddcff'],['disc',`${l.seen.length}/${all}`,'var(--ice)']].map(([k,v,col])=>`<div class="ltile px"><b style="color:${col}">${v}</b><span>${esc(u(k))}</span></div>`).join('')}</div>`;
 const cats=`<div class="card px"><h2>${esc(u('perCat'))}</h2>${LIB.cats.map(x=>{const list=T().filter(t=>t.cat===x.id),k=counts(list);return `<button class="lcrow" data-cat="${x.id}"><span>${esc(c(x.n))}</span><span class="muted">${k.sure}/${list.length}</span><div class="lbar stack"><i style="width:${list.length?k.sure/list.length*100:0}%;background:${x.col}"></i><i style="width:${list.length?k.learn/list.length*100:0}%;background:${x.col};opacity:.4"></i></div></button>`}).join('')}<p class="muted lleg"><i style="background:var(--ice)"></i> ${esc(u('st_sure'))} <i style="background:var(--ice);opacity:.4"></i> ${esc(u('st_learn'))}</p></div>`;
 const days=[...Array(14)].map((_,i)=>d0-13+i),per=days.map(d=>l.h.filter(h=>Math.floor((h.t-new Date(h.t).getTimezoneOffset()*6e4)/864e5)===d));
 const mx=Math.max(1,...per.map(p=>p.length));
 const chart=`<div class="lhist" role="img" aria-label="${esc(u('last14'))}">${per.map((p,i)=>{const ok=p.filter(h=>h.ok).length;const dt=new Date((days[i])*864e5);return `<div class="lday" title="${dt.getUTCDate()}.${dt.getUTCMonth()+1}.: ${esc(u('answers',{n:p.length}))}"><i style="height:${p.length/mx*100}%"><em style="height:${p.length?ok/p.length*100:0}%"></em></i><small>${dt.getUTCDate()}</small></div>`}).join('')}</div>`;
 const list=l.h.slice(-15).reverse().map(h=>{const t=byId(h.id);if(!t)return '';const d=new Date(h.t);return `<button class="lhrow" data-t="${h.id}"><span>${h.ok?'✓':'✗'}</span><b>${esc(t.en)}</b><small>${esc(u('md_'+h.md))}</small><small class="muted">${d.toLocaleDateString()} ${d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</small></button>`}).join('');
 return crumb+`<h1 class="vh">${esc(u('statsT'))}</h1>`+tiles+cats+`<div class="card px"><h2>${esc(u('hist'))}</h2><p class="muted">${esc(u('last14'))}</p>${chart}${list?`<div class="lhl">${list}</div>`:`<p class="muted">${esc(u('histNone'))}</p>`}</div>`;
}

/* ---------- Einstellungen ---------- */
function settings(){
 const l=st();const seg=(k,opts)=>`<div class="seg">${opts.map(([v,n])=>`<button class="px" data-ls="${k}" data-v="${v}" aria-pressed="${String(l[k])===String(v)}">${esc(n)}</button>`).join('')}</div>`;
 modal(`<h2>${esc(u('settings'))}</h2><h3>${esc(u('intro'))}</h3>${seg('intro',[[1,u('intro_full')],[0,u('intro_short')],[2,u('intro_off')]])}<h3>${esc(u('tipsL'))}</h3>${seg('tips',[[1,u('tipsOn')],[0,u('tipsOff')]])}<div class="btns"><button class="btn" data-close="1">${esc(u('close'))}</button></div>`);
}
function modal(html){
 let m=$('libModal');if(!m){m=document.createElement('div');m.id='libModal';m.className='lmod';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);
  m.addEventListener('click',onModal)}
 m.innerHTML=`<div class="lmodin card px">${html}</div>`;m.hidden=false;
 const f=m.querySelector('button');if(f)f.focus();
}
function closeModal(){const m=$('libModal');if(m)m.hidden=true}
function onModal(e){
 const m=$('libModal');
 if(e.target===m||e.target.closest('[data-close]')){closeModal();return}
 const ls=e.target.closest('[data-ls]');if(ls){st()[ls.dataset.ls]=+ls.dataset.v;A.save();if(ls.dataset.ls==='tips')tipOff=false;settings();if(V.p!=='ses')render();return}
 const f=e.target.closest('[data-fav]');if(f){toggleFav(f.dataset.fav);peek(f.dataset.fav,true);if(V.p!=='ses')render();return}
 const o=e.target.closest('[data-open]');if(o){closeModal();A.go();go('term',o.dataset.open);return}
 const t=e.target.closest('[data-t]');if(t){peek(t.dataset.t,true)}
}
async function peek(id,keep){
 await load();const t=byId(id);if(!t)return;
 const l=st();if(!l.seen.includes(id)){l.seen.push(id);A.save()}
 const inLesson=A.inLesson&&A.inLesson();
 modal(termCard(t,false)+`<p class="muted">${esc(c(t.exp))}</p>${(t.rel||[]).length?`<h3>${esc(u('rel'))}</h3>${chips(t.rel.map(byId).filter(Boolean))}`:''}<div class="btns">${inLesson?'':`<button class="ghost px" data-open="${id}">${esc(u('open'))}</button>`}<button class="btn" data-close="1">${esc(u('close'))}</button></div>`);
}

/* ---------- kleine Effekte ---------- */
function fx(ok){const el=document.querySelector('.lses');if(!el||A.calm())return;el.classList.remove('lok','lno');void el.offsetWidth;el.classList.add(ok?'lok':'lno')}

/* ---------- Ereignisse ---------- */
function onClick(e){
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.lx){tipOff=true;render();return}
 if(b.dataset.peek){peek(b.dataset.t);return}
 if(b.dataset.cat){openBook(b.dataset.cat,b);return}
 if(b.dataset.t){const t=byId(b.dataset.t);if(t)turnTo(t,b);return}
 if(b.dataset.fav){toggleFav(b.dataset.fav);render();return}
 if(b.dataset.pr){const t=byId(b.dataset.pr);SES={items:[{id:t.id,md:'mc'},{id:t.id,md:'def'},...(t.pr?[{id:t.id,md:'pr'}]:[]),{id:t.id,md:'rec'}],i:0,ok:0,res:[],requeue:new Set(['__'+t.id]),md:'one',ans:null};SES.requeue.add(t.id);go('ses');return}
 if(b.dataset.set){SET[b.dataset.set]=b.dataset.v;render();return}
 if(b.dataset.o!=null&&SES&&!SES.ans){const it=SES.items[SES.i],i=+b.dataset.o;answer(it.opts[i].id===it.id,i);return}
 if(b.dataset.fc!=null&&SES){answer(b.dataset.fc==='1',+b.dataset.fc);return}
 const a=b.dataset.act;if(!a)return;
 if(a==='home'){V={p:'home'};render();window.scrollTo({top:0})}
 else if(a==='set')settings();
 else if(a==='stats')go('stats');
 else if(a==='setup')go('setup');
 else if(a==='review'){startSes(pickTerms('due','','',10),'mix','review')}
 else if(a==='go'){startSes(pickTerms(SET.sc,SET.cat,SET.lv,+SET.n),SET.md,'own')}
 else if(a==='catfc'){startSes(pickTerms('due',V.a,'',10),'fc','cat')}
 else if(a==='catq'){startSes(pickTerms('due',V.a,'',10),'mix','cat')}
 else if(a==='quit'||a==='again'&&!SES){V={p:'home'};SES=null;render()}
 else if(a==='again'){const md=SES.md==='one'?'mix':SES.md;startSes(pickTerms('due',V.a&&V.p==='cat'?V.a:'','',10),md,'again')}
 else if(a==='flip'&&SES){bookSnd('card');SES.ans={flip:1};render()}
 else if(a==='next'){bookSnd('card');nextItem()}
 else if(a==='tcheck'){const v=($('lti')||{}).value||'';if(!v.trim())return;const it=SES.items[SES.i];answer(typedOk(byId(it.id),v),v)}
 else if(a==='rcheck'||a==='rdunno'){const v=a==='rdunno'?'':(($('lra')||{}).value||'');const it=SES.items[SES.i],r=recScore(byId(it.id),v);answer(r.ok,v,{r})}
 else if(a==='selfok'){const s=SES,it=s.items[s.i];s.ans.ok=true;s.ans.self=1;const m=st().m[it.id];if(m){m.b=Math.min(m.b+2,INT.length-1);m.c++;m.d=today()+INT[m.b];const h=st().h[st().h.length-1];if(h)h.ok=1}s.ok++;const r=s.res[s.res.length-1];if(r)r.ok=true;const k=s.items.findIndex((x,i)=>i>s.i&&x.id===it.id&&x.again);if(k>0)s.items.splice(k,1);A.save();render()}
}
function onInput(e){
 if(e.target.id==='lq'){Q.q=e.target.value;V.focus=true;render()}
}
function onChange(e){
 const f=e.target.dataset.f;if(f){Q[f]=e.target.value;render();return}
 const s=e.target.dataset.setsel;if(s){SET[s]=e.target.value;render()}
}
function onKey(e){
 if(V.p!=='ses'||!SES)return;
 if(e.key==='Enter'&&e.target.id==='lti'){e.preventDefault();const b=document.querySelector('[data-act=tcheck]');if(b&&!b.hidden)b.click();return}
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.id==='lra'){e.preventDefault();const b=document.querySelector('[data-act=rcheck]');if(b)b.click()}
}

/* ---------- Einstieg ---------- */
function enter(){SHELF_IN=false;
 if(!A)return;
 const l=st();load();
 const first=!l.visited,mode=l.intro;
 V={p:'home'};SES=null;
 if((!first&&mode===2)||A.calm()||!window.LibIntro){finish();return}
 render();
 LibIntro.play({short:!first&&mode!==1,crew:CREW,skip:u('skip'),hi:CREW.map((cr,i)=>c(cr.hi[first?0:(l.visited+i)%cr.hi.length]))}).then(finish);
 function finish(){l.visited=(l.visited||0)+1;A.save();render()}
}

/* ---------- Öffentliche Schnittstelle ---------- */
const CSS=`
#v-lib .vh{margin:0}
.lhead{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px}
.lset{min-width:46px}
.lcrew{display:flex;align-items:flex-end;gap:10px;margin:0 0 14px}
.lal{display:inline-block;width:56px;height:56px;flex:none;image-rendering:pixelated}
.lal svg{width:100%;height:100%;display:block}
.lal.wave{animation:bob 2.4s steps(6) infinite}
.lbub{position:relative;padding:10px 40px 10px 14px;display:flex;flex-direction:column;gap:2px;max-width:560px}
.lbub b{color:var(--gold);font-size:15px}
.lx{position:absolute;right:4px;top:4px;width:32px;height:32px;border:0;background:transparent;color:var(--dim);font-size:20px}
.lsearch{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}
#lq{width:100%;min-height:50px;padding:10px 14px;background:#060a1f;border:2px solid var(--line);font-size:18px}
#lq:focus{outline:none;border-color:var(--gold)}
.lfil{display:flex;flex-wrap:wrap;gap:8px}
.lfil select{min-height:44px;padding:6px 10px;background:#0a1030;border:2px solid var(--line);flex:1 1 150px}
.ltiles{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.ltile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 6px;border:0;text-align:center}
.ltile b{font:34px/1 "VT323",monospace}.ltile span{font-size:14px;color:var(--dim)}
.lrev{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
.lrev h2{margin:0 0 4px}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.lrev .btns{margin:0}
.lsec{margin:18px 0}
.lsec .sh{margin:0 0 6px}
.lchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lchip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 12px;border:0;text-align:left;--hl:var(--c)}
.lchip small{color:var(--dim);font-size:13px}
.lchip.miss span{text-decoration:underline wavy var(--bad)}
.lst{width:10px;height:10px;flex:none;display:inline-block;background:#3a4677;box-shadow:0 0 0 2px #0a1030}
.lst.st-learn{background:var(--gold)}.lst.st-sure{background:var(--ok)}.lst.due{box-shadow:0 0 0 2px #5ddcff}
.lcats{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,145px),1fr));gap:10px;margin-top:8px}
.lcat{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;border:0;text-align:left;--hl:var(--c);transition:transform .15s}
.lcat:hover{transform:translateY(-3px)}
.lcat small{color:var(--dim)}
.lbar{width:100%;height:8px;background:#1a2350;margin-top:6px;display:flex}
.lbar i{display:block;height:100%}
.lres{display:flex;flex-direction:column;gap:8px}
.lrow{display:flex;align-items:center;gap:12px;padding:10px 14px;border:0;text-align:left;--hl:var(--c)}
.lrn{flex:1;display:flex;flex-direction:column}.lrn small{color:var(--dim)}
.lrn em{font-style:normal;color:var(--dim);font-size:14px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.lrm{display:flex;flex-direction:column;align-items:flex-end;gap:4px}.lrm small{color:var(--dim);font-size:13px}
.llv{font:17px/1 "VT323",monospace;padding:2px 6px;border:1px solid currentColor;white-space:nowrap}
.llv.l1{color:var(--ok)}.llv.l2{color:var(--gold)}.llv.l3{color:var(--bad)}
.lempty{padding:16px}
.crumb{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px;color:var(--dim)}
.crumb button{background:none;border:0;color:var(--ice);text-decoration:underline;padding:6px 2px;min-height:36px}
.lchead{display:flex;flex-wrap:wrap;align-items:center;gap:16px;--hl:var(--c)}
.lchead>div:nth-child(2){flex:1 1 240px}
.lchead .btns{margin:0}
.lpoint .lcrew{margin-top:12px}
.lcard{padding:18px;--hl:var(--c);margin-bottom:14px}
.lch{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
.lterm{font-size:32px;margin:0;color:var(--c,var(--ink))}
.lde{margin:2px 0 0;font-size:17px}.lde span{color:var(--dim)}
.lcm{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.lsts{display:flex;align-items:center;gap:6px;font-size:14px;color:var(--dim)}
.lalt{margin-top:8px}
.lfield{margin-top:14px}
.lfield h3{margin:0 0 4px;font:21px "VT323",monospace;color:var(--c);text-shadow:none}
.lfield p{margin:0;line-height:1.55}
.ldef p{font-size:18px;color:#fff}
.lvs{border-left:4px solid var(--gold);padding-left:12px}
.lcb{margin-top:16px}
.lles{display:inline-block;padding:8px 12px;font-size:14px;--hl:var(--c)}
.ldisc{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:30;padding:10px 18px;background:#1a1446;border:2px solid var(--gold);box-shadow:0 0 24px rgba(255,209,102,.5);animation:ldisc 2.6s steps(10) forwards;pointer-events:none;white-space:nowrap}
.ldisc span{color:var(--gold);display:inline-block;animation:lspin 1s steps(8) 2}
@keyframes ldisc{0%{opacity:0;transform:translate(-50%,-14px) scale(.8)}12%{opacity:1;transform:translate(-50%,0) scale(1.05)}20%{transform:translate(-50%,0) scale(1)}85%{opacity:1}100%{opacity:0}}
@keyframes lspin{to{transform:rotate(360deg)}}
.lsetup h3{margin:16px 0 6px;font:21px "VT323",monospace;color:var(--ice);text-shadow:none}
.lseg{display:flex;flex-wrap:wrap;gap:8px}
.lseg button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;border:0;flex:1 1 150px}
.lseg small{color:var(--dim);font-size:13px;font-weight:400}
.lsetup .lfil{margin-top:10px}
.lstop{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.lprog{flex:1;height:12px;background:#1a2350}.lprog i{display:block;height:100%;background:var(--ok);transition:width .3s}
.lses{--hl:var(--c);padding:18px}
.lses.lok{animation:lok .5s steps(4)}.lses.lno{animation:lno .4s steps(4)}
@keyframes lok{50%{box-shadow:0 0 0 4px var(--ok),0 0 30px rgba(94,242,193,.5)}}
@keyframes lno{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.lq{margin:6px 0 8px;font-size:22px}
.lopts{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.lopt{text-align:left;padding:12px 14px;min-height:52px;border:0;line-height:1.4}
.lopt.ok{--hl:var(--ok);--panel:rgba(94,242,193,.18)}.lopt.bad{--hl:var(--bad);--panel:rgba(255,92,138,.18)}
.lbq{margin:10px 0;padding:14px 16px;font-size:18px;line-height:1.5}
.lfb{margin-top:14px;padding:12px 14px;border-left:4px solid var(--ok);background:rgba(94,242,193,.08)}
.lfb.bad{border-color:var(--bad);background:rgba(255,92,138,.08)}
.lfb>b{font-size:19px;color:var(--ok)}.lfb.bad>b{color:var(--bad)}
.lfb p{margin:6px 0 0}
.lkw{display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px dashed var(--dim);font-size:14px}
.lkw.ok{border:1px solid var(--ok);color:var(--ok)}
#lra,#lti{width:100%;padding:10px 12px;background:#060a1f;border:2px solid var(--line);font-size:17px;line-height:1.45;resize:vertical}
#lra:focus,#lti:focus{outline:none;border-color:var(--gold)}
.ltype{display:flex;gap:8px;margin-top:10px}.ltype input{flex:1}
.lflip{perspective:900px}
.lface{padding:24px 18px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.lflip.on .front{padding-bottom:8px}
.lface.back{margin-top:10px;text-align:left;align-items:stretch;animation:lflip .35s ease-out}
@keyframes lflip{from{transform:rotateX(-80deg);opacity:0}to{transform:none;opacity:1}}
.ldefb{font-size:19px;margin:0;color:#fff}
.red2{color:var(--bad)}
.ldone .lchips{margin:12px 0}
.lcrow{display:grid;grid-template-columns:1fr auto;gap:2px 10px;width:100%;padding:8px 0;background:none;border:0;text-align:left;border-bottom:1px solid rgba(127,182,255,.15)}
.lcrow .lbar{grid-column:1/-1}
.lbar.stack{margin-top:2px}
.lleg i{display:inline-block;width:12px;height:12px;vertical-align:middle;margin-left:8px}
.lhist{display:flex;align-items:flex-end;gap:4px;height:120px;margin:10px 0 14px}
.lday{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}
.lday i{width:100%;min-height:2px;background:rgba(127,182,255,.35);display:flex;flex-direction:column;justify-content:flex-end}
.lday em{display:block;width:100%;background:var(--ok)}
.lday small{font:15px "VT323",monospace;color:var(--dim)}
.lhl{display:flex;flex-direction:column}
.lhrow{display:grid;grid-template-columns:22px 1fr auto auto;gap:10px;align-items:center;padding:8px 0;background:none;border:0;border-bottom:1px solid rgba(127,182,255,.15);text-align:left}
.lhrow small{font-size:13px}
.lmod{position:fixed;inset:0;z-index:70;background:rgba(3,5,18,.78);display:flex;align-items:center;justify-content:center;padding:16px}
.lmod[hidden]{display:none}
.lmodin{width:min(640px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:18px}
.lmodin .lcard{padding:0;background:none;box-shadow:none}
.lmodin h3{font:21px "VT323",monospace;color:var(--ice);text-shadow:none;margin:14px 0 6px}
.libl{display:inline;padding:0;margin:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline dotted var(--gold) 2px;text-underline-offset:3px;cursor:help}
.libl:hover{color:var(--gold)}
@media(max-width:620px){.ltiles{grid-template-columns:repeat(2,1fr)}.lterm{font-size:26px}.lcm{align-items:flex-start}.lch{flex-direction:column}.lhrow{grid-template-columns:22px 1fr auto}.lhrow small.muted{display:none}.lrm small{display:none}}
body.calm .lal.wave{animation:none}
`;
function mount(api){
 A=api;
 const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
 const root=$('libRoot');
 if(root){root.addEventListener('click',onClick);root.addEventListener('input',onInput);root.addEventListener('change',onChange);root.addEventListener('keydown',onKey)}
 document.addEventListener('click',e=>{const b=e.target.closest('.libl');if(b){e.preventDefault();e.stopPropagation();peek(b.dataset.lib)}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('libModal');if(m&&!m.hidden)closeModal()}});
 const idle=window.requestIdleCallback||(f=>setTimeout(f,2500));
 idle(()=>load());
 if(A.getState().view==='lib')render();
}
for(const k in L)if(window.T&&window.T[k])window.T[k].lib=L[k].dock;
window.Lib={mount,render:()=>render(),enter,leave:()=>{closeModal();document.body.classList.remove('inlib');if(window.LibScene)LibScene.bg(false)},link,peek,load,ready:()=>!!(window.LIB&&LIB.terms.length),_:{search,recScore,typedOk,termsIn,grade,st,status,pickTerms,counts}};
})();
