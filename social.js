/* Orbitcode – Freunde, Herausforderungen und Chat (Supabase).
   Braucht account.js (Acct) und die Tabellen aus supabase/social.sql. */
(function(){
let H={},F={ok:false,loading:false,friends:[],inc:[],out:[],chal:[],unread:{},err:''},chat=null,chan=null,poll=null,msgT=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(k,v)=>H.t?H.t(k,v):k;
const sb=()=>window.Acct&&Acct.sb;
const me=()=>window.Acct&&Acct.user;

/* ---------- Wortfilter (wie in der Datenbank, zusätzlich beim Anzeigen) ---------- */
const STEMS=['fick','fuck','fck','fack','scheiss','scheiß','shit','arschl','wichs','hurens','huren','fotze','schlampe','nutte','missgeburt','spast','bitch','cunt','asshole','bastard','motherf','retard','fagg','nigg','whore','slut','puta','mierd','gilipoll','putain','salop','encul','connard','connass','merde','caralh','porra','merda','vaffanc','cazzo','cazzi','stronz','troia','siktir','orospu','yarrak','amına'];
const WORDS=['arsch','dick','pussy','wtf','stfu','kys','depp','idiot','penner','hure','cock','twat','fag','coño','pute','conne','piç','fdp','vsf'];
const B='(?<![\\p{L}\\p{N}_])',E='(?![\\p{L}\\p{N}_])';
const RX=[new RegExp(B+'(?:'+STEMS.join('|')+')[\\p{L}\\p{N}_]*','giu'),new RegExp(B+'(?:'+WORDS.join('|')+')'+E,'giu')];
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s'};
function censor(s){
 s=String(s||'');
 // Leetspeak (f4ck, sh1t) erkennen: auf einer normalisierten Kopie suchen, an gleicher Stelle ersetzen
 const norm=s.replace(/[013457@$]/g,c=>LEET[c]);
 const hits=[];for(const rx of RX){rx.lastIndex=0;let m;while((m=rx.exec(norm)))hits.push([m.index,m[0].length])}
 if(!hits.length)return s;
 let out=s;hits.sort((a,b)=>b[0]-a[0]).forEach(([i,l])=>{out=out.slice(0,i)+'****'+out.slice(i+l)});return out;
}

/* ---------- Laden ---------- */
async function load(){
 const c=sb(),u=me();if(!c||!u){F.ok=false;render();return}
 if(F.loading)return;F.loading=true;
 try{
  const [fr,ch,un]=await Promise.all([
   c.rpc('my_friends'),
   c.from('challenges').select('*').order('created_at',{ascending:false}).limit(30),
   c.from('messages').select('from_id').eq('to_id',u.id).eq('read',false).limit(500)]);
  if(fr.error)throw fr.error;
  const rows=fr.data||[];
  F.friends=rows.filter(r=>r.status==='accepted').sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  F.inc=rows.filter(r=>r.status==='pending'&&r.incoming);F.out=rows.filter(r=>r.status==='pending'&&!r.incoming);
  F.chal=ch.error?[]:(ch.data||[]);
  F.unread={};(un.data||[]).forEach(m=>{F.unread[m.from_id]=(F.unread[m.from_id]||0)+1});
  F.ok=true;F.err='';
 }catch(e){console.warn('social',e);F.err=String(e.message||e);F.ok=false}
 finally{F.loading=false;render();listen()}
}
function listen(){
 const c=sb(),u=me();if(!c||!u||chan)return;
 chan=c.channel('social-'+u.id)
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'to_id=eq.'+u.id},p=>{
   const m=p.new;if(chat&&chat.f.id===m.from_id){chat.msgs.push(m);drawChat();markRead(m.from_id)}else{F.unread[m.from_id]=(F.unread[m.from_id]||0)+1;render()}})
  .on('postgres_changes',{event:'*',schema:'public',table:'challenges'},()=>load())
  .on('postgres_changes',{event:'*',schema:'public',table:'friendships'},()=>load())
  .subscribe();
 clearInterval(poll);poll=setInterval(()=>{if(document.visibilityState==='visible'&&me())load()},60000);
}
function stop(){const c=sb();if(chan&&c)c.removeChannel(chan);chan=null;clearInterval(poll);F={ok:false,loading:false,friends:[],inc:[],out:[],chal:[],unread:{},err:''};render()}

