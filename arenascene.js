/* Orbitcode – Pixel-Art-Hintergrund der Arena: verfallene Säulenhalle der Champions
   mit Lichtstrahlen von oben. Selbst gezeichnet (prozedural), hochskaliert ohne Glättung.
   ArenaScene.bg(true/false) zeigt die Szene als Hintergrund des ganzen Arena-Tabs. */
(function(){
'use strict';
const H=100;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function shade(h,f){return '#'+hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
const K={void:'#0b0c14',wall:'#14151f',wall2:'#1b1c28',arch:'#262533',archh:'#3a3746',
 st:'#7d776c',sth:'#a49d8c',sthh:'#c9c0aa',std:'#4c4a4a',stdd:'#2c2b2e',
 robe:['#2a2419','#3e3426','#57492f','#6e5d40','#8a7550','#a89060','#c4ac74','#dcc78e'],void2:'#0e0c09',
 gold:'#e8c25a',gold2:'#a8822e',mask:'#d8cfb8',
 brick:'#3e404c',brick2:'#34363f',brickh:'#4d4f5a',mortar:'#26272e',dirt:'#4a3e2a',dirt2:'#5c4c30',
 grass:'#d8b050',grass2:'#a07c30',grass3:'#6e5424',crack:'#15151a',vine:'#7a7a34',vineh:'#b4a848'};

function build(W,TY,BOT){
 TY=Math.max(0,TY|0);BOT=Math.max(0,BOT|0);const HT=TY+H+BOT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=HT;const g=cv.getContext('2d');g.translate(0,TY);
 const r=rng(23);
 const R=(x,y,w,h,c)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(x,y,c)=>R(x,y,1,1,c);
 const bay=(x,y)=>BAYER[((x+256)&3)+(((y+256)&3)<<2)]/16;
 const cx=Math.round(W/2);const lights=[];const anim={flames:[],motes:[],flags:[],stars:[],emb:null};
 const top=-TY,FLOOR=74;

 /* Dunkle Halle: Decke, Rückwand */
 for(let y=top;y<FLOOR;y++)for(let x=0;x<W;x++)P(x,y,y<0?K.void:(bay(x,y)<.5?K.wall:K.wall2));
 // Decke mit Kassetten oben
 for(let y=top;y<-2;y+=7){R(0,y,W,1,'#181924');for(let x=(y&8);x<W;x+=16)R(x,y+1,1,6,'#181924')}

 /* Säulen und Bögen */
 const gap=Math.max(30,Math.min(38,Math.round(W/9))),cols=[];for(let x=cx-gap/2-Math.ceil(W/gap)*gap;x<W+gap;x+=gap)cols.push(Math.round(x));
 const CT=10; // Oberkante Kapitell
 // Bögen zwischen den Säulen
 cols.forEach(x0=>{const a=x0+3,b=x0+gap+3,mx=(a+b)/2,rw=(b-a)/2,ay=CT-1;
  for(let x=Math.ceil(a);x<=b;x++){const dx=(x-mx)/rw;if(Math.abs(dx)>1)continue;const y=Math.round(ay-Math.sqrt(1-dx*dx)*rw*.55);
   R(x,y-2,1,3,K.arch);P(x,y-3,K.archh);for(let yy=y+1;yy<ay+1;yy++)if(bay(x,yy)<.3)P(x,yy,K.wall2)}});
 // Gebälk
 R(0,-6,W,4,K.std);R(0,-6,W,1,K.st);for(let x=0;x<W;x+=6){R(x+1,-4,3,2,K.stdd)}R(0,-2,W,1,K.stdd);

 /* Statuen (eine zwischen je zwei Säulen) */
 const RB=K.robe,RN=RB.length;
 function statue(sx,i){
  const center=Math.abs(sx-cx)<gap/2,spiky=!center&&Math.abs(sx-(cx+gap))<gap/2;
  const pose=center?'king':spiky?'spiky':['hood','reach','folded','veil','reachL','folded2'][((i%6)+6)%6];
  const bot=FLOOR-1,top=center?24:26+((i*7)%3);
  const px=(x,y,v)=>{x=Math.round(x);y=Math.round(y);let f=v+(bay(x,y)-.5)*.9;P(x,y,RB[Math.max(0,Math.min(RN-1,Math.round(f)))])};
  const lit=(x,y)=>3+(x-sx)*.12-(y-top)*.02; // Licht von oben rechts
  const fold=(x,y)=>Math.sin((x-sx)*1.15+y*.08+i)*1.1;
  // Kopf/Kapuze
  const hy=top;
  for(let y=hy;y<hy+10;y++){const t=(y-hy)/10;let hw=pose==='king'?3.4:Math.round(1+t*5.5);if(pose!=='king'&&y===hy)hw=1;
   for(let x=-hw;x<=hw;x++){let v=lit(sx+x,y)+(x>0?1:-.5);px(sx+x,y,v)}}
  // Gesicht: dunkle Kapuzenöffnung oder Maske
  if(pose==='king'){R(sx-2,hy+2,5,6,K.mask);R(sx,hy+3,1,4,'#3a3226');R(sx-1,hy+4,3,1,'#3a3226');P(sx-2,hy+2,'#f2ead2');
   for(let x=-4;x<=4;x++)P(sx+x,hy-1,K.gold);for(const x of [-4,-2,0,2,4]){P(sx+x,hy-2,K.gold);if(x%4===0)P(sx+x,hy-3,K.gold)}P(sx,hy-4,'#fff1c4');R(sx-4,hy,9,1,K.gold2);
   lights.push({x:sx,y:hy+2,r:16,c:[255,215,140],k:.4})}
  else{for(let y=hy+3;y<hy+10;y++){const w=y<hy+5?1:2;R(sx-w,y,w*2+1,1,K.void2)}P(sx-2,hy+5,RB[1]);}
  if(pose==='spiky'){const sp=[[-5,-1],[-4,-3],[-2,-5],[0,-6],[2,-5],[4,-3],[5,-1]];sp.forEach(([dx,dy])=>{const n=Math.abs(dy);for(let k=0;k<n;k++)P(sx+Math.round(dx*k/n),hy+1-k,k===n-1?'#efe4c4':K.sthh)});
   for(let x=-4;x<=4;x++)P(sx+x,hy+1,'#c9c0aa')}
  // Körper
  const sh=hy+10;
  for(let y=sh;y<=bot;y++){const t=(y-sh)/(bot-sh);let hw=Math.round(6.5+t*3.2+(t>.9?(t-.9)*12:0));
   for(let x=-hw;x<=hw;x++){let v=lit(sx+x,y)+fold(sx+x,y);if(x===-hw||x===-hw+1)v-=1.4;if(x===hw)v-=.6;if(t>.92&&((x+y)&1))v-=.8;px(sx+x,y,v)}}
  // Mantel-Kante beim König
  if(pose==='king'){for(let y=sh;y<=bot;y++){P(sx-1,y,RB[2]);P(sx+1,y,RB[7]);if(y%5===0)P(sx,y,K.gold)}}
  // Arme/Hände
  const sleeve=(x0,y0,x1,y1,th)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;for(let j=0;j<th;j++)px(x,y+j,lit(x,y)+(j===0?1.5:j===th-1?-1:0))}};
  const hand=(x,y)=>{R(x-1,y,3,2,'#bfae86');P(x,y,'#ddd0a8')};
  if(pose==='reach'){sleeve(sx+5,sh+3,sx+15,sh+5,4);hand(sx+16,sh+5)}
  else if(pose==='reachL'){sleeve(sx-5,sh+3,sx-14,sh+6,4);hand(sx-15,sh+6)}
  else if(pose==='folded'||pose==='folded2'||pose==='king'){sleeve(sx-6,sh+9,sx+6,sh+9,4);if(pose==='folded2')hand(sx,sh+8)}
  else if(pose==='hood'){sleeve(sx+6,sh+2,sx+10,sh+12,3);sleeve(sx-6,sh+2,sx-10,sh+12,3);hand(sx+10,sh+14);hand(sx-10,sh+14)}
  else if(pose==='veil'){sleeve(sx-6,sh+2,sx-3,hy+3,3);hand(sx-3,hy+2)}
  else if(pose==='spiky'){sleeve(sx-6,sh+3,sx-9,sh+16,3);hand(sx-9,sh+18);sleeve(sx+6,sh+3,sx+8,sh+14,3)}
  // Moos/Ranken unten
  for(let k=0;k<6;k++){const x=sx-8+((k*5+i*3)%16),y=bot-((k*3)%5);P(x,y,K.vine)}
 }
 cols.forEach((x0,i)=>{const sx=x0+3+Math.round(gap/2);if(sx<-14||sx>W+14)return;statue(sx,i)});

 // Säulen (vor den Statuen)
 cols.forEach((x0,i)=>{const w=6;
  R(x0-2,CT,w+4,2,K.sth);R(x0-3,CT+2,w+6,2,K.st);R(x0-3,CT+2,w+6,1,K.sthh);R(x0-1,CT+4,w+2,2,K.std);P(x0-2,CT+1,K.sthh); // Kapitell
  for(let y=CT+6;y<FLOOR-4;y++){R(x0,y,w,1,K.st);P(x0,y,K.std);P(x0+3,y,K.sth);P(x0+4,y,K.sthh);P(x0+w-1,y,K.sth);if(y%7===0)P(x0+2,y,K.std)}
  R(x0-1,FLOOR-4,w+2,1,K.sth);R(x0-2,FLOOR-3,w+4,3,K.st);R(x0-2,FLOOR-3,w+4,1,K.sthh);R(x0-2,FLOOR-1,w+4,1,K.std); // Basis
  if(r()<.4){let y=CT+12+(r()*30|0);for(let k=0;k<5;k++)P(x0+1+(k&1),y+k,K.stdd)}
  if(i%2===1){for(let y=CT+10;y<FLOOR-4;y++){if(Math.sin(y*.45+i)>-.2)P(x0+2+Math.round(Math.sin(y*.3+i)*2),y,(y%3)?K.vine:K.vineh);if(y%5===0)P(x0+1+Math.round(Math.sin(y*.3+i)*2),y,K.vineh)}}
 });

 /* Sockelkante + Boden */
 R(0,FLOOR,W,1,'#a89462');R(0,FLOOR+1,W,1,'#6e6450');for(let y=FLOOR+2;y<FLOOR+6;y++){R(0,y,W,1,y===FLOOR+5?K.stdd:'#3a3a40');}
 for(let x=0;x<W;x+=9)R(x,FLOOR+2,1,4,K.stdd);for(let k=0;k<W/20;k++){const x=r()*W|0;R(x,FLOOR+2,3,1,K.crack)}
 const F0=FLOOR+6;
 for(let y=F0;y<H+BOT;y++){const row=Math.floor((y-F0)/3),off=(row%2)*6;const ry=(y-F0)%3;
  for(let x=0;x<W;x++){const bx=(x+off)%12;let c=ry===0||bx===0?K.mortar:(ry===1&&bx<6?K.brickh:((row*7+((x+off)/12|0)*3)%5===0?K.brick2:K.brick));P(x,y,c)}}
 // Erde und Pfützen
 for(let k=0;k<W/28;k++){const x=r()*W,y=F0+2+r()*(20+BOT*.6),w=10+r()*26,h=2+r()*4;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){if(bay(x+xx|0,y+yy|0)<.55)P(x+xx,y+yy,(xx+yy)%3?K.dirt:K.dirt2)}}
 // Risse
 for(let k=0;k<Math.ceil(W/35);k++){let x=r()*W,y=F0+r()*(16+BOT*.5);for(let s=0;s<18;s++){P(x,y,K.crack);P(x+1,y,'#202128');x+=r()<.5?1:-1+(r()<.6?1:0);y+=r()<.7?1:0}}
 // Trockenes Gras
 const tuft=(x,y,sz)=>{for(let k=0;k<sz;k++){const hgt=3+(r()*(sz)|0),dx=k-(sz>>1);for(let j=0;j<hgt;j++){const lean=Math.round(dx*.4*j/hgt);P(x+dx+lean,y-j,j>=hgt-2?K.grass:j>hgt/2?K.grass2:K.grass3)}}};
 for(let x=3;x<W;x+=14+(r()*22|0))tuft(x,F0+(r()*2|0),3+(r()*3|0));
 // Grasbüschel in Gruppen
 for(let k=0;k<W/40;k++){const gx=r()*W,gy=F0+6+r()*(14+BOT*.5);for(let j=0;j<4+(r()*4|0);j++)tuft(gx+(r()-.5)*22|0,gy+(r()-.5)*5|0,4+(r()*4|0))}
 for(let k=0;k<0;k++)tuft(r()*W|0,F0+4+(r()*(16+BOT*.6))|0,4+(r()*4|0));

 /* Licht: breite warme Strahlen von oben rechts, Bayer-Raster */
 g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,W,HT),d=im.data;
 const beams=[];for(let x=W*.38;x<W*1.25;x+=gap*2.3)beams.push([x,12+((x*7)%8)]);
 for(let yy=0;yy<HT;yy++)for(let x=0;x<W;x++){const y=yy-TY;let lr=0,lg=0,lb=0;
  for(const L of lights){const dx=x-L.x,dy=(y-L.y)*1.2,q=1-Math.sqrt(dx*dx+dy*dy)/L.r;if(q>0){const k=q*q*L.k;lr+=L.c[0]*k;lg+=L.c[1]*k;lb+=L.c[2]*k}}
  let bk=0;for(const [b,bw] of beams){const u=x-(b-(y-top)*.55);if(u>0&&u<bw){const e=Math.min(1,u/2,(bw-u)/2);bk+=e*.26*Math.max(0,1-(y-top)/(TY+H*1.05))}}
  lr+=255*bk;lg+=222*bk;lb+=160*bk;
  const th=(BAYER[(x&3)+((yy&3)<<2)]+.5)/16;const q=v=>{const s=v/12,f=Math.floor(s);return (f+(s-f>th?1:0))*12};
  const i=(yy*W+x)*4;const vx=Math.abs(x-cx)/(W/2);const vig=(1-Math.max(0,vx-.5)*.7)*(y>H?Math.max(.45,1-(y-H)/90):1);
  const m=1+bk*1.6;d[i]=Math.min(255,d[i]*vig*m+q(lr));d[i+1]=Math.min(255,d[i+1]*vig*m+q(lg));d[i+2]=Math.min(255,d[i+2]*vig*m+q(lb))}
 g.putImageData(im,0,0);
 anim.beams=beams;anim.top=top;
 for(let i=0;i<Math.round(W/5);i++)anim.motes.push([r()*W,top*.3+r()*80,r()*6.28]);
 return {cv,anim,W,TY,HT};
}

