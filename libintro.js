/* Orbitcode – Code Library: Eingangsanimation.
   Flug durchs All → Archiv-Station → Türen öffnen sich → Halle mit Alien-Bibliothekaren.
   Alles wird live in ein kleines Canvas gezeichnet und pixelig hochskaliert (kein Bild, kein Video).
   LibIntro.play({short,crew,hi,skip}) → Promise, die nach Ende oder Überspringen erfüllt wird. */
(function(){
const BOOK=['#ff5c8a','#ffd166','#5ef2c1','#8fc2ff','#c3a6ff','#ff9a4d','#7ee081'];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeIn=t=>t*t*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
function rng(s){return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}

const CSS=`
#libIntro{position:fixed;inset:0;z-index:80;background:transparent;overflow:hidden;transition:opacity .4s}
#libIntro canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#libIntro .liSkip{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));min-height:46px;padding:8px 16px;font-weight:700;z-index:2}
#libIntro .liTitle{position:absolute;left:0;right:0;top:12%;text-align:center;font:clamp(28px,6vw,54px)/1 "VT323",monospace;letter-spacing:.12em;color:#ffe9a8;text-shadow:0 0 14px rgba(255,209,102,.8),3px 3px 0 #000;opacity:0;transition:opacity .35s}
#libIntro .liBub{position:absolute;transform:translate(-50%,-100%);padding:8px 12px;max-width:min(260px,44vw);background:#0b1238;border:2px solid #cfe6ff;box-shadow:4px 4px 0 #000;font-size:15px;line-height:1.3;opacity:0;transition:opacity .25s,transform .25s;text-align:center}
#libIntro .liBub b{display:block;color:#ffd166;font-size:13px}
#libIntro .liBub.on{opacity:1;transform:translate(-50%,-112%)}
#libIntro .liBub::after{content:'';position:absolute;left:50%;bottom:-10px;margin-left:-6px;border:6px solid transparent;border-top-color:#cfe6ff}
`;

function alienImg(look){
 return new Promise(res=>{if(!window.Alien){res(null);return}
  const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Alien.svg(look).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));});
}