/* ---------- Aktionen ---------- */
async function add(name){
 const c=sb(),u=me(),msg=$('frMsg');const v=String(name||'').trim().toLowerCase().replace(/^@/,'');
 const say=(k,ok,x)=>{if(msg){msg.textContent=t(k,{u:v,...x});msg.className='frmsg '+(ok?'ok':'bad')}};
 if(!v)return;
 if(v===(Acct.username||''))return say('frSelf');
 try{
  const {data,error}=await c.rpc('find_user',{u:v});if(error)throw error;
  const f=data&&data[0];if(!f)return say('frNotFound');
  const inc=F.inc.find(x=>x.id===f.id);if(inc){await accept(inc.fid);return say('frAccepted',true)}
  if(F.friends.some(x=>x.id===f.id)||F.out.some(x=>x.id===f.id))return say('frAlready');
  const r=await c.from('friendships').insert({a:u.id,b:f.id});
  if(r.error){if(String(r.error.code)==='23505')return say('frAlready');throw r.error}
  say('frSent',true);const i=$('frIn');if(i)i.value='';await load();say('frSent',true);
 }catch(e){console.warn(e);say('frErr')}
}
async function accept(fid){const {error}=await sb().from('friendships').update({status:'accepted'}).eq('id',fid);if(error)console.warn(error);await load()}
async function drop(fid){const {error}=await sb().from('friendships').delete().eq('id',fid);if(error)console.warn(error);await load()}
async function sendChallenge(to,qs,score,log){
 const u=me();if(!u)return false;
 const {error}=await sb().from('challenges').insert({from_id:u.id,to_id:to,qs,from_score:score,from_log:log});
 if(error){console.warn(error);return false}load();return true}
async function answer(id,score,log){
 const {error}=await sb().from('challenges').update({to_score:score,to_log:log,status:'done',done_at:new Date().toISOString()}).eq('id',id);
 if(error)console.warn(error);load();return !error}

/* ---------- Chat ---------- */
function chatEl(){
 if($('chatm'))return;
 document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="chatm" role="dialog" aria-modal="true" aria-labelledby="chatH"><div class="win px chatwin"><div class="tbar"><span id="chatH">orbitcode://chat</span><button id="chatX" aria-label="×">×</button></div><div class="chathd" id="chatHd"></div><div class="chatlog" id="chatLog" aria-live="polite"></div><form class="chatf" id="chatF"><input id="chatIn" maxlength="500" autocomplete="off"><button class="btn" type="submit" id="chatGo"></button></form><p class="note chatnote" id="chatNote"></p></div></div>`);
 $('chatX').onclick=closeChat;
 $('chatm').addEventListener('click',e=>{if(e.target.id==='chatm')closeChat()});
 $('chatF').addEventListener('submit',e=>{e.preventDefault();send()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('chatm').classList.contains('open')){e.stopPropagation();closeChat()}},true);
}
async function openChat(fid){
 const f=F.friends.find(x=>x.id===fid);if(!f)return;chatEl();
 chat={f,msgs:[],loading:true};$('chatm').classList.add('open');drawChat();
 const u=me();
 const {data,error}=await sb().from('messages').select('*').or(`and(from_id.eq.${u.id},to_id.eq.${f.id}),and(from_id.eq.${f.id},to_id.eq.${u.id})`).order('created_at',{ascending:false}).limit(60);
 if(!chat||chat.f.id!==fid)return;
 chat.loading=false;chat.msgs=error?[]:(data||[]).reverse();drawChat();markRead(f.id);
 setTimeout(()=>{const i=$('chatIn');i&&i.focus()},60);
}
async function markRead(fid){const u=me();if(!u)return;delete F.unread[fid];render();await sb().from('messages').update({read:true}).eq('to_id',u.id).eq('from_id',fid).eq('read',false)}
function closeChat(){const m=$('chatm');m&&m.classList.remove('open');chat=null}
function drawChat(){
 if(!chat)return;const u=me(),f=chat.f;
 $('chatHd').innerHTML=`${H.ava?H.ava(f.av,f.xp):''}<div><b>${esc(f.name)}</b><small>@${esc(f.username)}</small></div>`;
 $('chatIn').placeholder=t('chatPh');$('chatGo').textContent=t('chatSend');$('chatNote').textContent=t('chatNote');
 const fmt=new Intl.DateTimeFormat(H.lang?H.lang():'de',{hour:'2-digit',minute:'2-digit'});
 const log=$('chatLog');
 log.innerHTML=chat.loading?`<p class="muted">…</p>`:chat.msgs.length?chat.msgs.map(m=>`<div class="cmsg ${m.from_id===u.id?'mine':''}"><p>${esc(censor(m.body))}</p><small>${esc(fmt.format(new Date(m.created_at)))}</small></div>`).join(''):`<p class="muted chatempty">${esc(t('chatEmpty'))}</p>`;
 log.scrollTop=log.scrollHeight;
}
async function send(){
 const i=$('chatIn'),v=i.value.trim();if(!v||!chat)return;
 const u=me(),f=chat.f;$('chatGo').disabled=true;
 const {data,error}=await sb().from('messages').insert({from_id:u.id,to_id:f.id,body:v.slice(0,500)}).select().single();
 $('chatGo').disabled=false;
 if(error){$('chatNote').textContent=/slow/i.test(error.message)?t('chatSlow'):t('chatErr');$('chatNote').classList.add('bad');clearTimeout(msgT);msgT=setTimeout(()=>{const n=$('chatNote');if(n){n.classList.remove('bad');n.textContent=t('chatNote')}},3000);return}
 i.value='';if(chat&&chat.f.id===f.id){chat.msgs.push(data);drawChat()}i.focus();
}

