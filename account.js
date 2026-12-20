/* Orbitcode – Konten & Online-Speicherung (Supabase) */
(function(){
const CFG=window.ORBIT_CONFIG||{};
const enabled=!!(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase);
const L={
de:{acct:'Konto',login:'Anmelden',signup:'Konto erstellen',logout:'Abmelden',email:'E-Mail',pw:'Passwort',pw2:'Neues Passwort',pwHint:'Mindestens 8 Zeichen',
 haveAcc:'Du hast schon ein Konto?',noAcc:'Noch kein Konto?',forgot:'Passwort vergessen?',sendLink:'Link senden',back:'Zurück',
 signupD:'Mit einem Konto wird dein Fortschritt online gespeichert. So hast du ihn auf jedem Gerät.',loginD:'Melde dich an, um deinen gespeicherten Fortschritt zu laden.',
 nudgeT:'Sichere deinen Fortschritt',nudgeD:'Erstelle ein kostenloses Konto. Dann geht nichts verloren und du kannst auf jedem Gerät weiterlernen.',later:'Später',
 forgotD:'Gib deine E-Mail ein. Wir schicken dir einen Link, mit dem du ein neues Passwort festlegst.',
 sentT:'Schau in dein Postfach',sentD:'Wir haben dir eine E-Mail an {e} geschickt. Klick auf den Link darin, um fortzufahren.',
 newpwT:'Neues Passwort festlegen',newpwD:'Wähle ein neues Passwort für dein Konto.',save:'Speichern',pwSaved:'Passwort gespeichert.',
 guestT:'Du spielst als Gast',guestD:'Dein Fortschritt ist nur in diesem Browser gespeichert. Mit einem Konto ist er sicher online.',
 signedAs:'Angemeldet als',synced:'Online gespeichert',syncing:'Speichert …',syncErr:'Offline – wird später gespeichert',
 changePw:'Passwort ändern',subs:'Abo & Käufe verwalten',soon:'Bald verfügbar',del:'Konto löschen',
 delT:'Konto wirklich löschen?',delD:'Dein Konto und dein gesamter Fortschritt werden endgültig gelöscht. Das kann nicht rückgängig gemacht werden.',delType:'Tippe LÖSCHEN zur Bestätigung',delWord:'LÖSCHEN',delGo:'Endgültig löschen',cancel:'Abbrechen',
 logoutT:'Abmelden?',logoutD:'Dein Fortschritt bleibt in deinem Konto gespeichert. Auf diesem Gerät startest du danach als Gast.',
 e_cred:'E-Mail oder Passwort stimmt nicht.',e_conf:'Bitte bestätige zuerst deine E-Mail-Adresse (Link im Postfach).',e_exists:'Zu dieser E-Mail gibt es schon ein Konto. Melde dich an.',e_rate:'Zu viele Versuche. Bitte warte kurz.',e_pw:'Das Passwort braucht mindestens 8 Zeichen.',e_mail:'Bitte gib eine gültige E-Mail ein.',e_net:'Keine Verbindung. Bitte versuch es noch einmal.'},
en:{acct:'Account',login:'Log in',signup:'Create account',logout:'Log out',email:'Email',pw:'Password',pw2:'New password',pwHint:'At least 8 characters',
 haveAcc:'Already have an account?',noAcc:'No account yet?',forgot:'Forgot password?',sendLink:'Send link',back:'Back',
 signupD:'With an account your progress is saved online, so you have it on every device.',loginD:'Log in to load your saved progress.',
 nudgeT:'Save your progress',nudgeD:'Create a free account so nothing gets lost and you can keep learning on any device.',later:'Later',
 forgotD:'Enter your email. We will send you a link to set a new password.',
 sentT:'Check your inbox',sentD:'We sent an email to {e}. Click the link inside to continue.',
 newpwT:'Set a new password',newpwD:'Choose a new password for your account.',save:'Save',pwSaved:'Password saved.',
 guestT:'You are playing as a guest',guestD:'Your progress is only stored in this browser. With an account it is safe online.',
 signedAs:'Signed in as',synced:'Saved online',syncing:'Saving …',syncErr:'Offline – will save later',
 changePw:'Change password',subs:'Manage subscription & purchases',soon:'Coming soon',del:'Delete account',
 delT:'Really delete your account?',delD:'Your account and all your progress will be permanently deleted. This cannot be undone.',delType:'Type DELETE to confirm',delWord:'DELETE',delGo:'Delete forever',cancel:'Cancel',
 logoutT:'Log out?',logoutD:'Your progress stays saved in your account. On this device you will continue as a guest.',
 e_cred:'Email or password is wrong.',e_conf:'Please confirm your email first (link in your inbox).',e_exists:'An account with this email already exists. Please log in.',e_rate:'Too many attempts. Please wait a moment.',e_pw:'The password needs at least 8 characters.',e_mail:'Please enter a valid email.',e_net:'No connection. Please try again.'},
es:{acct:'Cuenta',login:'Iniciar sesión',signup:'Crear cuenta',logout:'Cerrar sesión',email:'Correo',pw:'Contraseña',pw2:'Nueva contraseña',pwHint:'Mínimo 8 caracteres',
 haveAcc:'¿Ya tienes cuenta?',noAcc:'¿Aún no tienes cuenta?',forgot:'¿Olvidaste la contraseña?',sendLink:'Enviar enlace',back:'Atrás',
 signupD:'Con una cuenta tu progreso se guarda en línea y lo tienes en todos tus dispositivos.',loginD:'Inicia sesión para cargar tu progreso guardado.',
 nudgeT:'Guarda tu progreso',nudgeD:'Crea una cuenta gratis para no perder nada y seguir aprendiendo en cualquier dispositivo.',later:'Más tarde',
 forgotD:'Escribe tu correo. Te enviaremos un enlace para elegir una nueva contraseña.',
 sentT:'Revisa tu correo',sentD:'Te enviamos un correo a {e}. Haz clic en el enlace para continuar.',
 newpwT:'Nueva contraseña',newpwD:'Elige una nueva contraseña para tu cuenta.',save:'Guardar',pwSaved:'Contraseña guardada.',
 guestT:'Juegas como invitado',guestD:'Tu progreso solo está en este navegador. Con una cuenta está seguro en línea.',
 signedAs:'Sesión iniciada como',synced:'Guardado en línea',syncing:'Guardando …',syncErr:'Sin conexión – se guardará luego',
 changePw:'Cambiar contraseña',subs:'Gestionar suscripción y compras',soon:'Próximamente',del:'Eliminar cuenta',
 delT:'¿Eliminar tu cuenta?',delD:'Tu cuenta y todo tu progreso se borrarán para siempre. No se puede deshacer.',delType:'Escribe ELIMINAR para confirmar',delWord:'ELIMINAR',delGo:'Eliminar para siempre',cancel:'Cancelar',
 logoutT:'¿Cerrar sesión?',logoutD:'Tu progreso queda guardado en tu cuenta. En este dispositivo seguirás como invitado.',
 e_cred:'Correo o contraseña incorrectos.',e_conf:'Confirma primero tu correo (enlace en tu bandeja).',e_exists:'Ya existe una cuenta con este correo. Inicia sesión.',e_rate:'Demasiados intentos. Espera un momento.',e_pw:'La contraseña necesita al menos 8 caracteres.',e_mail:'Escribe un correo válido.',e_net:'Sin conexión. Inténtalo de nuevo.'},
fr:{acct:'Compte',login:'Se connecter',signup:'Créer un compte',logout:'Se déconnecter',email:'E-mail',pw:'Mot de passe',pw2:'Nouveau mot de passe',pwHint:'Au moins 8 caractères',
 haveAcc:'Tu as déjà un compte ?',noAcc:'Pas encore de compte ?',forgot:'Mot de passe oublié ?',sendLink:'Envoyer le lien',back:'Retour',
 signupD:'Avec un compte, ta progression est sauvegardée en ligne et disponible sur tous tes appareils.',loginD:'Connecte-toi pour charger ta progression.',
 nudgeT:'Sauvegarde ta progression',nudgeD:'Crée un compte gratuit pour ne rien perdre et continuer sur n’importe quel appareil.',later:'Plus tard',
 forgotD:'Entre ton e-mail. Nous t’enverrons un lien pour choisir un nouveau mot de passe.',
 sentT:'Regarde ta boîte mail',sentD:'Nous avons envoyé un e-mail à {e}. Clique sur le lien pour continuer.',
 newpwT:'Nouveau mot de passe',newpwD:'Choisis un nouveau mot de passe.',save:'Enregistrer',pwSaved:'Mot de passe enregistré.',
 guestT:'Tu joues en invité',guestD:'Ta progression n’est enregistrée que dans ce navigateur. Avec un compte, elle est en sécurité en ligne.',
 signedAs:'Connecté en tant que',synced:'Sauvegardé en ligne',syncing:'Sauvegarde …',syncErr:'Hors ligne – sauvegarde plus tard',
 changePw:'Changer le mot de passe',subs:'Gérer abonnement et achats',soon:'Bientôt disponible',del:'Supprimer le compte',
 delT:'Supprimer ton compte ?',delD:'Ton compte et toute ta progression seront supprimés définitivement. C’est irréversible.',delType:'Tape SUPPRIMER pour confirmer',delWord:'SUPPRIMER',delGo:'Supprimer définitivement',cancel:'Annuler',
 logoutT:'Se déconnecter ?',logoutD:'Ta progression reste dans ton compte. Sur cet appareil, tu continueras en invité.',
 e_cred:'E-mail ou mot de passe incorrect.',e_conf:'Confirme d’abord ton e-mail (lien dans ta boîte).',e_exists:'Un compte existe déjà avec cet e-mail. Connecte-toi.',e_rate:'Trop de tentatives. Patiente un instant.',e_pw:'Le mot de passe doit faire au moins 8 caractères.',e_mail:'Entre un e-mail valide.',e_net:'Pas de connexion. Réessaie.'}
};
let H={};          // Hooks aus der App: getState, setState, lang, rerender
let sb=null,user=null,status='',pushT=null,busy=false,mode='signup',intro=false,mail='',syncing=false;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(k,v={})=>{const lg=(H.lang&&H.lang())||'de';let s=(L[lg]||L.en)[k]??L.de[k]??k;for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const redirect=()=>location.origin+location.pathname;

function errMsg(e){const m=String(e&&(e.message||e.code)||e).toLowerCase();
 if(m.includes('invalid login')||m.includes('invalid_credentials'))return tx('e_cred');
 if(m.includes('not confirmed'))return tx('e_conf');
 if(m.includes('already registered')||m.includes('already exists')||m.includes('user_already_exists'))return tx('e_exists');
 if(m.includes('rate')||m.includes('too many'))return tx('e_rate');
 if(m.includes('password'))return tx('e_pw');
 if(m.includes('email'))return tx('e_mail');
 if(m.includes('fetch')||m.includes('network'))return tx('e_net');
 return e&&e.message||String(e)}

/* ---------- Speicherung ---------- */
async function pushNow(){
 if(!sb||!user)return;clearTimeout(pushT);pushT=null;
 const S=H.getState();S._uid=user.id;
 setStatus('syncing');
 const {error}=await sb.from('profiles').upsert({id:user.id,name:S.name||null,state:S,updated_at:new Date().toISOString()});
 setStatus(error?'err':'ok');if(error)console.warn('sync',error.message);
}
function push(){if(!sb||!user)return;clearTimeout(pushT);pushT=setTimeout(pushNow,1500)}
async function sync(){
 if(!user||syncing)return;syncing=true;
 try{
  const {data,error}=await sb.from('profiles').select('state').eq('id',user.id).maybeSingle();
  if(error)throw error;
  const local=H.getState(),remote=data&&data.state&&Object.keys(data.state).length?data.state:null;
  if(remote&&(local._uid!==user.id||(remote._ts||0)>(local._ts||0))){
   if(JSON.stringify(remote)!==JSON.stringify(local)){remote._uid=user.id;H.setState(remote);return}
  }
  await pushNow();
 }catch(e){console.warn('sync',e);setStatus('err')}
 finally{syncing=false;render()}
}
function setStatus(s){status=s;const el=$('acctSync');if(el){el.textContent=s==='ok'?'✓ '+tx('synced'):s==='syncing'?tx('syncing'):s==='err'?tx('syncErr'):'';el.className='acsync '+s}}

/* ---------- Oberfläche ---------- */
function headBtn(){
 const b=$('acctBtn');if(!b)return;
 if(!enabled){b.hidden=true;return}
 b.hidden=false;
 b.textContent=user?((H.getState().name||user.email||'?')[0].toUpperCase()):tx('login');
 b.classList.toggle('in',!!user);b.title=user?user.email:tx('login');b.setAttribute('aria-label',user?tx('acct'):tx('login'));
}
function card(){
 const c=$('acctCard');if(!c)return;
 if(!enabled){c.hidden=true;return}c.hidden=false;
 if(!user)c.innerHTML=`<h2>${esc(tx('acct'))}</h2><p class="kind" style="--c:var(--sun)">&gt; ${esc(tx('guestT'))}</p><p class="muted">${esc(tx('guestD'))}</p><div class="acbtns"><button class="btn" data-acct="signup">${esc(tx('signup'))}</button><button class="ghost px" data-acct="login">${esc(tx('login'))}</button></div>`;
 else c.innerHTML=`<h2>${esc(tx('acct'))}</h2><p class="muted" style="margin-bottom:4px">${esc(tx('signedAs'))}</p><p class="acmail">${esc(user.email)}</p><p class="acsync" id="acctSync"></p>
  <div class="aclist">
   <button class="ghost px" data-acct="newpw">${esc(tx('changePw'))}</button>
   <button class="ghost px" data-acct="subs">${esc(tx('subs'))} <small class="soon">${esc(tx('soon'))}</small></button>
   <button class="ghost px" data-acct="logout">${esc(tx('logout'))}</button>
   <button class="ghost px danger" data-acct="delete">${esc(tx('del'))}</button>
  </div>`;
 setStatus(status);
}
function render(){headBtn();card()}

function open(m,opts={}){if(!enabled)return;mode=m;intro=!!opts.intro;draw();$('acm').classList.add('open');setTimeout(()=>{const i=$('acm').querySelector('input');i&&i.focus()},60)}
function closeM(){$('acm').classList.remove('open');busy=false}
function draw(msg='',ok=false){
 const f=(id,type,lbl,ac,extra='')=>`<label class="acf"><span>${esc(lbl)}</span><input id="${id}" type="${type}" autocomplete="${ac}" ${extra}></label>`;
 const m=msg?`<p class="acmsg ${ok?'ok':''}" role="alert">${esc(msg)}</p>`:'';
 let h='';
 if(mode==='signup')h=`<h2>${esc(intro?tx('nudgeT'):tx('signup'))}</h2><p class="sub">${esc(intro?tx('nudgeD'):tx('signupD'))}</p><form id="acForm">${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${f('acP','password',tx('pw'),'new-password','required minlength="8" placeholder="'+esc(tx('pwHint'))+'"')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('signup'))}</button>${intro?`<button class="ghost px" type="button" data-acct="close">${esc(tx('later'))}</button>`:''}</div></form><p class="acalt">${esc(tx('haveAcc'))} <button class="lnk" data-acct="login">${esc(tx('login'))}</button></p>`;
 if(mode==='login')h=`<h2>${esc(tx('login'))}</h2><p class="sub">${esc(tx('loginD'))}</p><form id="acForm">${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${f('acP','password',tx('pw'),'current-password','required')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('login'))}</button></div></form><p class="acalt"><button class="lnk" data-acct="forgot">${esc(tx('forgot'))}</button></p><p class="acalt">${esc(tx('noAcc'))} <button class="lnk" data-acct="signup">${esc(tx('signup'))}</button></p>`;
 if(mode==='forgot')h=`<h2>${esc(tx('forgot'))}</h2><p class="sub">${esc(tx('forgotD'))}</p><form id="acForm">${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('sendLink'))}</button><button class="ghost px" type="button" data-acct="login">${esc(tx('back'))}</button></div></form>`;
 if(mode==='sent')h=`<h2>${esc(tx('sentT'))}</h2><p class="sub">${esc(tx('sentD',{e:mail}))}</p><div class="acbtns"><button class="btn" data-acct="close">OK</button></div>`;
 if(mode==='newpw')h=`<h2>${esc(tx('newpwT'))}</h2><p class="sub">${esc(tx('newpwD'))}</p><form id="acForm">${f('acP','password',tx('pw2'),'new-password','required minlength="8" placeholder="'+esc(tx('pwHint'))+'"')}${m}<div class="acbtns"><button class="btn" type="submit" ${ok?'hidden':''}>${esc(tx('save'))}</button><button class="ghost px" type="button" data-acct="close">${esc(ok?'OK':tx('cancel'))}</button></div></form>`;
 if(mode==='logout')h=`<h2>${esc(tx('logoutT'))}</h2><p class="sub">${esc(tx('logoutD'))}</p>${m}<div class="acbtns"><button class="btn" data-acct="logoutY">${esc(tx('logout'))}</button><button class="ghost px" data-acct="close">${esc(tx('cancel'))}</button></div>`;
 if(mode==='delete')h=`<h2>${esc(tx('delT'))}</h2><p class="sub">${esc(tx('delD'))}</p><form id="acForm">${f('acD','text',tx('delType'),'off','required')}${m}<div class="acbtns"><button class="btn red" type="submit">${esc(tx('delGo'))}</button><button class="ghost px" type="button" data-acct="close">${esc(tx('cancel'))}</button></div></form>`;
 $('acIn').innerHTML=h;
}
async function submit(){
 if(busy)return;const e=$('acE'),p=$('acP');if(e)mail=e.value.trim();
 busy=true;const btn=$('acForm').querySelector('[type=submit]');btn.disabled=true;
 try{
  if(mode==='signup'){
   if(p.value.length<8)throw new Error('password');
   const {data,error}=await sb.auth.signUp({email:mail,password:p.value,options:{emailRedirectTo:redirect()}});
   if(error)throw error;
   if(data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length)throw new Error('already registered');
   if(data.session){closeM()}else{mode='sent';draw()}
  }
  if(mode==='login'){const {error}=await sb.auth.signInWithPassword({email:mail,password:p.value});if(error)throw error;closeM()}
  if(mode==='forgot'){const {error}=await sb.auth.resetPasswordForEmail(mail,{redirectTo:redirect()});if(error)throw error;mode='sent';draw()}
  if(mode==='newpw'){if(p.value.length<8)throw new Error('password');const {error}=await sb.auth.updateUser({password:p.value});if(error)throw error;draw(tx('pwSaved'),true)}
  if(mode==='delete'){
   if($('acD').value.trim().toUpperCase()!==tx('delWord'))throw new Error(tx('delType'));
   const {error}=await sb.rpc('delete_my_account');if(error)throw error;
   await sb.auth.signOut({scope:'local'}).catch(()=>{});wipe();
  }
 }catch(err){draw(err.message===tx('delType')?err.message:errMsg(err))}
 finally{busy=false;const b=$('acForm')&&$('acForm').querySelector('[type=submit]');if(b)b.disabled=false}
}
function wipe(){user=null;H.wipe&&H.wipe()}
async function logout(){if(busy)return;busy=true;try{await pushNow()}catch(e){}await sb.auth.signOut().catch(()=>{});wipe()}

function nudge(){
 if(!enabled||user)return;const S=H.getState();
 const n=Object.values(S.done||{}).reduce((a,x)=>a+(x||[]).length,0);
 if(S._nudged||n<1)return;S._nudged=1;H.save&&H.save();open('signup',{intro:true});
}

function mount(hooks){
 H=hooks;
 document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="acm" role="dialog" aria-modal="true"><div class="win px acwin"><div class="tbar"><span>orbitcode://account</span><button id="acX" aria-label="×">×</button></div><div class="obin" id="acIn"></div></div></div>`);
 $('acX').onclick=closeM;
 $('acm').addEventListener('submit',e=>{e.preventDefault();submit()});
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-acct]');if(!b)return;const a=b.dataset.acct;
  if(a==='close')return closeM();
  if(a==='subs'){b.querySelector('.soon')&&b.querySelector('.soon').animate([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:300});return}
  if(a==='logoutY')return logout();
  if(a==='login'||a==='signup'||a==='forgot'){if($('acE'))mail=$('acE').value.trim();if($('acm').classList.contains('open')){mode=a;intro=false;draw();const i=$('acm').querySelector('input');i&&i.focus();return}}
  open(a);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('acm').classList.contains('open')){e.stopPropagation();closeM()}},true);
 addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pushT)pushNow()});
 $('acctBtn')&&($('acctBtn').onclick=()=>{if(user){H.goProfile&&H.goProfile()}else open('login')});
 if(!enabled){render();return}
 sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
 sb.auth.onAuthStateChange((ev,session)=>{
  const was=user&&user.id;user=session?session.user:null;
  if(ev==='PASSWORD_RECOVERY'){setTimeout(()=>open('newpw'),50)}
  if(user&&was!==user.id)setTimeout(sync,0);
  if(ev==='SIGNED_OUT')user=null;
  render();
 });
 render();
}
window.Acct={get enabled(){return enabled},get user(){return user},mount,push,nudge,open,render};
})();