function play(o){
 return new Promise(done=>{
  if(!document.getElementById('libIntroCss')){const s=document.createElement('style');s.id='libIntroCss';s.textContent=CSS;document.head.appendChild(s)}
  const box=document.createElement('div');box.id='libIntro';box.setAttribute('aria-hidden','true');
  box.innerHTML=`<canvas></canvas><div class="liTitle">CODE LIBRARY</div><button class="ghost px liSkip" type="button">${o.skip||'Skip'} ⏭</button>`;
  document.body.appendChild(box);
  const cv=box.querySelector('canvas'),g=cv.getContext('2d'),title=box.querySelector('.liTitle'),skipB=box.querySelector('.liSkip');
  skipB.setAttribute('aria-hidden','false');skipB.focus({preventScroll:true});
  let W,H,P;
  function size(){P=Math.max(2,Math.round(Math.min(innerWidth,innerHeight)/170));W=Math.ceil(innerWidth/P);H=Math.ceil(innerHeight/P);cv.width=W;cv.height=H;g.imageSmoothingEnabled=false}
  size();addEventListener('resize',size);
  const crew=(o.crew||[]).slice(0,4),imgs=[];crew.forEach((c,i)=>alienImg(c.look).then(im=>imgs[i]=im));
  const bubs=crew.slice(0,2).map((c,i)=>{const d=document.createElement('div');d.className='liBub';d.innerHTML=`<b>${esc(c.n)}</b>${esc((o.hi||[])[i]||'')}`;box.appendChild(d);return d});
  const R=rng(7),stars=[...Array(160)].map(()=>({a:R()*Math.PI*2,d:R(),z:.2+R()*.8,c:R()<.15?'#ffd166':R()<.3?'#8fc2ff':'#eaf3ff'}));
  const shelfR=rng(42),shelf=[...Array(400)].map(()=>({c:BOOK[shelfR()*BOOK.length|0],w:1+(shelfR()*2|0),h:.6+shelfR()*.4}));
  const floaters=[...Array(9)].map((_,i)=>({x:.1+R()*.8,y:.15+R()*.4,c:BOOK[i%BOOK.length],p:R()*6.28,s:.6+R()*.6}));
  const short=!!o.short;
  const narrow=innerWidth<560;
  const D=short?{warp:[0,0],app:[0,0],door:[0,.45],zoom:[.3,.7],in:[.55,2.6],al:.7,bub:1,end:2.5}:{warp:[0,1.4],app:[.8,2.7],door:[2.5,3.1],zoom:[3.0,3.5],in:[3.35,5.3],al:3.6,bub:3.95,end:narrow?5.6:5.2};
  const t0=performance.now();let raf=0,over=false;
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const disc=(cx,cy,r,c,half)=>{g.fillStyle=c;r=Math.round(r);for(let y=-r;y<=(half?0:r);y++){const w=Math.floor(Math.sqrt(r*r-y*y));g.fillRect(Math.round(cx-w),Math.round(cy+y),2*w+1,1)}};
  const ring=(cx,cy,rx,ry,c,front)=>{g.fillStyle=c;for(let i=0;i<=180;i++){const a=i/180*Math.PI*(front?1:-1);const x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;g.fillRect(Math.round(x),Math.round(y),2,1)}};
  const gem=(x,y,s,c)=>{for(let i=0;i<=s;i++){rect(x-i,y-s+i,2*i+1,1,c);rect(x-i,y+s-i,2*i+1,1,c)}};

  function space(t,warp){
   rect(0,0,W,H,'#060818');
   const cx=W/2,cy=H/2,m=Math.max(W,H)*.75;
   for(const s of stars){const d=(s.d+t*.05*(1+warp*14)*s.z)%1;const r=d*d*m;const x=cx+Math.cos(s.a)*r,y=cy+Math.sin(s.a)*r;
    const len=1+warp*d*16*s.z;g.fillStyle=s.c;g.globalAlpha=clamp(d*2.2);
    for(let k=0;k<len;k+=1){g.fillRect(Math.round(cx+Math.cos(s.a)*(r-k)),Math.round(cy+Math.sin(s.a)*(r-k)),1,1)}g.globalAlpha=1}
  }
  function station(cx,cy,s,door,t){
   if(s<2){rect(cx,cy,1,1,'#ffd166');return}
   g.globalAlpha=.5;disc(cx,cy,s*1.25,'#1a1446');g.globalAlpha=1;
   ring(cx,cy+s*.05,s*1.55,s*.32,'#4f7dff',false);
   rect(cx-s*.05,cy-s*1.35,Math.max(1,s*.1),s*.45,'#9db1dc');
   const pul=.5+.5*Math.sin(t*5);gem(cx,cy-s*1.42,Math.max(1,s*.12),pul>.5?'#5ef2c1':'#8fc2ff');
   disc(cx,cy,s,'#25306a',true);disc(cx-s*.08,cy-s*.06,s*.86,'#1b2552',true);
   for(let row=0;row<3;row++){const yy=cy-s*(.72-row*.24),half=Math.sqrt(Math.max(0,1-Math.pow((cy-yy)/s,2)))*s*.8;
    rect(cx-half,yy-s*.13,half*2,s*.15,'#0d1336');
    let x=cx-half+1,k=row*37;while(x<cx+half-1){const b=shelf[k++%shelf.length];const bw=Math.max(1,b.w*s/40);rect(x,yy-s*.13*b.h+1,bw,s*.13*b.h-1,b.c);x+=bw+Math.max(0,s/60)}}
   rect(cx-s*1.02,cy,s*2.04,Math.max(2,s*.1),'#8fc2ff');
   rect(cx-s*.86,cy+s*.1,s*1.72,s*.3,'#141b45');
   rect(cx-s*.7,cy+s*.4,s*1.4,Math.max(1,s*.06),'#25306a');
   const dw=s*.36,dh=s*.46,dx=cx-dw/2,dy=cy-dh+s*.4;
   rect(dx-2,dy-2,dw+4,dh+2,'#8fc2ff');
   const glow=g.createLinearGradient(0,dy,0,dy+dh);glow.addColorStop(0,'#fff6cf');glow.addColorStop(1,'#ffb347');g.fillStyle=glow;g.fillRect(Math.round(dx),Math.round(dy),Math.round(dw),Math.round(dh));
   const open=ease(door)*dw/2;rect(dx,dy,dw/2-open,dh,'#3a4677');rect(dx+dw/2+open,dy,dw/2-open,dh,'#3a4677');
   if(door<.05)rect(cx,dy,1,dh,'#8fc2ff');
   ring(cx,cy+s*.05,s*1.55,s*.32,'#8fc2ff',true);
   for(let i=0;i<5;i++){const a=t*.8+i*1.256;gem(cx+Math.cos(a)*s*1.75,cy-s*.2+Math.sin(a)*s*.42,Math.max(1,s*.06),BOOK[i])}
   return{dx,dy,dw,dh};
  }
  let SC=null;
  function hall(t,k){
   const cam=1.25-.25*ease(clamp(k*1.6));
   if(window.LibScene){
    if(!SC){const sw=Math.ceil(W*LibScene.H/H);SC={S:LibScene._build(Math.max(150,Math.min(520,sw))),c:document.createElement('canvas')};SC.c.width=SC.S.W;SC.c.height=LibScene.H}
    const sg=SC.c.getContext('2d');LibScene._frame(sg,SC.S,t);
    const sc=Math.max(Math.min(H/LibScene.H,Math.max(W/SC.S.W,H/LibScene.H*.62)),W/SC.S.W)*cam,dw=SC.S.W*sc,dh=LibScene.H*sc;
    const top=Math.round(H-dh+(cam-1)*dh*.35);
    if(top>0){ // hohe Bildschirme: Kuppeldecke mit Holzbalken über der Szene
     g.fillStyle='#120f2a';g.fillRect(0,0,W,top+2);
     g.fillStyle='#2a1a3a';for(let i=-6;i<=6;i++){const x0=W/2+i*W*.09;for(let y=0;y<top+2;y++){const x=Math.round(W/2+(x0-W/2)*(1+y/(top+1)*1.6));g.fillRect(x,y,1,1)}}
     g.fillStyle='#3d2214';g.fillRect(0,top-2,W,2);g.fillStyle='#875531';g.fillRect(0,top-2,W,1);
     for(let i=0;i<5;i++){const x=Math.round(W*(.1+i*.2)),len=Math.round(top*(.35+.25*((i*7)%3)/2));g.fillStyle='#6c6a9a';g.fillRect(x,0,1,len);
      const on=Math.sin(t*6+i*2)>-.6;g.fillStyle=on?'#ffd166':'#c98f2e';g.fillRect(x-1,len,3,3);g.fillStyle='#fff1c4';g.fillRect(x,len+1,1,1)}
    }
    g.imageSmoothingEnabled=false;g.drawImage(SC.c,Math.round((W-dw)/2),top,Math.round(dw),Math.round(dh));
    return;
   }
   const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#120b33');bg.addColorStop(.7,'#24124a');bg.addColorStop(1,'#3a1d52');g.fillStyle=bg;g.fillRect(0,0,W,H);
   const cx=W/2,hz=H*.58;
   for(let i=0;i<3;i++){const sw=W*.12,x=cx-W*.18+i*W*.13,y=H*.18;g.globalAlpha=.35+.15*Math.sin(t*3+i);rect(x,y,sw,H*.1,'#5ddcff');g.globalAlpha=.8;for(let l=0;l<3;l++)rect(x+2,y+3+l*3,sw*(.4+.15*((i+l)%3)),1,'#eaf3ff');g.globalAlpha=1}
   const sideW=W*(W<H?.22:.34)*cam;let idx=0;
   for(const side of [-1,1]){const x0=side<0?0:W-sideW;
    for(let r=0;r<6;r++){const y=H*.06+r*H*.13*cam-(cam-1)*H*.2;rect(x0,y+H*.1,sideW,2,'#6b4a2a');
     let x=x0+2;while(x<x0+sideW-2){const b=shelf[idx++%shelf.length];const bw=b.w*Math.max(1,P>3?1:2);const bh=H*.1*b.h;rect(x,y+H*.1-bh,bw,bh,b.c);x+=bw+1}}}
   rect(0,hz+H*.2,W,H,'#1a0f33');
   {const fy=hz+H*.3,fr=Math.min(W,H)*.42;const fg=g.createRadialGradient(cx,fy,0,cx,fy,fr);fg.addColorStop(0,'rgba(255,209,102,.45)');fg.addColorStop(.55,'rgba(255,179,71,.14)');fg.addColorStop(1,'rgba(255,179,71,0)');g.save();g.translate(cx,fy);g.scale(1,.38);g.translate(-cx,-fy);g.fillStyle=fg;g.fillRect(cx-fr,fy-fr,fr*2,fr*2);g.restore()}
   for(const f of floaters){const x=f.x*W,y=f.y*H+Math.sin(t*2+f.p)*3;const s=Math.max(3,Math.min(W,H)*.03*f.s);rect(x,y,s*1.4,s,f.c);rect(x+1,y+1,s*1.4-2,1,'#fff6cf');rect(x+s*.7,y,1,s,'#0b0f2c')}
   for(let i=0;i<4;i++){const a=t*1.2+i*1.6;gem(cx+Math.cos(a)*W*.3,H*.42+Math.sin(a*1.3)*H*.06,Math.max(1,Math.min(W,H)*.012),i%2?'#5ef2c1':'#c3a6ff')}
  }
  function aliens(t,start){
   const n=crew.length;if(!n)return [];
   const sz=Math.round(Math.min(W*.22,H*.2)),gap=sz*.15,tot=n*sz+(n-1)*gap,x0=W/2-tot/2,yb=H*.84;
   const pos=[];
   crew.forEach((c,i)=>{const k=seg(t,start+i*.12,start+i*.12+.35);if(k<=0){pos.push(null);return}
    const pop=k<1?Math.sin(k*Math.PI*.5)*(1+.25*Math.sin(k*Math.PI)):1;
    const bob=Math.sin(t*4+i*1.7)*sz*.04,hop=i===0?Math.abs(Math.sin(t*5))*sz*.06:0;
    const w=sz*pop,x=x0+i*(sz+gap)+(sz-w)/2,y=yb-w-bob-hop;
    g.globalAlpha=.35;rect(x+w*.15,yb+1,w*.7,Math.max(1,sz*.05),'#000');g.globalAlpha=1;
    const im=imgs[i];
    if(im){g.save();const rot=i===1?Math.sin(t*6)*.12:0;g.translate(x+w/2,y+w);g.rotate(rot);g.drawImage(im,-w/2,-w,w,w);g.restore()}
    else rect(x,y,w,w,'#7ee081');
    pos.push({x:(x+w/2)*P,y:y*P});});
   return pos;
  }
  function frame(now){
   if(over)return;
   const t=(now-t0)/1000;
   const fadeIn=short?1:clamp(t/.35);
   if(t<D.in[0]){
    const warp=short?0:Math.sin(seg(t,D.warp[0],D.warp[1])*Math.PI)*(t<D.app[0]?1:1-seg(t,D.app[0],D.app[0]+.6));
    space(t,warp);
    const a=short?1:easeIn(seg(t,D.app[0],D.app[1]));
    if(short||t>D.app[0]){
     const m=Math.min(W,H),s=Math.max(1,(short?.42:.02+a*.4)*m);
     const zk=easeIn(seg(t,D.zoom[0],D.zoom[1]));
     const cx=W/2,cy=H*.55;
     g.save();
     if(zk>0){const sc=1+zk*9;const dy=cy-s*.06+s*.4-s*.23;g.translate(cx,dy);g.scale(sc,sc);g.translate(-cx,-dy)}
     station(cx,cy,s,seg(t,D.door[0],D.door[1]),t);
     g.restore();
     if(zk>.6){g.globalAlpha=(zk-.6)/.4;rect(0,0,W,H,'#fff1c4');g.globalAlpha=1}
    }
    title.style.opacity=!short&&t>D.app[0]+.4&&t<D.door[1]?1:0;
   }else{
    const k=seg(t,D.in[0],D.in[1]);hall(t,k);
    const fl=1-seg(t,D.in[0],D.in[0]+.35);if(fl>0){g.globalAlpha=fl;rect(0,0,W,H,'#fff1c4');g.globalAlpha=1}
    title.style.opacity=0;
    const pos=aliens(t,D.al);
    bubs.forEach((b,i)=>{const p=pos[i];const on=p&&(narrow?(short?i===0&&t>D.bub:t>D.bub+i*.85&&(i===bubs.length-1||t<D.bub+(i+1)*.85)):t>D.bub+i*.35);if(on){const hw=b.offsetWidth/2+8;b.style.left=Math.min(innerWidth-hw,Math.max(hw,p.x))+'px';b.style.top=p.y+'px'}b.classList.toggle('on',!!on)});
   }
   cv.style.opacity=fadeIn;
   if(t>=D.end){end();return}
   raf=requestAnimationFrame(frame);
  }
  function end(){if(over)return;over=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('keydown',key,true);box.style.opacity=0;setTimeout(()=>box.remove(),420);done()}
  function key(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();end()}}
  skipB.addEventListener('click',end);addEventListener('keydown',key,true);
  raf=requestAnimationFrame(frame);
 });
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.LibIntro={play};
})();