/* ---------- Anzeige ---------- */
function badge(){
 const n=F.inc.length+F.chal.filter(c=>c.status==='open'&&me()&&c.to_id===me().id).length+Object.values(F.unread).reduce((a,b)=>a+b,0);
 document.querySelectorAll('.dk[data-v="me"]').forEach(b=>{let d=b.querySelector('.dkdot');if(n&&!d){d=document.createElement('i');d.className='dkdot';b.appendChild(d)}if(d){d.hidden=!n;d.textContent=n>9?'9+':n}});
}
function chalHtml(){
 const u=me();if(!u)return'';const nm=id=>{const f=[...F.friends,...F.inc,...F.out].find(x=>x.id===id);return f?f.name:'?'};
 const open=F.chal.filter(c=>c.status==='open'),done=F.chal.filter(c=>c.status==='done').slice(0,5);
 if(!open.length&&!done.length)return'';
 const rows=[...open.map(c=>c.to_id===u.id?`<li class="chi hot"><span>${esc(t('chInc',{n:nm(c.from_id)}))}</span><button class="btn" data-fplay="${c.id}">${esc(t('chPlay'))}</button></li>`:`<li class="chi"><span>${esc(t('chWait',{n:nm(c.to_id)}))}</span><b>${c.from_score}</b></li>`),
  ...done.map(c=>{const mine=c.from_id===u.id,a=mine?c.from_score:c.to_score,b=mine?c.to_score:c.from_score,o=nm(mine?c.to_id:c.from_id),k=a>b?'chWon':a<b?'chLost':'chDraw';return `<li class="chi ${a>b?'won':a<b?'lost':''}"><span>${esc(t(k,{n:o}))}</span><b>${a} : ${b}</b></li>`})];
 return `<h3 class="frh">${esc(t('chT'))}</h3><ul class="chl">${rows.join('')}</ul>`;
}
function html(){
 if(!window.Acct||!Acct.enabled)return '';
 if(!me())return `<p class="muted">${esc(t('frLogin'))}</p><div class="btns"><button class="btn" data-acct="signup">${esc(t('frSignup'))}</button><button class="ghost px" data-acct="login">${esc(t('loginL'))}</button></div>`;
 if(!Acct.username)return `<p class="muted">${esc(t('frNeedU'))}</p><button class="btn" data-acct="uname">${esc(t('frPickU'))}</button>`;
 if(!F.ok)return F.err?`<p class="muted">${esc(t('frSetup'))}</p>`:`<p class="muted">…</p>`;
 const av=f=>H.ava?H.ava(f.av,f.xp):'';
 const row=(f,btns,sub)=>`<li class="fr">${av(f)}<span class="nm"><b>${esc(f.name)}</b><small>@${esc(f.username)}${sub?' · '+esc(sub):''}</small></span><span class="frb">${btns}</span></li>`;
 let h=`<p class="muted">${esc(t('frD',{u:Acct.username}))}</p><form class="join frf" id="frF"><input id="frIn" maxlength="21" placeholder="@${esc(t('frAddPh'))}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(t('frAddPh'))}"><button class="btn">${esc(t('frAdd'))}</button></form><p class="frmsg" id="frMsg" role="status"></p>`;
 if(F.inc.length)h+=`<h3 class="frh">${esc(t('frInc'))}</h3><ul class="flist">${F.inc.map(f=>row(f,`<button class="btn" data-facc="${f.fid}">${esc(t('frAccept'))}</button><button class="ghost px" data-fdrop="${f.fid}">${esc(t('frDecline'))}</button>`)).join('')}</ul>`;
 h+=chalHtml();
 h+=`<h3 class="frh">${esc(t('frT'))} <small>${F.friends.length}</small></h3>`;
 h+=F.friends.length?`<ul class="flist">${F.friends.map(f=>{const n=F.unread[f.id]||0;return row(f,`<button class="ghost px" data-fchat="${f.id}">${esc(t('frChat'))}${n?`<i class="ubadge">${n}</i>`:''}</button><button class="btn" data-fchal="${f.id}">${esc(t('frChal'))}</button><button class="ghost px fx" data-frem="${f.fid}" data-u="${esc(f.username)}" aria-label="${esc(t('frRemove'))}" title="${esc(t('frRemove'))}">×</button>`,H.lvl?'Lv '+H.lvl(f.xp):'')}).join('')}</ul>`:`<p class="muted">${esc(t('frNone'))}</p>`;
 if(F.out.length)h+=`<h3 class="frh">${esc(t('frOut'))}</h3><ul class="flist">${F.out.map(f=>row(f,`<span class="note">${esc(t('frWait'))}</span><button class="ghost px" data-fdrop="${f.fid}">${esc(t('frCancel'))}</button>`)).join('')}</ul>`;
 return h;
}
function render(){
 document.querySelectorAll('[data-social]').forEach(el=>{const keep=el.querySelector('#frMsg');const msg=keep&&keep.textContent,cls=keep&&keep.className,val=($('frIn')||{}).value;el.innerHTML=html();if(msg&&$('frMsg')){$('frMsg').textContent=msg;$('frMsg').className=cls}if(val&&$('frIn'))$('frIn').value=val});
 badge();
}

