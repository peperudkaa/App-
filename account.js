/* Orbitcode – Konten & Online-Speicherung (Supabase) */
(function(){
const CFG=window.ORBIT_CONFIG||{};
const enabled=!!(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase);
const L={
de:{invT:"Erste Lektion geschafft! 🎉",invD:"Mit einem kostenlosen Konto bleibt dein Fortschritt erhalten.",invL:["Fortschritt sicher speichern", "Auf allen Geräten weiterlernen", "Freunde, Duelle und Chat", "Serien, Erfolge und Avatar behalten"],invGo:"Kostenloses Konto erstellen",invLater:"Später",uname:"Benutzername",unameHint:"3–20 Zeichen: a–z, 0–9 und _",unameT:"Wähle deinen Benutzernamen",unameD:"Dein Benutzername ist einzigartig. Freunde finden dich damit, z. B. in der Arena.",unameFree:"✓ Noch frei",unameTaken:"Dieser Benutzername ist schon vergeben.",unameBad:"Nur a–z, 0–9 und _ und 3–20 Zeichen.",unameSaved:"Benutzername gespeichert!",unameNone:"Noch kein Benutzername",change:"Ändern",unameCheck:"Wird geprüft …",orL:'oder',withP:'Weiter mit {p}',acct:'Konto',login:'Anmelden',signup:'Konto erstellen',logout:'Abmelden',email:'E-Mail',pw:'Passwort',pw2:'Neues Passwort',pwHint:'Mindestens 8 Zeichen',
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
en:{invT:"First lesson done! 🎉",invD:"A free account keeps your progress safe.",invL:["Save your progress", "Keep learning on any device", "Friends, duels and chat", "Keep streaks, badges and your avatar"],invGo:"Create free account",invLater:"Later",uname:"Username",unameHint:"3–20 characters: a–z, 0–9 and _",unameT:"Choose your username",unameD:"Your username is unique. Friends find you with it, e.g. in the Arena.",unameFree:"✓ Available",unameTaken:"This username is already taken.",unameBad:"Only a–z, 0–9 and _, 3–20 characters.",unameSaved:"Username saved!",unameNone:"No username yet",change:"Change",unameCheck:"Checking …",orL:'or',withP:'Continue with {p}',acct:'Account',login:'Log in',signup:'Create account',logout:'Log out',email:'Email',pw:'Password',pw2:'New password',pwHint:'At least 8 characters',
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
es:{invT:"¡Primera lección completada! 🎉",invD:"Con una cuenta gratuita no pierdes tu progreso.",invL:["Guarda tu progreso", "Sigue aprendiendo en cualquier dispositivo", "Amigos, duelos y chat", "Conserva rachas, logros y tu avatar"],invGo:"Crear cuenta gratis",invLater:"Más tarde",uname:"Nombre de usuario",unameHint:"3–20 caracteres: a–z, 0–9 y _",unameT:"Elige tu nombre de usuario",unameD:"Tu nombre de usuario es único. Tus amigos te encuentran con él, p. ej. en la Arena.",unameFree:"✓ Disponible",unameTaken:"Este nombre de usuario ya está ocupado.",unameBad:"Solo a–z, 0–9 y _, 3–20 caracteres.",unameSaved:"¡Nombre de usuario guardado!",unameNone:"Aún sin nombre de usuario",change:"Cambiar",unameCheck:"Comprobando …",orL:'o',withP:'Continuar con {p}',acct:'Cuenta',login:'Iniciar sesión',signup:'Crear cuenta',logout:'Cerrar sesión',email:'Correo',pw:'Contraseña',pw2:'Nueva contraseña',pwHint:'Mínimo 8 caracteres',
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
fr:{invT:"Première leçon terminée ! 🎉",invD:"Avec un compte gratuit, ta progression est conservée.",invL:["Sauvegarde ta progression", "Continue sur tous tes appareils", "Amis, duels et chat", "Garde tes séries, badges et ton avatar"],invGo:"Créer un compte gratuit",invLater:"Plus tard",uname:"Nom d’utilisateur",unameHint:"3–20 caractères : a–z, 0–9 et _",unameT:"Choisis ton nom d’utilisateur",unameD:"Ton nom d’utilisateur est unique. Tes amis te trouvent avec, p. ex. dans l’Arène.",unameFree:"✓ Disponible",unameTaken:"Ce nom d’utilisateur est déjà pris.",unameBad:"Seulement a–z, 0–9 et _, 3–20 caractères.",unameSaved:"Nom d’utilisateur enregistré !",unameNone:"Pas encore de nom d’utilisateur",change:"Modifier",unameCheck:"Vérification …",orL:'ou',withP:'Continuer avec {p}',acct:'Compte',login:'Se connecter',signup:'Créer un compte',logout:'Se déconnecter',email:'E-mail',pw:'Mot de passe',pw2:'Nouveau mot de passe',pwHint:'Au moins 8 caractères',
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
Object.assign(L.de,{"imp": "Impressum", "priv": "Datenschutz", "privNote": "Wie wir mit deinen Daten umgehen:"});Object.assign(L.en,{"imp": "Legal notice", "priv": "Privacy", "privNote": "How we handle your data:"});Object.assign(L.es,{"imp": "Aviso legal", "priv": "Privacidad", "privNote": "Cómo tratamos tus datos:"});Object.assign(L.fr,{"imp": "Mentions légales", "priv": "Confidentialité", "privNote": "Comment nous traitons tes données :"});
for(const c in (window.LANG_PACKS||{}))if(window.LANG_PACKS[c].acct)L[c]=window.LANG_PACKS[c].acct;
let H={};          // Hooks aus der App: getState, setState, lang, rerender
let uname=null,unOk=null,unT=null,prov=[],sb=null,user=null,status='',pushT=null,busy=false,mode='signup',intro=false,mail='',syncing=false;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(k,v={})=>{const lg=(H.lang&&H.lang())||'de';let s=(L[lg]||L.en)[k]??L.de[k]??k;for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const redirect=()=>location.origin+location.pathname;

function errMsg(e){const m=String(e&&(e.message||e.code)||e).toLowerCase();
 if(m==='taken')return tx('unameTaken');if(m==='bad')return tx('unameBad');
 if(m.includes('invalid login')||m.includes('invalid_credentials'))return tx('e_cred');
 if(m.includes('not confirmed'))return tx('e_conf');
 if(m.includes('already registered')||m.includes('already exists')||m.includes('user_already_exists'))return tx('e_exists');
 if(m.includes('rate')||m.includes('too many'))return tx('e_rate');
 if(m.includes('password'))return tx('e_pw');
 if(m.includes('email'))return tx('e_mail');
 if(m.includes('fetch')||m.includes('network'))return tx('e_net');
 return e&&e.message||String(e)}

/* ---------- Benutzername ---------- */
const RES=['admin','administrator','orbitcode','support','moderator','mod','system','root','team','help','staff'];
const unValid=u=>/^[a-z0-9_]{3,20}$/.test(u)&&!RES.includes(u);
const unClean=v=>String(v||'').toLowerCase().replace(/^@/,'').replace(/[^a-z0-9_]/g,'').slice(0,20);
async function unFree(u){if(!unValid(u))return false;const {data,error}=await sb.rpc('username_available',{u});if(error)throw error;return !!data}
async function claim(u){const {error}=await sb.from('profiles').update({username:u}).eq('id',user.id);if(error){if(String(error.code)==='23505'||/duplicate|unique/i.test(error.message))throw new Error('taken');if(String(error.code)==='23514')throw new Error('bad');throw error}
 uname=u;const S=H.getState();if(S.username!==u||!S.name){S.username=u;if(!S.name)S.name=u;H.save&&H.save()}render();H.onName&&H.onName()}
function unWatch(){const i=$('acU'),o=$('acUo');if(!i||!o)return;
 i.addEventListener('input',()=>{const v=unClean(i.value);if(v!==i.value)i.value=v;unOk=null;clearTimeout(unT);
  if(!v){o.textContent=tx('unameHint');o.className='unst';return}
  if(!unValid(v)){o.textContent=tx('unameBad');o.className='unst bad';return}
  if(v===uname){o.textContent='';return}
  o.textContent=tx('unameCheck');o.className='unst';
  unT=setTimeout(async()=>{try{const f=await unFree(v);if(i.value!==v)return;unOk=f;o.textContent=f?tx('unameFree'):tx('unameTaken');o.className='unst '+(f?'ok':'bad')}catch(e){o.textContent=''}},400)})}
async function afterSync(){
 const {data}=await sb.from('profiles').select('username').eq('id',user.id).maybeSingle();
 if(data&&data.username){uname=data.username;const S=H.getState();if(S.username!==uname){S.username=uname;H.save&&H.save()}render();H.onName&&H.onName();return}
 const want=unClean(user.user_metadata&&user.user_metadata.username);
 if(want&&unValid(want)){try{await claim(want);return}catch(e){}}
 setTimeout(()=>{if(!$('acm').classList.contains('open'))open('uname')},400)}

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
  const guestMore=!local._uid&&remote&&(local.xp||0)>(remote.xp||0);
  if(remote&&!guestMore&&(local._uid!==user.id||(remote._ts||0)>(local._ts||0))){
   if(JSON.stringify(remote)!==JSON.stringify(local)){remote._uid=user.id;H.setState(remote);return}
  }
  await pushNow();
  await afterSync();
 }catch(e){console.warn('sync',e);setStatus('err')}
 finally{syncing=false;render()}
}
function setStatus(s){status=s;const el=$('acctSync');if(el){el.textContent=s==='ok'?'✓ '+tx('synced'):s==='syncing'?tx('syncing'):s==='err'?tx('syncErr'):'';el.className='acsync '+s}}

/* ---------- Oberfläche ---------- */
function headBtn(){
 const b=$('acctBtn');if(!b)return;
 if(!enabled){b.hidden=true;return}
 b.hidden=false;
 const head=user&&H.avatar&&H.avatar();if(head)b.innerHTML=head;else if(user)b.textContent=(H.getState().name||user.email||'?')[0].toUpperCase();else b.innerHTML=`<span class="act">${esc(tx('login'))}</span><svg class="aci" viewBox="0 0 10 10" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M4 1h2v1h1v3H6v1H4V5H3V2h1zM2 7h6v1h1v2H1V8h1z"/></svg>`;b.classList.toggle('ah',!!head);
 b.classList.toggle('in',!!user);b.title=user?user.email:tx('login');b.setAttribute('aria-label',user?tx('acct'):tx('login'));
}
function card(){
 const c=$('acctCard');if(!c)return;
 if(!enabled){c.hidden=true;return}c.hidden=false;
 if(!user)c.innerHTML=`<h2>${esc(tx('acct'))}</h2><p class="kind" style="--c:var(--sun)">&gt; ${esc(tx('guestT'))}</p><p class="muted">${esc(tx('guestD'))}</p><div class="acbtns"><button class="btn" data-acct="signup">${esc(tx('signup'))}</button><button class="ghost px" data-acct="login">${esc(tx('login'))}</button></div>`;
 else c.innerHTML=`<h2>${esc(tx('acct'))}</h2><p class="muted" style="margin-bottom:4px">${esc(tx('signedAs'))}</p><p class="acmail">${esc(user.email)}</p><div class="acun"><span>${esc(tx('uname'))}</span><b>${uname?'@'+esc(uname):esc(tx('unameNone'))}</b><button class="lnk" data-acct="uname">${esc(tx('change'))}</button></div><p class="acsync" id="acctSync"></p>
  <div class="aclist">
   <button class="ghost px" data-acct="newpw">${esc(tx('changePw'))}</button>
   <button class="ghost px" data-acct="subs">${esc(tx('subs'))} <small class="soon">${esc(tx('soon'))}</small></button>
   <button class="ghost px" data-acct="logout">${esc(tx('logout'))}</button>
   <button class="ghost px danger" data-acct="delete">${esc(tx('del'))}</button>
  </div>`;
 setStatus(status);
}
function render(){headBtn();card()}

const OAUTH={github:['GitHub','<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.5 15.6c.4 0 .5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.6 7.6 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.8-3.6 4 .3.3.6.8.6 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 8 0z"/></svg>'],
 google:['Google','<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>'],
 apple:['Apple','<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M11.2 8.5c0-1.6 1.3-2.4 1.4-2.5-.8-1.1-2-1.3-2.4-1.3-1-.1-2 .6-2.5.6s-1.3-.6-2.2-.6c-1.1 0-2.2.7-2.8 1.7-1.2 2.1-.3 5.2.9 6.9.6.8 1.2 1.7 2.1 1.7.8 0 1.2-.5 2.2-.5s1.3.5 2.2.5c.9 0 1.5-.9 2-1.7.6-.9.9-1.8.9-1.9 0 0-1.8-.7-1.8-2.9zM9.6 3.6c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.3-.7 2.1.8.1 1.5-.4 2-1z"/></svg>']};
function soc(){if(!prov.length)return'';return `<div class="acor"><span>${esc(tx('orL'))}</span></div><div class="acsoc">${prov.map(p=>`<button class="ghost px" type="button" data-oauth="${p}">${OAUTH[p][1]}<span>${esc(tx('withP').replace('{p}',OAUTH[p][0]))}</span></button>`).join('')}</div>`}
async function oauth(p){if(!sb)return;try{const {error}=await sb.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}});if(error)throw error}catch(e){draw(String(e.message||e))}}
async function loadProv(){try{const r=await fetch(CFG.supabaseUrl+'/auth/v1/settings',{headers:{apikey:CFG.supabaseKey}});const j=await r.json();prov=['google','apple','github'].filter(p=>j.external&&j.external[p]);if($('acm')&&$('acm').classList.contains('open')&&(mode==='login'||mode==='signup'))draw()}catch(e){}}
function open(m,opts={}){if(!enabled)return;mode=m;intro=!!opts.intro;draw();$('acm').classList.add('open');setTimeout(()=>{const i=$('acm').querySelector('input');i&&i.focus()},60)}
function closeM(){$('acm').classList.remove('open');busy=false}
function draw(msg='',ok=false){
 const f=(id,type,lbl,ac,extra='')=>`<label class="acf"><span>${esc(lbl)}</span><input id="${id}" type="${type}" autocomplete="${ac}" ${extra}></label>`;
 const m=msg?`<p class="acmsg ${ok?'ok':''}" role="alert">${esc(msg)}</p>`:'';
 let h='';
 const uf=`<label class="acf"><span>${esc(tx('uname'))}</span><span class="unwrap"><i>@</i><input id="acU" type="text" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="20" required value="${esc(mode==='uname'?(uname||''):'')}"></span><small id="acUo" class="unst">${esc(tx('unameHint'))}</small></label>`;
 if(mode==='invite')h=`<h2>${esc(tx('invT'))}</h2><p class="sub">${esc(tx('invD'))}</p><ul class="invl">${tx('invL').map(x=>`<li><span>✓</span>${esc(x)}</li>`).join('')}</ul><div class="acbtns"><button class="btn" data-acct="signup">${esc(tx('invGo'))}</button><button class="ghost px" data-acct="close">${esc(tx('invLater'))}</button></div>${soc()}`;
 if(mode==='uname')h=`<h2>${esc(tx('unameT'))}</h2><p class="sub">${esc(tx('unameD'))}</p><form id="acForm">${uf}${m}<div class="acbtns"><button class="btn" type="submit" ${ok?'hidden':''}>${esc(tx('save'))}</button>${ok||uname?`<button class="ghost px" type="button" data-acct="close">${esc(ok?'OK':tx('cancel'))}</button>`:''}</div></form>`;
 if(mode==='signup')h=`<h2>${esc(intro?tx('nudgeT'):tx('signup'))}</h2><p class="sub">${esc(intro?tx('nudgeD'):tx('signupD'))}</p><form id="acForm">${uf}${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${f('acP','password',tx('pw'),'new-password','required minlength="8" placeholder="'+esc(tx('pwHint'))+'"')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('signup'))}</button>${intro?`<button class="ghost px" type="button" data-acct="close">${esc(tx('later'))}</button>`:''}</div></form>${soc()}<p class="acalt">${esc(tx('haveAcc'))} <button class="lnk" data-acct="login">${esc(tx('login'))}</button></p><p class="acleg">${esc(tx('privNote'))} <a href="datenschutz.html" target="_blank" rel="noopener">${esc(tx('priv'))}</a> · <a href="impressum.html" target="_blank" rel="noopener">${esc(tx('imp'))}</a></p>`;
 if(mode==='login')h=`<h2>${esc(tx('login'))}</h2><p class="sub">${esc(tx('loginD'))}</p><form id="acForm">${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${f('acP','password',tx('pw'),'current-password','required')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('login'))}</button></div></form>${soc()}<p class="acalt"><button class="lnk" data-acct="forgot">${esc(tx('forgot'))}</button></p><p class="acalt">${esc(tx('noAcc'))} <button class="lnk" data-acct="signup">${esc(tx('signup'))}</button></p>`;
 if(mode==='forgot')h=`<h2>${esc(tx('forgot'))}</h2><p class="sub">${esc(tx('forgotD'))}</p><form id="acForm">${f('acE','email',tx('email'),'email','required value="'+esc(mail)+'"')}${m}<div class="acbtns"><button class="btn" type="submit">${esc(tx('sendLink'))}</button><button class="ghost px" type="button" data-acct="login">${esc(tx('back'))}</button></div></form>`;
 if(mode==='sent')h=`<h2>${esc(tx('sentT'))}</h2><p class="sub">${esc(tx('sentD',{e:mail}))}</p><div class="acbtns"><button class="btn" data-acct="close">OK</button></div>`;
 if(mode==='newpw')h=`<h2>${esc(tx('newpwT'))}</h2><p class="sub">${esc(tx('newpwD'))}</p><form id="acForm">${f('acP','password',tx('pw2'),'new-password','required minlength="8" placeholder="'+esc(tx('pwHint'))+'"')}${m}<div class="acbtns"><button class="btn" type="submit" ${ok?'hidden':''}>${esc(tx('save'))}</button><button class="ghost px" type="button" data-acct="close">${esc(ok?'OK':tx('cancel'))}</button></div></form>`;
 if(mode==='logout')h=`<h2>${esc(tx('logoutT'))}</h2><p class="sub">${esc(tx('logoutD'))}</p>${m}<div class="acbtns"><button class="btn" data-acct="logoutY">${esc(tx('logout'))}</button><button class="ghost px" data-acct="close">${esc(tx('cancel'))}</button></div>`;
 if(mode==='delete')h=`<h2>${esc(tx('delT'))}</h2><p class="sub">${esc(tx('delD'))}</p><form id="acForm">${f('acD','text',tx('delType'),'off','required')}${m}<div class="acbtns"><button class="btn red" type="submit">${esc(tx('delGo'))}</button><button class="ghost px" type="button" data-acct="close">${esc(tx('cancel'))}</button></div></form>`;
 $('acIn').innerHTML=h;unWatch();
}
async function submit(){
 if(busy)return;const e=$('acE'),p=$('acP');if(e)mail=e.value.trim();
 busy=true;const btn=$('acForm').querySelector('[type=submit]');btn.disabled=true;
 try{
  if(mode==='uname'){const v=unClean($('acU').value);if(!unValid(v))throw new Error('bad');if(v!==uname){if(!await unFree(v))throw new Error('taken');await claim(v)}draw(tx('unameSaved'),true);return}
  if(mode==='signup'){
   const un=unClean($('acU').value);if(!unValid(un))throw new Error('bad');if(!await unFree(un))throw new Error('taken');
   if(p.value.length<8)throw new Error('password');
   const {data,error}=await sb.auth.signUp({email:mail,password:p.value,options:{emailRedirectTo:redirect(),data:{username:un}}});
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
 }catch(err){showErr(err.message===tx('delType')?err.message:errMsg(err))}
 finally{busy=false;const b=$('acForm')&&$('acForm').querySelector('[type=submit]');if(b)b.disabled=false}
}
function showErr(msg){const f=$('acForm');if(!f)return draw(msg);let el=f.querySelector('.acmsg');if(!el){el=document.createElement('p');el.className='acmsg';el.setAttribute('role','alert');f.querySelector('.acbtns').before(el)}el.className='acmsg';el.textContent=msg}
function wipe(){user=null;H.wipe&&H.wipe()}
async function logout(){if(busy)return;busy=true;try{await pushNow()}catch(e){}await sb.auth.signOut().catch(()=>{});wipe()}

function nudge(){
 if(!enabled||user)return;const S=H.getState();
 const n=Object.values(S.done||{}).reduce((a,x)=>a+(x||[]).length,0);
 if(S._nudged||n<1)return;S._nudged=1;H.save&&H.save();open('invite');
}

function mount(hooks){
 H=hooks;
 document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="acm" role="dialog" aria-modal="true"><div class="win px acwin"><div class="tbar"><span>orbitcode://account</span><button id="acX" aria-label="×">×</button></div><div class="obin" id="acIn"></div></div></div>`);
 $('acX').onclick=closeM;
 $('acm').addEventListener('submit',e=>{e.preventDefault();submit()});
 document.addEventListener('click',e=>{
  const o=e.target.closest('[data-oauth]');if(o)return oauth(o.dataset.oauth);
  const b=e.target.closest('[data-acct]');if(!b)return;const a=b.dataset.acct;
  if(a==='close')return closeM();
  if(a==='subs'){b.querySelector('.soon')&&b.querySelector('.soon').animate([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:300});return}
  if(a==='logoutY')return logout();
  if(a==='login'||a==='signup'||a==='forgot'||a==='uname'){if($('acE'))mail=$('acE').value.trim();if($('acm').classList.contains('open')){mode=a;intro=false;draw();const i=$('acm').querySelector('input');i&&i.focus();return}}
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
 render();loadProv();
}
window.Acct={get sb(){return sb},get enabled(){return enabled},get user(){return user},get username(){return uname},mount,push,nudge,open,render,headBtn};
})();
