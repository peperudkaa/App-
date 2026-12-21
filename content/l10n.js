/* Orbitcode – Lerninhalte in allen UI-Sprachen.
   Quelle bleibt courses.js / python.js / game.js (DUEL): Texte als [Deutsch, English], Code als String mit deutschen Namen.
   Pro Sprache liefert content/<code>.js ein Paket window.CT[code] = {
     T: { fnv(englischer Text): übersetzter Text },          – Erklärungen, Aufgaben, Hinweise
     W: { deutsches Wort/Phrase: Übersetzung },              – Namen und Texte in Code-Beispielen (gilt auch für Erklärtexte)
     C: { … },                                               – wie W, aber nur im Code (für mehrdeutige Wörter)
     X: { ganzer Code-String: Ersatz },
     F: [ fnv(englischer Text) ] }                       – Texte, in denen W nicht gilt (Wort ist dort echte Sprache)                     – Sonderfälle (z. B. wenn Längen oder Sortierung von Wörtern abhängen)
   apply(lang) baut daraus die Kurse in der gewählten Sprache. Deutsch = Original. */
(function(){
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const clone=o=>JSON.parse(JSON.stringify(o));
const SRC={courses:clone(window.COURSES),duel:window.GAME?clone(window.GAME.DUEL):[]};
const TEXTK=new Set(['name','sub','t','d','h','p','q','e','hint']);
const CODEK=new Set(['code','start','sol','out','test','a','inputs','need','t','o']);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const isW=c=>/[\p{L}\p{N}_]/u.test(c);
function rx(map){
 const ks=Object.keys(map).sort((a,b)=>b.length-a.length);if(!ks.length)return null;
 return new RegExp(ks.map(k=>(isW(k[0])?'(?<![\\p{L}\\p{N}_])':'')+esc(k)+(isW(k[k.length-1])?'(?![\\p{L}\\p{N}_])':'')).join('|'),'gu');
}
let cur={lang:'de'};
function prep(lang){
 const P=(window.CT||{})[lang]||{};if(P._r)return P;
 const W=P.W||{},C=Object.assign({},W,P.C||{});
 P._r={tw:rx(W),cw:rx(C),W,C,T:P.T||{},X:P.X||{},F:new Set(P.F||[])};return P;
}
function make(lang){
 if(lang==='de')return null;
 const P=prep(lang)._r;
 /* X-Schlüssel: ganzer Original-String, oder Pfad "kurs/lektion/Q|X/nr/feld" für genau eine Stelle */
 const text=pair=>{const en=pair[1],h=fnv(en);let s=lang==='en'?en:(P.T[h]??en);return P.tw&&!P.F.has(h)?s.replace(P.tw,m=>P.W[m]):s};
 const code=s=>{if(typeof s!=='string')return s;if(P.X[s]!=null)return P.X[s];return P.cw?s.replace(P.cw,m=>P.C[m]):s};
 const tx=(o,k,parent)=>{
  if(Array.isArray(o)){
   if(k==='o')return o.map(x=>Array.isArray(x)?text(x):code(x));
   if(k==='m')return o.map(p=>p.map(x=>Array.isArray(x)?text(x):code(x)));
   if(k==='steps')return o.map(text);
   if(k==='code'&&o.length===2&&typeof o[0]==='string')return text(o);
   if(TEXTK.has(k)&&!(k==='t'&&parent&&parent.k)){if(o.length===2&&typeof o[0]==='string')return text(o);return o}
   return o.map(x=>tx(x,k,parent))}
  if(o&&typeof o==='object'){const r={};for(const kk in o)r[kk]=tx(o[kk],kk,o);return r}
  if(typeof o==='string'&&CODEK.has(k))return code(o);
  return o};
 const fix=(o,base)=>{for(const k in o)if(P.X[base+'/'+k]!=null)o[k]=P.X[base+'/'+k]};
 return c=>{const r=tx(c);if(c&&c.L)r.L.forEach((l,li)=>{(l.X||[]).forEach((x,xi)=>fix(x,`${c.id}/${li}/X/${xi}`));l.Q.forEach((q,qi)=>fix(q,`${c.id}/${li}/Q/${qi}`))});return r};
}
function apply(lang){
 const tx=make(lang),C=window.COURSES;
 SRC.courses.forEach((c,i)=>{const n=tx?tx(c):clone(c);for(const k of Object.keys(C[i]))delete C[i][k];Object.assign(C[i],n)});
 if(window.GAME){const D=window.GAME.DUEL;D.length=0;SRC.duel.forEach(d=>D.push(tx?tx(d):clone(d)))}
 cur.lang=lang;
}
const need=lang=>!['de','en'].includes(lang)&&!(window.CT&&window.CT[lang]);
function load(lang){
 if(!need(lang))return Promise.resolve();
 return new Promise(res=>{const s=document.createElement('script');s.src='content/'+lang+'.js';s.onload=s.onerror=()=>res();document.head.appendChild(s)});
}
window.ContentL10n={fnv,apply,load,need,make,SRC,get lang(){return cur.lang}};
})();
