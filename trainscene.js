/* Orbitcode – Pixel-Art-Hintergrund des Trainings: Abenddämmerung auf einem fremden Ödland.
   Auf einem Felsen ruht der Trainingswächter, ein goldenes Tentakelwesen mit vielen Augen.
   Selbst gezeichnet (prozedural, Retro-Raster). TrainScene.bg(true/false) schaltet die Szene. */
(function(){
'use strict';
const H=100,GL=64; // Horizont/Boden
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const nh=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=nh(xi,yi),b=nh(xi+1,yi),c=nh(xi,yi+1),d=nh(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>{let s=0,a=.5,f=1;for(let i=0;i<4;i++){s+=a*vn(x*f,y*f);f*=2;a*=.5}return s};
const bay=(x,y)=>(BAYER[((x+256)&3)+(((y+256)&3)<<2)]+.5)/16;
const SKY=['#0c0608','#1c0a0c','#341210','#561c12','#7e2c14','#a8441a','#cc6422','#e88a34','#f4b058'];
const CL=['#2a0e0c','#4a1810','#73301a','#a34c22','#d07a34'];
const ROCK=['#120a0a','#22140f','#3a2216','#5a3620','#7e5030','#a06a3c'];
const GROUND=['#0e0806','#1a100a','#2a1a0e','#3e2a16','#58401e','#76582a'];
const GOLD=['#2e1e06','#5a3c0c','#8a6214','#b88a22','#dcb238','#f4d870','#fff2b0'];
const EYE=['#2a0606','#6a1010','#b02020','#ff5a3a','#ffd0a0'];

function build(W,TY,BOT){
 TY=Math.max(0,TY|0);BOT=Math.max(0,BOT|0);const HT=TY+H+BOT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=HT;const g=cv.getContext('2d');g.translate(0,TY);
 const r=rng(91),top=-TY,cx=Math.round(W/2);
 const R=(x,y,w,h,c,G)=>{if(w<=0||h<=0)return;(G||g).fillStyle=c;(G||g).fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(x,y,c,G)=>R(x,y,1,1,c,G);
 const pick=(pal,v,x,y)=>pal[Math.max(0,Math.min(pal.length-1,Math.floor(v*(pal.length-1)+bay(x,y)*.95)))];
 /* Himmel: dunkel oben, glühendes Band über dem Horizont */
 for(let y=top;y<GL;y++){const t=(y-top)/(GL-top);const v=Math.pow(t,1.8)*.95;for(let x=0;x<W;x++)P(x,y,pick(SKY,v,x,y))}
 // Sterne ganz oben
 for(let i=0;i<W*TY/80;i++){const y=top+r()*TY*.6|0;P(r()*W|0,y,r()<.3?'#f4d0b0':'#6a3a3a')}
 /* Wolkenschicht (eigene Ebene, zieht langsam) */
 const cl=document.createElement('canvas');cl.width=W;cl.height=HT;const gc=cl.getContext('2d');gc.translate(0,TY);
 const cTop=Math.max(top,GL-60);
 for(let y=cTop;y<GL-6;y++){const t=(y-cTop)/(GL-6-cTop);for(let x=0;x<W;x++){
  const xx=(x+W)%W;const n=fbm(xx/34,y/5.5)*.75+fbm((xx+W)/34,y/5.5)*0; // horizontal gestreckte Streifen
  const s=n+.25*Math.sin(y*.55+xx*.01)-.5;if(s<=0)continue;
  const lit=Math.min(1,s*2.2)*(.25+t*.8);if(bay(x,y)>Math.min(1,s*3))continue;P(x,y,pick(CL,lit,x,y),gc)}}
 /* Ferne Tafelberge */
 const mesa=(x0,w,h,base,pal,G)=>{const tp=base-h;for(let x=0;x<w;x++){const e=Math.min(x,w-1-x);const hh=e<4?h-(4-e)*1.2:h;const yy=Math.round(base-hh+Math.sin(x*.7)*.6);
   for(let y=yy;y<base;y++){const lit=(y===yy?.9:x/w*.35+.15);P(x0+x,y,pick(pal,lit,x0+x,y),G)}}};
 for(let k=0;k<Math.ceil(W/60)+1;k++){const x0=k*60+((k*37)%25)-20;mesa(x0,26+((k*13)%20),10+((k*7)%8),GL,['#1c0c0c','#2c1410','#4a2014','#6a3018'])}
 for(let k=0;k<Math.ceil(W/90)+1;k++){const x0=k*90+((k*53)%40)-30;mesa(x0,34+((k*11)%24),6+((k*5)%6),GL+1,['#140a0a','#22120e','#361c12','#522a16'])}
 /* Boden mit Kies und Rissen */
 for(let y=GL;y<H+BOT;y++){const t=Math.min(1,(y-GL)/(H-GL+BOT*.4));for(let x=0;x<W;x++){
  const n=fbm(x/9,y/4);const glow=Math.max(0,1-Math.abs(x-cx)/(W*.6))*Math.max(0,1-(y-GL)/30);
  const v=Math.max(0,Math.min(1,.15+n*.45+glow*.4-t*.55));P(x,y,pick(GROUND,v,x,y))}}
 for(let i=0;i<W*(H-GL)/70;i++){const x=r()*W|0,y=GL+2+r()*(H-GL)|0;P(x,y,r()<.4?'#8a6c3a':'#0c0604')}
 for(let k=0;k<Math.ceil(W/45);k++){let x=r()*W,y=GL+6+r()*(26+BOT*.4);for(let s=0;s<16;s++){P(x,y,'#0e0806');x+=r()<.5?1:-1;y+=r()<.45?1:0}}
 /* Felsen links und rechts im Vordergrund */
 const boulder=(x0,y0,rw,rh)=>{for(let y=-rh;y<=rh;y++)for(let x=-rw;x<=rw;x++){const q=(x*x)/(rw*rw)+(y*y)/(rh*rh)+fbm((x0+x)/4,(y0+y)/4)*.35-.15;if(q>1||y>rh*.8)continue;const lit=.85-(x+rw)/(rw*2)*.15+(x/rw)*.25-(y/rh)*.35-q*.3;P(x0+x,y0+y,pick(ROCK,lit,x0+x,y0+y))}};
 boulder(Math.round(W*.08),GL+18,16,10);boulder(Math.round(W*.94),GL+14,20,12);boulder(Math.round(W*.2),GL+28,9,5);boulder(Math.round(W*.8),GL+30,11,6);
 // Sockelfelsen unter dem Wächter
 boulder(cx,GL+6,30,8);
 /* Verstreute Überreste: alte Roboterhelme und Kristalle */
 const helm=(x,y)=>{for(let yy=-3;yy<=0;yy++)for(let xx=-4;xx<=4;xx++){if(xx*xx/16+yy*yy/9>1)continue;P(x+xx,y+yy,xx<0?'#5a5a66':'#3a3a44')}R(x-2,y-2,4,1,'#1a6a6a');P(x-2,y-2,'#5ad8c8');P(x-3,y-3,'#8a8a96')};
 helm(Math.round(W*.3),GL+22);helm(Math.round(W*.68),GL+26);
 const crystal=(x,y,h,c1,c2)=>{for(let j=0;j<h;j++){const w=Math.max(0,Math.round((1-j/h)*2));R(x-w,y-j,w+1,1,c1);R(x+1,y-j,w,1,c2)}};
 const crys=[];for(const [fx,dy] of [[.36,14],[.62,12],[.15,10],[.86,20]]){const x=Math.round(W*fx),y=GL+dy;crystal(x,y,6,'#e86a3a','#8a2a1a');crystal(x+3,y+1,4,'#f49a5a','#a43a1a');crys.push([x,y-5])}
 /* Wächter: Körper als eigenes Sprite, Tentakel und Augen jedes Bild */
 const bx=cx,by=GL-8,BRx=22,BRy=17;
 const body=document.createElement('canvas');body.width=W;body.height=HT;const gb=body.getContext('2d');gb.translate(0,TY);
 for(let y=-BRy;y<=4;y++)for(let x=-BRx;x<=BRx;x++){const q=(x*x)/(BRx*BRx)+(y*y)/(BRy*BRy);if(q>1)continue;
  const nz=Math.sqrt(1-Math.min(1,q));let lit=.25+nz*.45+(-x/BRx)*.18+(-y/BRy)*.12;
  // Segmente wie bei einer Kürbisschale
  const ang=Math.atan2(y*1.2,x),seg=Math.abs(Math.sin(ang*5+.3));if(seg<.1&&y<-1)lit-=.4;else if(seg>.92&&y<-1)lit+=.15;if(q>.86)lit-=.3;
  if(y>1)lit-=.25;P(bx+x,by+y,pick(GOLD,lit,bx+x,by+y),gb)}
 // Rillen von oben
 
 // Glanzlicht
 R(bx-10,by-13,5,1,GOLD[6],gb);R(bx-13,by-11,4,1,GOLD[5],gb);R(bx-14,by-9,2,1,GOLD[5],gb);
 // Augenhöhlen
 const eyes=[[-13,-2,2],[-6,0,3],[6,0,3],[13,-2,2],[0,-7,3],[-8,-8,1],[8,-8,1]];
 eyes.forEach(([ex,ey,er])=>{for(let y=-er-1;y<=er+1;y++)for(let x=-er-1;x<=er+1;x++)if(x*x+y*y<=(er+1)*(er+1))P(bx+ex+x,by+ey+y,GOLD[0],gb)});
 // Tentakel-Definition: Wurzel, Länge, Grundwinkel, Krümmung
 const tents=[[-18,3,34,3.0,-.5],[-10,4,26,2.6,-.8],[10,4,26,.54,.8],[18,3,34,.14,.5],[-19,-5,30,3.5,1.5],[19,-5,30,-.36,-1.5]];
 // Scheiben-Sprites für Tentakelsegmente
 const disc=[];for(let rr=1;rr<=4;rr++){const c=document.createElement('canvas');c.width=c.height=rr*2+1;const gd=c.getContext('2d');
  for(let y=-rr;y<=rr;y++)for(let x=-rr;x<=rr;x++){const q=(x*x+y*y)/(rr*rr);if(q>1.05)continue;const lit=q>.7&&rr>1?.05:.8-q*.4+(-x-y)/(rr*3);P(x+rr,y+rr,pick(GOLD,lit,x,y),gd)}disc.push(c)}
 const lightC=document.createElement('canvas');lightC.width=W;lightC.height=HT;{const gl=lightC.getContext('2d');const gg=gl.createRadialGradient(cx,TY+GL-14,4,cx,TY+GL-14,Math.max(70,W*.35));gg.addColorStop(0,'rgba(255,170,80,.35)');gg.addColorStop(.5,'rgba(200,80,30,.12)');gg.addColorStop(1,'rgba(0,0,0,0)');gl.fillStyle=gg;gl.fillRect(0,0,W,HT)}
 const embers=[];for(let i=0;i<Math.round(W/6);i++)embers.push([r()*W,GL-r()*50,r()*6.28,.4+r()*.8]);
 return {cv,cl,body,disc,lightC,tents,eyes,crys,embers,W,TY,HT,bx,by,cx};
}

function frame(g,S,t){
 g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);
 // Wolken ziehen
 const off=Math.round(t*1.2)%S.W;g.globalAlpha=.95;g.drawImage(S.cl,off,0);g.drawImage(S.cl,off-S.W,0);g.globalAlpha=1;
 g.save();g.globalCompositeOperation='lighter';g.drawImage(S.lightC,0,0);g.restore();
 g.translate(0,S.TY);
 const breath=Math.round(Math.sin(t*1.1)*.8);
 // hintere Tentakel (nach oben gerollt) zuerst, dann Körper, dann vordere
 const drawT=(T,i)=>{const [rx,ry,len,a0,curl]=T;let x=S.bx+rx,y=S.by+ry+breath,a=a0;const sw=Math.sin(t*1.3+i*1.7)*.35;
  const pts=[];for(let k=0;k<len;k++){const f=k/len;a+=(curl*.07+sw*.05)*(1+f);x+=Math.cos(a)*1.6;y+=Math.sin(a)*1.6;if(ry>=0&&y>S.by+16)y=S.by+16;pts.push([x,y,Math.max(1,Math.round(4-f*3.3))])}
   for(let k=pts.length-1;k>=0;k--){const [px,py,rr]=pts[k];const d=S.disc[rr-1];g.drawImage(d,Math.round(px)-rr,Math.round(py)-rr)}
  if(ry<0){const d=S.disc[0];g.drawImage(d,Math.round(x)-1,Math.round(y)-1)}};
 S.tents.forEach((T,i)=>{if(T[1]<0)drawT(T,i)});
 g.drawImage(S.body,0,S.TY,S.W,S.HT-S.TY,0,breath,S.W,S.HT-S.TY);
 // Augen: glühen, blinzeln einzeln, schauen langsam hin und her
 const look=Math.round(Math.sin(t*.4)*1);
 S.eyes.forEach(([ex,ey,er],i)=>{const blink=Math.sin(t*.7+i*2.3)>.97;const x=S.bx+ex,y=S.by+ey+breath;
  if(blink){g.fillStyle='#8a6214';g.fillRect(x-er,y,er*2+1,1);return}
  for(let yy=-er;yy<=er;yy++)for(let xx=-er;xx<=er;xx++){if(xx*xx+yy*yy>er*er)continue;const q=(xx*xx+yy*yy)/(er*er||1);g.fillStyle=EYE[Math.max(0,Math.min(4,Math.round(3.4-q*2.4)))];g.fillRect(x+xx,y+yy,1,1)}
  g.fillStyle='#ffe8c0';g.fillRect(x+look-(er>1?1:0),y-(er>1?1:0),1,1)});
 S.tents.forEach((T,i)=>{if(T[1]>=0)drawT(T,i)});
 // Kristalle pulsieren, Glut schwebt nach oben
 S.crys.forEach(([x,y],i)=>{const p=.5+.5*Math.sin(t*2+i*1.7);g.fillStyle=`rgba(255,140,80,${(.1+p*.25).toFixed(3)})`;g.fillRect(x-2,y-1,6,5)});
 S.embers.forEach(([x,y,p,s])=>{const Y=((y-t*3*s)%60+60)%60,X=x+Math.sin(t*.8+p)*3;const yy=GL-Y;if(Math.sin(t*1.5+p*3)>-.3){g.fillStyle=Y>40?'rgba(255,190,110,.45)':'rgba(255,150,70,.85)';g.fillRect(Math.round(X),Math.round(yy),1,1)}});
 g.setTransform(1,0,0,1,0,0);
}

let BG=null,bgT=0,raf=0,last=0;const CACHE={};
function loop(ts){
 if(!BG||BG.style.display==='none'){raf=0;return}
 raf=requestAnimationFrame(loop);if(ts-last<110)return;last=ts;
 if(document.hidden||(window.TrainScene.calm&&window.TrainScene.calm()))return;
 frame(BG.getContext('2d'),BG._S,ts/1000);
}
function bg(on){
 document.body.classList.toggle('intrain',!!on);
 if(!on){if(BG)BG.style.display='none';return}
 if(!BG){BG=document.createElement('canvas');BG.id='trainBg';BG.setAttribute('aria-hidden','true');const sky=document.getElementById('sky');(sky&&sky.parentNode?sky.parentNode.insertBefore(BG,sky.nextSibling):document.body.prepend(BG));
  addEventListener('resize',()=>{clearTimeout(bgT);bgT=setTimeout(()=>{if(BG.style.display!=='none'){BG._k='';bg(true)}},200)})}
 BG.style.display='block';
 const sc=Math.min(innerWidth,innerHeight)<600?3:4,W=Math.max(150,Math.min(700,Math.ceil(innerWidth/sc)));
 const hero=Math.round(Math.max(200,Math.min(340,innerHeight*.38))),top0=(document.querySelector('header')||{offsetHeight:80}).offsetHeight||80;
 document.body.style.setProperty('--trhero',hero+'px');
 let TY=Math.round((top0+hero*.6)/sc)-(GL-14),off=0;if(TY<0){off=TY*sc;TY=0}
 const BOT=Math.max(0,Math.ceil(innerHeight/sc)-(TY+H)+Math.ceil(-off/sc));
 const k=W+'x'+TY+'x'+BOT;if(BG._k!==k){BG._k=k;BG._S=CACHE[k]||(CACHE[k]=build(W,TY,BOT));BG.width=W;BG.height=BG._S.HT}
 BG.style.top=off+'px';BG.style.width=(W*sc)+'px';BG.style.height=(BG._S.HT*sc)+'px';
 const g=BG.getContext('2d');g.imageSmoothingEnabled=false;frame(g,BG._S,performance.now()/1000);
 if(!raf)raf=requestAnimationFrame(loop);
}
const st=document.createElement('style');st.textContent=`#trainBg{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:0;image-rendering:pixelated;pointer-events:none;filter:brightness(.85);display:none}
body.intrain #sky{visibility:hidden}
body.intrain #v-train{padding-top:calc(var(--trhero,260px) - 70px)}
body.intrain #v-train>.vh{text-shadow:0 3px 0 #000,0 0 18px rgba(0,0,0,.9)}
body.intrain #v-train .card{--panel:rgba(26,14,10,.84);--line:rgba(196,140,70,.7);--hl:#f4c870;box-shadow:0 0 16px rgba(255,150,60,.18),inset 0 0 22px rgba(255,160,80,.06)}`;
document.head.appendChild(st);
window.TrainScene={bg,calm:null,_build:build,_frame:frame};
})();
