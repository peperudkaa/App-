/* Orbitcode – Pixel-Art-Hintergrund des Trainings: Abenddämmerung auf einem fremden Ödland.
   Eine verwitterte Engelsstatue, Trainingspuppen, ein Waffenständer und ein Lagerfeuer.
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
 
 const crystal=(x,y,h,c1,c2)=>{for(let j=0;j<h;j++){const w=Math.max(0,Math.round((1-j/h)*2));R(x-w,y-j,w+1,1,c1);R(x+1,y-j,w,1,c2)}};
 const crys=[];for(const [fx2,dy] of [[.4,16],[.15,12],[.88,22],[.55,30]]){const x=Math.round(W*fx2),y=GL+dy;R(x-2,y-2,5,2,'#3a2a20');R(x-1,y-3,3,1,'#5a4434');P(x-1,y-3,'#8a6a50')}
 /* Verwitterte Engelsstatue auf dem Felsen (Mitte) */
 const STN=['#140e0c','#2a201a','#463628','#665040','#8a7058','#b09070','#d4b48c'];
 const sp=(x,y,v)=>P(x,y,pick(STN,Math.max(0,Math.min(1,v)),x,y));
 const sx=cx,base=GL+2,sTop=GL-46;
 // Sockel
 for(let y=base-8;y<base;y++)for(let x=-12;x<=12;x++){let v=.35+(x/12)*.2+(y===base-8?.35:0);if(x===-12)v-=.15;sp(sx+x,y,v)}
 for(let x=-14;x<=14;x++){sp(sx+x,base-9,.7);sp(sx+x,base-10,.45)}
 // Flügel: Knochenbogen + hängende Federn in drei Lagen (Licht kommt von hinten/unten: Ränder glühen)
 const wing=dir=>{const shx=sx+dir*3,shy=sTop+9;const tipx=sx+dir*38,tipy=sTop-4;
  const bone=[];for(let k=0;k<=1;k+=.02){const x=(1-k)*(1-k)*shx+2*(1-k)*k*(sx+dir*16)+k*k*tipx,y=(1-k)*(1-k)*shy+2*(1-k)*k*(sTop-10)+k*k*tipy;bone.push([x,y,k])}
  for(const [lay,lenM,v0] of [[0,1,.32],[1,.68,.44],[2,.4,.56]]){
   for(let i=0;i<bone.length;i+=2){const [bx,by,k]=bone[i];const L=(10+k*20)*lenM+(lay===0?4:0);const ang=Math.PI/2-dir*(0.08+k*.42);
    for(let j=0;j<L;j++){const f=j/L,x=Math.round(bx+Math.cos(ang)*j*-1*dir*0+Math.cos(ang)*j),y=Math.round(by+Math.sin(ang)*j+lay*1.5);
     let v=v0+(1-f)*.12-(((i>>1)+lay)%2)*.08;if(f>.85)v+=.25;sp(x,y,v)}}}
  bone.forEach(([x,y])=>{sp(Math.round(x),Math.round(y),.7);sp(Math.round(x),Math.round(y)-1,.5)})};
 wing(-1);wing(1);
 // Körper: Robe mit Falten
 for(let y=sTop+8;y<base-10;y++){const t=(y-sTop-8)/(base-10-sTop-8);const hw=Math.round(4+t*6);
  for(let x=-hw;x<=hw;x++){let v=.3+Math.sin(x*1.3+y*.05)*.1+(x/hw)*.12;if(Math.abs(x)===hw)v+=.22;sp(sx+x,y,v)}}
 // Arme vor der Brust gefaltet, Kopf gesenkt mit Kapuze
 for(let x=-5;x<=5;x++){sp(sx+x,sTop+15,.55);sp(sx+x,sTop+16,.4)}
 for(let y=sTop+1;y<sTop+9;y++){const hw=y<sTop+3?2:y<sTop+5?3:4;for(let x=-hw;x<=hw;x++){let v=.35+(x/hw)*.1;if(Math.abs(x)===hw)v+=.25;sp(sx+x,y,v)}}
 R(sx-1,sTop+5,3,3,'#120c0a');sp(sx,sTop+1,.6);
 // Risse und Moos
 for(let k=0;k<5;k++){let x=sx-4+((k*5)%9),y=sTop+12+k*3;for(let s2=0;s2<4;s2++)P(x+(s2&1),y+s2,'#120c0a')}
 for(let k=0;k<10;k++)P(sx-7+((k*7)%15),base-9-((k*3)%5),'#4a4a22');
 /* Trainingspuppen aus Holz und Stroh */
 const dummy=(x,y,s,arms)=>{const W2=Math.round(3*s),Hh=Math.round(18*s);R(x,y-Hh,1,Hh,'#2a1a0e');R(x+1,y-Hh,1,Hh,'#4a3018');
  for(let yy=0;yy<Math.round(9*s);yy++){const yy2=y-Hh+Math.round(4*s)+yy;for(let xx=-W2;xx<=W2;xx++){const v=.45+(xx/W2)*.2+((yy+xx)%3===0?-.12:0);P(x+xx,yy2,pick(['#2a1c0c','#4a3416','#6e5022','#94703a','#b8904c'],v,x+xx,yy2))}}
  R(x-W2,y-Hh+Math.round(6*s),W2*2+1,1,'#2a1a0e');R(x-W2,y-Hh+Math.round(10*s),W2*2+1,1,'#2a1a0e');
  const hr=Math.max(2,Math.round(2*s));for(let yy=-hr;yy<=hr;yy++)for(let xx=-hr;xx<=hr;xx++)if(xx*xx+yy*yy<=hr*hr)P(x+xx,y-Hh+yy,xx<0?'#6e5022':'#94703a');
  if(arms){R(x-Math.round(7*s),y-Hh+Math.round(5*s),Math.round(14*s)+1,1,'#3a2412');P(x-Math.round(7*s),y-Hh+Math.round(5*s)-1,'#3a2412');P(x+Math.round(7*s),y-Hh+Math.round(5*s)+1,'#3a2412')}
  R(x-2,y,5,1,'#120a06')};
 dummy(Math.round(W*.25),GL+16,1.4,1);dummy(Math.round(W*.34),GL+8,1,0);dummy(Math.round(W*.73),GL+12,1.2,1);
 // Waffenständer mit Stäben
 {const x0=Math.round(W*.8),y0=GL+16;R(x0,y0-12,12,1,'#3a2412');R(x0,y0-4,12,1,'#3a2412');R(x0,y0-13,1,13,'#2a1a0e');R(x0+11,y0-13,1,13,'#2a1a0e');
  for(let k=0;k<4;k++){const x=x0+2+k*3;for(let j=0;j<17;j++)P(x+(j>12?0:Math.round(j*.06)),y0-16+j,j<2?'#8a8a90':'#7a5a30')}}
 /* Lagerfeuer vorne rechts */
 const fx=Math.round(W*.62),fy=GL+24;
 for(let a=0;a<6.283;a+=.5){const x=Math.round(fx+Math.cos(a)*6),y=Math.round(fy+Math.sin(a)*2);R(x-1,y,3,2,a<3?'#4a3a30':'#2a2018')}
 R(fx-5,fy-1,10,1,'#3a2210');R(fx-4,fy,8,1,'#5a3418');
 const fire=[fx,fy-2];
 const lightC=document.createElement('canvas');lightC.width=W;lightC.height=HT;{const gl=lightC.getContext('2d');const gg=gl.createRadialGradient(fx,TY+fy-3,2,fx,TY+fy-3,40);gg.addColorStop(0,'rgba(255,170,80,.4)');gg.addColorStop(.5,'rgba(200,80,30,.12)');gg.addColorStop(1,'rgba(0,0,0,0)');gl.fillStyle=gg;gl.fillRect(0,0,W,HT)}
 const embers=[];for(let i=0;i<Math.round(W/6);i++)embers.push([r()*W,GL-r()*50,r()*6.28,.4+r()*.8]);
 for(const e of embers){e[0]=fx+(r()-.5)*6}
 return {cv,cl,lightC,crys,embers,fire,W,TY,HT,cx};
}