function frame(g,S,t){
 const {anim}=S;g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);g.translate(0,S.TY||0);
 // Staub tanzt in den Lichtstrahlen
 anim.motes.forEach(([x,y,p])=>{const X=(x-t*1.5+Math.sin(t*.5+p)*4+S.W*4)%S.W,Y=y+t*.8%1+Math.sin(t*.4+p*2)*3;
  let inb=false;for(const [b,bw] of anim.beams){const u=X-(b-(Y-anim.top)*.55);if(u>0&&u<bw){inb=true;break}}
  if(inb&&Math.sin(t*.9+p*3)>-.2){g.fillStyle='rgba(255,236,190,.7)';g.fillRect(Math.round(X),Math.round(Y),1,1)}});
 g.setTransform(1,0,0,1,0,0);
}

let BG=null,bgT=0,raf=0,last=0;const CACHE={};
function loop(ts){
 if(!BG||BG.style.display==='none'){raf=0;return}
 raf=requestAnimationFrame(loop);if(ts-last<125)return;last=ts;
 if(document.hidden||(window.ArenaScene.calm&&window.ArenaScene.calm()))return;
 frame(BG.getContext('2d'),BG._S,ts/1000);
}
function bg(on){
 document.body.classList.toggle('inarena',!!on);
 if(!on){if(BG)BG.style.display='none';return}
 if(!BG){BG=document.createElement('canvas');BG.id='arenaBg';BG.setAttribute('aria-hidden','true');const sky=document.getElementById('sky');(sky&&sky.parentNode?sky.parentNode.insertBefore(BG,sky.nextSibling):document.body.prepend(BG));
  addEventListener('resize',()=>{clearTimeout(bgT);bgT=setTimeout(()=>{if(BG.style.display!=='none'){BG._k='';bg(true)}},200)})}
 BG.style.display='block';
 const sc=Math.min(innerWidth,innerHeight)<600?3:4,W=Math.max(150,Math.min(700,Math.ceil(innerWidth/sc)));
 const hero=Math.round(Math.max(200,Math.min(340,innerHeight*.38))),top0=(document.querySelector('header')||{offsetHeight:80}).offsetHeight||80;
 document.body.style.setProperty('--arhero',hero+'px');
 let TY=Math.round((top0+hero*.55)/sc)-42,off=0;if(TY<0){off=TY*sc;TY=0}
 const BOT=Math.max(0,Math.ceil(innerHeight/sc)-(TY+H)+Math.ceil(-off/sc));
 const k=W+'x'+TY+'x'+BOT;if(BG._k!==k){BG._k=k;BG._S=CACHE[k]||(CACHE[k]=build(W,TY,BOT));BG.width=W;BG.height=BG._S.HT}
 BG.style.top=off+'px';BG.style.width=(W*sc)+'px';BG.style.height=(BG._S.HT*sc)+'px';
 const g=BG.getContext('2d');g.imageSmoothingEnabled=false;frame(g,BG._S,performance.now()/1000);
 if(!raf)raf=requestAnimationFrame(loop);
}
const st=document.createElement('style');st.textContent=`#arenaBg{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:0;image-rendering:pixelated;pointer-events:none;filter:brightness(.9);display:none}
body.inarena #sky{visibility:hidden}
body.inarena #v-rank{padding-top:calc(var(--arhero,260px) - 120px)}
body.inarena #v-rank>.vh{text-shadow:0 3px 0 #000,0 0 18px rgba(0,0,0,.9)}
body.inarena #v-rank>.muted{color:#f1e6c8;text-shadow:0 2px 0 #000,0 0 8px #000}
body.inarena #v-rank .sh,body.inarena #v-rank h2:not(.card h2){text-shadow:0 2px 0 #000,0 0 8px #000}`;
document.head.appendChild(st);
window.ArenaScene={bg,calm:null,_build:build,_frame:frame};
})();
