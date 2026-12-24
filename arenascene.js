/* Orbitcode – Pixel-Art-Hintergrund der Arena: verfallene Säulenhalle der Champions
   unter einem fremden Himmel. Selbst gezeichnet (prozedural), hochskaliert ohne Glättung.
   ArenaScene.bg(true/false) zeigt die Szene als Hintergrund des ganzen Arena-Tabs. */
(function(){
'use strict';
const H=100;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function shade(h,f){return '#'+hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
const K={sky:['#1c2238','#2a3350','#3e4660','#5d6270','#857f6e','#b4a27a','#d8c48c'],mt1:'#6b6f78',mt1h:'#8a8c8e',mt2:'#4b4f5c',mt2h:'#626573',
 st:'#8a7f68',sth:'#a89a7a',std:'#5e5646',stdd:'#3a3429',ent:'#776d5a',gold:'#e8c25a',gold2:'#b08a32',grass:'#c9a54a',grass2:'#8f7a36',
 tile:'#6a6352',tile2:'#5c5546',tileh:'#7d7562',crack:'#2e2a22',robe:'#9a8c6c',robeh:'#bcae86',robed:'#6a5f48',hood:'#1a1712',vine:'#6f8a3a',vineh:'#a8c25a',
 rune:'#5ddcff',ring:'#c3a6ff',flame:'#ffb347',flame2:'#fff1c4'};

function build(W,TY,BOT){
 TY=Math.max(0,TY|0);BOT=Math.max(0,BOT|0);const HT=TY+H+BOT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=HT;const g=cv.getContext('2d');g.translate(0,TY);
 const r=rng(23);
 const R=(x,y,w,h,c)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(x,y,c)=>R(x,y,1,1,c);
 const cx=Math.round(W/2);const lights=[];const anim={flames:[],motes:[],flags:[],stars:[],emb:null};

 /* Himmel mit Bayer-Verlauf */
 const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const SK=[];for(let i=0;i<K.sky.length-1;i++)for(let j=0;j<3;j++)SK.push(mix(K.sky[i],K.sky[i+1],j/3));SK.push(K.sky[K.sky.length-1]);
 const sky0=-TY,skyH=48+TY;
 for(let y=sky0;y<48;y++){const t=(y-sky0)/skyH;for(let x=0;x<W;x++){const b=BAYER[(x&3)+(((y+64)&3)<<2)]/16;const i=Math.min(SK.length-1,Math.floor(t*(SK.length-1)+b*.95));P(x,y,SK[i])}}
 for(let i=0;i<W*TY/90+8;i++){const x=r()*W|0,y=sky0+(r()*(skyH*.45))|0;P(x,y,r()<.3?'#e6ecff':'#9aa4c8');if(r()<.3)anim.stars.push([x,y])}
 // Wolkenbänder
 for(let k=0;k<9;k++){const y=Math.round(sky0+skyH*(.35+r()*.5)),x0=r()*W,len=20+r()*60,th=1+(r()*3|0);
  for(let x=0;x<len;x++){const xx=Math.round(x0+x)%W;const yy=y+Math.round(Math.sin(x*.15+k)*1);for(let j=0;j<th;j++)if(((xx+j)&1)||j===0)P(xx,yy+j,j===0?'#e9dcae':'#c7b68a')}}
 // Fremder Ringplanet
 {const px=Math.round(W*.78),py=Math.round(sky0+skyH*.32),pr=9;
  for(let y=-pr;y<=pr;y++)for(let x=-pr;x<=pr;x++){const d=x*x+y*y;if(d<=pr*pr){const lit=(x+y)<-3;const b=BAYER[((x+64)&3)+(((y+64)&3)<<2)]/16;P(px+x,py+y,lit?(b>.4?'#e8dcc0':'#cfc2a4'):(b>.6?'#9a90a8':'#7d7490'))}}
  for(let x=-17;x<=17;x++){const y=Math.round(x*.22);const behind=Math.abs(x)<=pr&&y<0&&x*x+y*y<=pr*pr;if(!behind){P(px+x,py+y+1,'#f1e2b8');if(Math.abs(x)<15)P(px+x,py+y+2,'#b9a882')}}}
 // Berge
 const ridge=(base,amp,f,c,ch,seed)=>{for(let x=0;x<W;x++){const h=Math.round(base-amp*(Math.abs(Math.sin(x*f+seed))*.7+Math.abs(Math.sin(x*f*2.7+seed*3))*.3));R(x,h,1,48-h,c);P(x,h,ch);if(((x+h)&3)===0)P(x,h+1,ch)}};
 ridge(40,14,.045,K.mt1,K.mt1h,1.3);ridge(46,9,.07,K.mt2,K.mt2h,4.1);
 for(let y=44;y<48;y++)R(0,y,W,1,y<46?'#5a5c66':'#4a4b54');

 /* Säulenhalle */
 const gap=26,cols=[];for(let x=cx%gap-gap;x<W+gap;x+=gap)cols.push(x);
 // Rückwand-Schatten unten zwischen den Säulen (Halle)
 R(0,48,W,22,'#2b2821');for(let x=0;x<W;x+=2)P(x,48,'#3a3529');
 // Statuen zwischen den Säulen
 cols.forEach((x0,i)=>{const sx=Math.round(x0+3+gap/2);if(sx<-8||sx>W+8)return;const crown=Math.abs(sx-cx)<gap/2;const top=crown?29:31+(i%2),bot=66;
  // Sockel
  R(sx-7,bot,15,4,K.st);R(sx-7,bot,15,1,K.sth);R(sx-7,bot+3,15,1,K.std);
  // Kapuze
  for(let y=top;y<top+9;y++){const hw=Math.min(5,1+Math.floor((y-top)*.7));R(sx-hw,y,hw*2+1,1,K.robe);P(sx-hw,y,K.robeh);P(sx-hw+1,y,K.robeh);P(sx+hw,y,K.robed)}
  R(sx-2,top+3,5,5,K.hood);R(sx-1,top+2,3,1,K.hood);P(sx-2,top+3,K.robed);
  // Robe mit Falten
  for(let y=top+9;y<bot;y++){const t=(y-top-9)/(bot-top-9),hw=Math.round(5.5+t*2.2);
   R(sx-hw,y,hw*2+1,1,K.robe);R(sx-hw,y,2,1,K.robeh);R(sx+hw-1,y,2,1,K.robed);
   if(y>top+12){P(sx-2,y,K.robed);P(sx+2+((y>>3)&1),y,K.robed)}
   if(t>.85)P(sx-hw+((y+i)%3),y,K.robed)}
  R(sx-6,top+9,13,1,K.robeh);
  const pose=crown?2:i%4;
  if(pose===1){R(sx+6,top+12,6,2,K.robe);R(sx+6,top+12,6,1,K.robeh);R(sx+12,top+12,2,3,K.robeh)}       // ausgestreckte Hand
  else if(pose===2){R(sx-3,top+14,7,3,K.robeh);P(sx,top+15,K.robed)}                                     // gefaltete Hände
  else if(pose===3){R(sx-9,top-2,1,bot-top+2,K.gold2);P(sx-9,top-3,K.gold);R(sx-8,top+13,3,2,K.robeh)}    // Stab
  else{R(sx-7,top+12,2,10,K.robe);P(sx-7,top+22,K.robeh)}
  if(crown){for(let x=-4;x<=4;x++)P(sx+x,top-1,K.gold);for(const x of [-4,-2,0,2,4])P(sx+x,top-2-(x===0?2:Math.abs(x)===2?1:0),K.gold);P(sx,top-3,'#fff1c4');P(sx,top-2,K.gold);
   lights.push({x:sx,y:top+4,r:20,c:[255,210,110],k:.45})}
 });
 // Säulen
 cols.forEach((x0,i)=>{const w=6;
  R(x0-1,15,w+2,2,K.sth);R(x0-2,17,w+4,2,K.st);R(x0-1,19,w+2,1,K.std); // Kapitell
  for(let y=20;y<66;y++){R(x0,y,w,1,K.st);P(x0,y,K.sth);P(x0+1,y,K.sth);P(x0+w-1,y,K.std);if(y%6===0)P(x0+3,y,K.std);}
  R(x0-1,64,w+2,2,K.std);R(x0-2,66,w+4,4,K.st);R(x0-2,66,w+4,1,K.sth); // Basis
  if(r()<.35){P(x0+2,30+(r()*20|0),K.crack);P(x0+3,31+(r()*20|0),K.crack)}
  if(i%3===0){for(let y=22;y<64;y++){if(Math.sin(y*.5+i)>.1)P(x0+1+Math.round(Math.sin(y*.35+i)*2)+2,y,(y%3)?K.vine:K.vineh)}}
 });
 // Gebälk oben
 R(0,6,W,9,K.ent);R(0,6,W,1,K.sth);R(0,14,W,1,K.stdd);
 for(let x=0;x<W;x+=4)R(x,8,2,2,K.std);for(let x=2;x<W;x+=8)R(x,11,4,2,K.sth);
 R(0,3,W,3,K.std);for(let x=0;x<W;x+=11){R(x,1,5,2,K.std)} // bröckelnde Oberkante
 // Banner zwischen einigen Säulen
 cols.forEach((x0,i)=>{if(i%2)return;const bx=x0+gap/2-3;if(bx<0||bx>W-6)return;anim.flags.push([bx,15,i%4?'#8c2f39':'#2f5d73'])});

 /* Bühne und Boden */
 R(0,70,W,3,K.sth);R(0,73,W,4,K.std);for(let x=0;x<W;x+=7)R(x,73,1,4,K.stdd);
 for(let y=77;y<H+BOT;y++){const row=Math.floor((y-77)/4),off=(row%2)*5;R(0,y,W,1,(y-77)%4===0?K.tile2:K.tile);if((y-77)%4===0)for(let x=off;x<W;x+=10)R(x,y,1,4,K.tile2);if((y-77)%4===1)for(let x=off+1;x<W;x+=10)R(x,y,8,1,K.tileh)}
 // Risse
 for(let k=0;k<Math.ceil(W/40);k++){let x=r()*W,y=78+r()*(18+BOT*.5);for(let s=0;s<14;s++){P(x,y,K.crack);x+=r()<.5?1:0;y+=r()<.6?1:0;if(r()<.15)x-=1}}
 // Arena-Kreis mit Runen
 {const ey=88,ew=Math.min(34,W*.22),eh=6;anim.emb={x:cx,y:ey,w:ew,h:eh};
  for(let a=0;a<6.28;a+=.02){P(Math.round(cx+Math.cos(a)*ew),Math.round(ey+Math.sin(a)*eh),'#3f4a5c');P(Math.round(cx+Math.cos(a)*(ew-3)),Math.round(ey+Math.sin(a)*(eh-1)),'#4a5568')}
  lights.push({x:cx,y:ey,r:26,c:[90,220,255],k:.25})}
 // Trockenes Gras
 const tuft=(x,y)=>{for(let k=0;k<5;k++){const hgt=2+(r()*4|0),dx=k-2;for(let j=0;j<hgt;j++)P(x+dx+(j>1&&dx?Math.sign(dx):0),y-j,j===hgt-1?K.grass:K.grass2)}};
 for(let x=2;x<W;x+=5+(r()*9|0))tuft(x,77+(r()*2|0));
 for(let k=0;k<W/12;k++)tuft(r()*W|0,82+(r()*(14+BOT*.6))|0);
 // Feuerschalen an der Bühne
 for(const bx of [cx-gap*2-1,cx+gap*2+1]){if(bx<4||bx>W-4)continue;R(bx-3,66,7,2,K.std);R(bx-2,68,5,2,K.stdd);R(bx-1,70,3,6,K.std);anim.flames.push([bx,64]);lights.push({x:bx,y:64,r:30,c:[255,170,80],k:.7})}

 /* Licht: warme Strahlen von oben rechts, Feuer, Bayer-Raster */
 g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,W,HT),d=im.data;
 const beams=[];for(let x=W*.25;x<W*1.2;x+=gap*2.6)beams.push(x);
 for(let yy=0;yy<HT;yy++)for(let x=0;x<W;x++){const y=yy-TY;let lr=0,lg=0,lb=0;
  for(const L of lights){const dx=x-L.x,dy=(y-L.y)*1.2,q=1-Math.sqrt(dx*dx+dy*dy)/L.r;if(q>0){const k=q*q*L.k;lr+=L.c[0]*k;lg+=L.c[1]*k;lb+=L.c[2]*k}}
  if(y>4){for(const b of beams){const u=x-(b-(y-4)*.7);if(u>0&&u<9){const k=.11*(1-Math.min(1,(y-4)/(90+BOT)));lr+=255*k;lg+=225*k;lb+=150*k}}}
  const th=(BAYER[(x&3)+((yy&3)<<2)]+.5)/16;const q=v=>{const s=v/14,f=Math.floor(s);return (f+(s-f>th?1:0))*14};
  const i=(yy*W+x)*4;const vx=Math.abs(x-cx)/(W/2);const vig=(1-Math.max(0,vx-.55)*.6)*(y>H?Math.max(.45,1-(y-H)/90):1)*(yy<TY*.4?.7+.3*yy/(TY*.4):1);
  d[i]=Math.min(255,d[i]*vig+q(lr));d[i+1]=Math.min(255,d[i+1]*vig+q(lg));d[i+2]=Math.min(255,d[i+2]*vig+q(lb))}
 g.putImageData(im,0,0);
 for(let i=0;i<Math.round(W/8);i++)anim.motes.push([r()*W,10+r()*70,r()*6.28]);
 return {cv,anim,W,TY,HT};
}

function frame(g,S,t){
 const {anim}=S;g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);g.translate(0,S.TY||0);
 const P=(x,y,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1)};
 anim.stars.forEach(([x,y],i)=>{if(Math.sin(t*1.7+i*2.1)>.75)P(x,y-S.TY*0,'#ffffff')});
 // Banner wehen
 anim.flags.forEach(([x,y,c],i)=>{for(let j=0;j<12;j++){const sw=Math.round(Math.sin(t*1.6+i+j*.35)*(j/12)*1.5);g.fillStyle=c;g.fillRect(x+sw,y+j,6-(j>9?(j-9)*2:0),1);if(j%4===1)P(x+sw+2,y+j,'#e8c25a')}P(x+1,y,'#e8c25a');P(x+4,y,'#e8c25a')});
 // Feuer
 anim.flames.forEach(([x,y],i)=>{const f=Math.sin(t*9+i*2)+Math.sin(t*13+i);g.fillStyle='#ff8a3a';g.fillRect(x-2,y,5,2);g.fillStyle=f>0?'#ffb347':'#ff9a4d';g.fillRect(x-1,y-2,3,2);g.fillStyle='#fff1c4';g.fillRect(x+(f>.5?0:-1),y-3-(f>1?1:0),1,2);if(f>1.2)P(x+1,y-5,'#ffb347')});
 // Runenkreis pulsiert
 if(anim.emb){const {x,y,w,h}=anim.emb;const n=14;for(let k=0;k<n;k++){const a=k/n*6.28+t*.25;const on=Math.sin(t*2+k)>0;P(x+Math.cos(a)*(w-1.5),y+Math.sin(a)*(h-.5),on?'#5ddcff':'#2f6f8f')}
  const pu=.5+.5*Math.sin(t*1.5);g.fillStyle=`rgba(93,220,255,${(.08+pu*.1).toFixed(3)})`;g.fillRect(x-4,y-1,9,3)}
 // Staub im Licht
 anim.motes.forEach(([x,y,p])=>{const X=(x+t*1.2+Math.sin(t*.5+p)*4)%S.W,Y=y+Math.sin(t*.4+p*2)*3;if(Math.sin(t*.8+p*3)>.1)P(X,Y,'rgba(255,240,200,.55)')});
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
const st=document.createElement('style');st.textContent=`#arenaBg{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:0;image-rendering:pixelated;pointer-events:none;filter:brightness(.78);display:none}
body.inarena #sky{visibility:hidden}
body.inarena #v-rank{padding-top:calc(var(--arhero,260px) - 120px)}
body.inarena #v-rank>.vh{text-shadow:0 3px 0 #000,0 0 18px rgba(0,0,0,.9)}
body.inarena #v-rank>.muted{color:#f1e6c8;text-shadow:0 2px 0 #000,0 0 8px #000}
body.inarena #v-rank .sh,body.inarena #v-rank h2:not(.card h2){text-shadow:0 2px 0 #000,0 0 8px #000}`;
document.head.appendChild(st);
window.ArenaScene={bg,calm:null,_build:build,_frame:frame};
})();