function mount(hooks){
 H=hooks;
 try{render()}catch(e){}
 document.addEventListener('submit',e=>{if(e.target.id!=='frF')return;e.preventDefault();add($('frIn').value)});
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!b.closest('[data-social]'))return;
  if(b.dataset.facc)return accept(+b.dataset.facc);
  if(b.dataset.fdrop)return drop(+b.dataset.fdrop);
  if(b.dataset.frem){if(b.dataset.sure)return drop(+b.dataset.frem);b.dataset.sure='1';b.textContent=t('frRemoveQ');b.classList.add('danger');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='×';b.classList.remove('danger')}},3000);return}
  if(b.dataset.fchat)return openChat(b.dataset.fchat);
  if(b.dataset.fchal){const f=F.friends.find(x=>x.id===b.dataset.fchal);if(f&&H.challenge)H.challenge(f);return}
  if(b.dataset.fplay){const c=F.chal.find(x=>x.id===+b.dataset.fplay),f=c&&[...F.friends,...F.inc,...F.out].find(x=>x.id===c.from_id);if(c&&H.play)H.play(c,f||{id:c.from_id,name:'?',username:'?',xp:0});return}
 });
 let was=null;setInterval(()=>{const id=me()&&me().id;if(id!==was){was=id;if(id){setTimeout(load,800)}else stop()}},700);
}
window.Social={mount,load,render,censor,sendChallenge,answer,get friends(){return F.friends}};
})();