function frame(g,S,t){
 g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);
 // Wolken ziehen
 const off=Math.round(t*1.2)%S.W;g.globalAlpha=.95;g.drawImage(S.cl,off,0);g.drawImage(S.cl,off-S.W,0);g.globalAlpha=1;
 g.save();g.globalCompositeOperation='lighter';g.drawImage(S.lightC,0,0);g.restore();
 g.translate(0,S.TY);
 // Lagerfeuer flackert, Rauch steigt
 {const [x,y]=S.fire;const f=Math.sin(t*9)+Math.sin(t*13.7);const h=6+Math.round((f+2)*1.1);
  for(let j=0;j<h;j++){const w=Math.max(0,Math.round((1-j/h)*4+Math.sin(t*11+j)*.6));g.fillStyle=j<h*.35?'#ffe08a':j<h*.7?'#ff9a3a':'#d0441a';g.fillRect(x-w+Math.round(Math.sin(t*8+j*.7)*.6),y-j,w*2+1,1)}
  for(let k=0;k<6;k++){const a=((t*.25+k/6)%1),sy=y-8-a*30,sx2=x+Math.sin(t*.6+k*2)*2+a*8;g.fillStyle=`rgba(90,70,70,${((1-a)*.35).toFixed(2)})`;g.fillRect(Math.round(sx2)-1,Math.round(sy),2+Math.round(a*3),1)}}
 // Vögel ziehen weit oben vorbei
 for(let k=0;k<3;k++){const x=((t*6+k*37)%(S.W+60))-30,y=GL-34-k*5+Math.sin(t*.7+k)*2;const up=Math.sin(t*6+k*2)>0;g.fillStyle='#1a0c0a';g.fillRect(Math.round(x),Math.round(y),1,1);g.fillRect(Math.round(x)-1,Math.round(y)-(up?1:0),1,1);g.fillRect(Math.round(x)+1,Math.round(y)-(up?1:0),1,1);g.fillRect(Math.round(x)-2,Math.round(y)-(up?2:-1)*0-(up?1:0),1,1)}
 // Kristalle pulsieren, Glut schwebt nach oben
 S.embers.forEach(([x,y,p,s])=>{const Y=((y-t*3*s)%40+40)%40,X=x+Math.sin(t*.8+p)*3+Y*.15;const yy=S.fire[1]-2-Y;if(Math.sin(t*1.5+p*3)>-.3){g.fillStyle=Y>25?'rgba(255,190,110,.45)':'rgba(255,150,70,.85)';g.fillRect(Math.round(X),Math.round(yy),1,1)}});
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
