/* Orbitcode – Pixel-Art-Szene der Code Library: eine gemütliche Sternwarten-Bibliothek.
   Selbst gezeichnet (prozedural) auf einer kleinen Leinwand, hochskaliert ohne Glättung.
   LibScene.mount(el) zeichnet in ein Element und animiert sanft (aus bei weniger Bewegung). */
(function(){
'use strict';
const H=100;
const C={
 wdk:'#22120a',wmd:'#3d2214',wlt:'#5e3720',whl:'#875531',wcv:'#2e180d',
 wall:'#1b1838',wall2:'#221f47',wallhl:'#2c2858',
 sky0:'#080c26',sky1:'#10164a',sky2:'#1d1c5c',sky3:'#33276e',
 gold:'#ffd166',gold2:'#c98f2e',warm:'#ffb347',cream:'#fff1c4',ice:'#cfe6ff',cyan:'#5ddcff',mint:'#5ef2c1',
 floor:'#3a2316',floor2:'#33200f',floorhl:'#4d301c',rug:'#7a2433',rug2:'#5a1a28',rugG:'#d9a441'
};
const BOOK=['#8c2f39','#a8423c','#3f6e4a','#2f5d73','#5b4a8b','#b07a2a','#6b3f2a','#2d4a7a','#7a2f5a','#8a8f3a','#365c5c','#9c5a2c'];
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function shade(h,f){const c=hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')}

function build(W,TY,BOT){
 TY=Math.max(0,TY|0);BOT=Math.max(0,BOT|0);const HT=TY+H+BOT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=HT;const g=cv.getContext('2d');g.translate(0,TY);
 const r=rng(11);
 const R=(x,y,w,h,c)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(x,y,c)=>R(x,y,1,1,c);
 const dith=(x,y,w,h,c,step)=>{g.fillStyle=c;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(((x+i)+(y+j)*(step||2))%(step||2)===0&&((i+j)&1)===0)g.fillRect(x+i,y+j,1,1)};
 const cx=Math.round(W/2);
 const win={x:cx-30,w:60,top:3,bot:58};
 const lights=[];const anim={stars:[],flames:[],hang:[],orr:null,float:[],motes:[]};

 /* Wand + Täfelung */
 R(0,-TY,W,H+TY,C.wall);
 for(let x=0;x<W;x+=6)R(x,-TY,1,H+TY,C.wall2);
 R(0,60,W,26,C.wmd);for(let x=2;x<W;x+=14){R(x,63,11,20,C.wcv);R(x+1,64,9,18,C.wlt);R(x+1,64,9,1,C.whl)}
 R(0,60,W,2,C.whl);R(0,62,W,1,C.wdk);

 /* Fenster: Kuppel mit Sternenhimmel */
 const inWin=(x,y)=>{if(x<win.x||x>=win.x+win.w||y<win.top||y>=win.bot)return false;const rr=win.w/2,ay=win.top+rr;if(y>=ay)return true;const dx=x+.5-cx,dy=y+.5-ay;return dx*dx+dy*dy<=rr*rr};
 for(let y=win.top;y<win.bot;y++)for(let x=win.x;x<win.x+win.w;x++){if(!inWin(x,y))continue;const t=(y-win.top)/(win.bot-win.top);
  const b=BAYER[(x&3)+((y&3)<<2)]/16;const lv=t*3+b*.9;P(x,y,lv<1?C.sky0:lv<2?C.sky1:lv<3?C.sky2:C.sky3)}
 // Nebel
 for(let i=0;i<70;i++){const a=r()*6.28,d=r()*12;const x=Math.round(cx+10+Math.cos(a)*d*1.4),y=Math.round(20+Math.sin(a)*d*.6);if(inWin(x,y)&&((x+y)&1))P(x,y,r()<.5?'#4a2f86':'#2f3f8f')}
 // Sterne
 for(let i=0;i<45;i++){const x=win.x+(r()*win.w|0),y=win.top+(r()*(win.bot-win.top)|0);if(inWin(x,y)){P(x,y,r()<.3?C.ice:'#8fa6e8');if(r()<.25)anim.stars.push([x,y])}}
 // Mondsichel
 const mx=cx-14,my=16;for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const a=x*x+y*y<=25,b=(x-2)*(x-2)+(y+1)*(y+1)<=20;if(a&&!b&&inWin(mx+x,my+y))P(mx+x,my+y,y<-2||x<-3?C.cream:C.gold)}
 // Ringplanet
 const px0=cx+16,py0=36;for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<=10)P(px0+x,py0+y,x+y<0?'#c3a6ff':'#7b5cc9');
 for(let x=-6;x<=6;x++){const y=Math.round(x*.25);if(!(Math.abs(x)<=3&&y<=0&&x*x+y*y<=10))P(px0+x,py0+y+1,'#ffd9a8')}
 // Sprossen
 const fr=C.gold2;
 for(let y=win.top;y<win.bot;y++)for(let x=win.x-1;x<=win.x+win.w;x++){if(inWin(x,y)&&(!inWin(x-1,y)||!inWin(x+1,y)||!inWin(x,y-1)))P(x,y,fr)}
 for(const fx of [-15,0,15]){for(let y=win.top;y<win.bot;y++)if(inWin(cx+fx,y))P(cx+fx,y,fr)}
 for(const fy of [30,44])for(let x=win.x;x<win.x+win.w;x++)if(inWin(x,fy))P(x,fy,fr);
 {const ay=win.top+30;for(let a=0;a<=Math.PI;a+=.02){const x=Math.round(cx+Math.cos(a)*16),y=Math.round(ay-Math.sin(a)*16);if(inWin(x,y))P(x,y,fr)}}
 // Steinrahmen
 for(let y=win.top-2;y<win.bot+2;y++)for(let x=win.x-3;x<win.x+win.w+3;x++){if(inWin(x,y))continue;let near=false;for(let d=1;d<=2&&!near;d++)near=inWin(x+d,y)||inWin(x-d,y)||inWin(x,y+d)||inWin(x,y-d)||inWin(x+d,y+d)||inWin(x-d,y+d);if(near)P(x,y,((x*7+y*3)%5)?'#4b4670':'#5d5888')}
 R(win.x-4,win.bot,win.w+8,3,'#5d5888');R(win.x-4,win.bot,win.w+8,1,'#7c77a8');
 lights.push({x:cx,y:30,r:46,c:[90,120,255],k:.35,beam:1});

 /* Bücherregale */
 function books(x0,x1,base,hMax){
  let x=x0;
  while(x<x1){
   const roll=r();
   if(roll<.06&&x1-x>5){ // Deko im Regal
    const k=r()*3|0;
    if(k===0){R(x+1,base-3,3,3,'#3f8fb0');P(x+1,base-3,'#9fe3ff');P(x+2,base-4,C.wdk);anim.flames.push([x+2,base-2,'#9fe3ff',1])}
    else if(k===1){R(x,base-4,4,4,'#2f5d73');P(x+1,base-3,'#7fc4a0');P(x+2,base-2,'#7fc4a0');R(x+1,base-5,2,1,C.gold2)}
    else{P(x+1,base-3,C.mint);R(x,base-2,3,2,C.mint);P(x+1,base-2,'#d8fff0')}
    x+=5;continue}
   if(roll<.12){x+=1+(r()*2|0);continue}
   if(roll<.18&&x1-x>6){ // liegender Stapel
    const n=1+(r()*3|0);for(let i=0;i<n;i++){const c=BOOK[r()*BOOK.length|0];R(x,base-1-i,6-(i&1),1,c);P(x,base-1-i,shade(c,1.4))}x+=7;continue}
   const w=1+(r()*2|0)+(r()<.15?1:0),h=hMax-(r()*4|0),c=BOOK[r()*BOOK.length|0];
   R(x,base-h,w,h,c);R(x,base-h,1,h,shade(c,1.3));if(w>1)R(x+w-1,base-h,1,h,shade(c,.75));
   if(r()<.6){P(x+(w>2?1:0),base-h+1,C.gold2);P(x+(w>2?1:0),base-2,C.gold2)}
   if(r()<.25)R(x,base-h+Math.round(h/2),w,1,shade(c,.6));
   x+=w;
  }
 }
 function bookcase(x0,w,y0,y1,rows){
  R(x0,y0,w,y1-y0,C.wdk);R(x0+2,y0+3,w-4,y1-y0-4,'#140a06');
  R(x0,y0,2,y1-y0,C.wlt);R(x0,y0,1,y1-y0,C.whl);R(x0+w-2,y0,2,y1-y0,C.wmd);
  // Krone
  R(x0-1,y0-2,w+2,3,C.wlt);R(x0-1,y0-2,w+2,1,C.whl);for(let x=x0+1;x<x0+w-1;x+=3)P(x,y0,C.wcv);
  const rh=(y1-y0-4)/rows;
  for(let i=0;i<rows;i++){const base=Math.round(y0+3+rh*(i+1))-1;books(x0+2,x0+w-2,base,Math.min(9,Math.round(rh)-2));R(x0+2,base,w-4,2,C.wmd);R(x0+2,base,w-4,1,C.whl)}
 }
 const caseW=24;
 const sideL=win.x-6,sideR=win.x+win.w+6;
 const casesL=[],casesR=[];
 for(let x=sideL-caseW;x>-caseW+6;x-=caseW+2)casesL.push(x);
 for(let x=sideR;x<W-6;x+=caseW+2)casesR.push(x);
 // obere Galerie
 for(const x of [...casesL,...casesR]){bookcase(x,caseW,6,40,3)}
 // Galerie-Boden + Geländer
 const gal=(a,b)=>{R(a,40,b-a,4,C.wmd);R(a,40,b-a,1,C.whl);R(a,44,b-a,1,C.wdk);R(a,32,b-a,1,C.wlt);for(let x=a+1;x<b;x+=3)R(x,33,1,7,C.wmd);};
 gal(0,sideL+2);gal(sideR-2,W);
 // untere Regale
 for(const x of [...casesL.slice(1),...casesR.slice(1)])bookcase(x+1,caseW-2,48,86,3);
 // Lesesessel und Pflanze in der freien Nische
 if(casesR.length){const px=casesR[0]+caseW-6;R(px,80,6,6,'#7a4a2a');R(px,80,6,1,C.whl);for(const [a,b] of [[2,-1],[1,-3],[3,-4],[0,-2],[4,-2],[2,-6],[5,-5],[-1,-4]])P(px+a+1,80+b,'#3f8f5a');P(px+3,74,'#6fd08a');P(px+1,77,'#6fd08a')}
 // Leiter
 {const lx=casesR.length>1?casesR[1]+caseW-9:casesL.length>1?casesL[1]+4:null;if(lx!=null){for(let y=34;y<88;y++){P(lx+Math.round((y-34)*.08),y,C.whl);P(lx+6+Math.round((y-34)*.08),y,C.whl)}for(let y=38;y<86;y+=5)R(lx+1+Math.round((y-34)*.08),y,5,1,C.wlt)}}
 // Laternen an der Galerie
 for(const lx of [sideL-3,sideR+2]){R(lx,44,1,3,C.wdk);R(lx-1,47,3,4,C.gold2);P(lx,48,C.cream);P(lx,49,C.warm);anim.flames.push([lx,48,C.cream,0]);lights.push({x:lx,y:49,r:18,c:[255,180,90],k:.5})}

 /* Hängende Sterne und Monde */
 const hangX=[win.x+6,win.x+20,win.x+win.w-8,cx+4];
 for(const [i,hx] of hangX.entries()){const len=6+(i*5)%10;R(hx,-TY,1,len+TY,'#6c6a9a');anim.hang.push([hx,len+1,i%2])}
 /* Hohe Bildschirme: weitere Galerien, Rosettenfenster und Deckenbalken über der Szene */
 if(TY>0){
  for(let k=1;6-44*k+34>-TY+6;k++){const y0=6-44*k;
   for(const x of [...casesL,...casesR])bookcase(x,caseW,y0,y0+34,3);
   gal(0,sideL+2);gal(sideR-2,W);
   const off=-44*k;R(0,40+off,sideL+2,4,C.wmd);R(0,40+off,sideL+2,1,C.whl);R(sideR-2,40+off,W-sideR+2,4,C.wmd);R(sideR-2,40+off,W-sideR+2,1,C.whl);
   R(0,32+off,sideL+2,1,C.wlt);R(sideR-2,32+off,W-sideR+2,1,C.wlt);for(let x=1;x<sideL+2;x+=3)R(x,33+off,1,7,C.wmd);for(let x=sideR-1;x<W;x+=3)R(x,33+off,1,7,C.wmd);
   for(const lx of [sideL-3,sideR+2]){R(lx,44+off,1,3,C.wdk);R(lx-1,47+off,3,4,C.gold2);P(lx,48+off,C.cream);anim.flames.push([lx,48+off,C.cream,0]);lights.push({x:lx,y:49+off,r:18,c:[255,180,90],k:.45})}
  }
  // Rosettenfenster über dem großen Fenster
  if(TY>34){const ry=-20,rr=14;
   for(let y=-rr-2;y<=rr+2;y++)for(let x=-rr-2;x<=rr+2;x++){const d=x*x+y*y;if(d<=rr*rr){const b=BAYER[((x+64)&3)+(((y+64)&3)<<2)]/16;P(cx+x,ry+y,(y+rr)/(2*rr)+b*.3<.5?C.sky0:C.sky1)}else if(d<=(rr+2)*(rr+2))P(cx+x,ry+y,((x+y)&1)?'#4b4670':'#5d5888')}
   for(let a=0;a<6.28;a+=.785)for(let r2=3;r2<rr;r2++)P(Math.round(cx+Math.cos(a)*r2),Math.round(ry+Math.sin(a)*r2),C.gold2);
   for(let a=0;a<6.28;a+=.05)P(Math.round(cx+Math.cos(a)*rr),Math.round(ry+Math.sin(a)*rr),C.gold2);
   for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(x*x+y*y<=5)P(cx+x,ry+y,C.gold);
   for(let i=0;i<10;i++){const a=r()*6.28,d=4+r()*(rr-5);const x=Math.round(cx+Math.cos(a)*d),y=Math.round(ry+Math.sin(a)*d);P(x,y,C.ice);anim.stars.push([x,y])}
   lights.push({x:cx,y:ry,r:30,c:[90,120,255],k:.25})}
  // Deckenbalken mit Laternen
  R(0,-TY,W,4,C.wdk);R(0,-TY+4,W,1,C.wlt);for(let x=0;x<W;x+=20)R(x,-TY,3,6,C.wmd);
  for(let x=14;x<W;x+=46){if(Math.abs(x-cx)<18)continue;const len=8+((x*7)%9);R(x,-TY+5,1,len,'#6c6a9a');const ly=-TY+5+len;R(x-1,ly,3,4,C.gold2);R(x-2,ly,5,1,C.wdk);P(x,ly+2,C.cream);anim.flames.push([x,ly+2,C.cream,0]);lights.push({x,y:ly+2,r:20,c:[255,180,90],k:.45})}
 }

 /* Boden */
 for(let y=86;y<H+BOT;y++)R(0,y,W,1,y%3?C.floor:C.floor2);
 for(let y=86;y<H+BOT;y+=3){const off=(y*7)%11;for(let x=off;x<W;x+=11)P(x,y+1,C.wdk)}
 R(0,86,W,1,C.floorhl);
 // Teppich
 const rw=Math.min(70,W*.5|0),rx=cx-rw/2|0;R(rx,90,rw,9,C.rug);R(rx,90,rw,1,C.rugG);R(rx,98,rw,1,C.rugG);
 for(let x=rx+3;x<rx+rw-3;x+=8){P(x+3,92,C.rugG);R(x+2,93,3,1,C.rugG);R(x+1,94,5,1,C.rug2);P(x+3,94,C.rugG);R(x+2,95,3,1,C.rugG);P(x+3,96,C.rugG)}
 for(let x=rx;x<rx+rw;x+=2){P(x,89,C.rugG)}

 /* Schreibtisch links mit Kerze */
 if(casesL.length){const dx=Math.max(2,win.x-30),dy=74;
  R(dx,dy,24,3,C.wlt);R(dx,dy,24,1,C.whl);R(dx+1,dy+3,2,12,C.wmd);R(dx+21,dy+3,2,12,C.wmd);R(dx+3,dy+3,18,4,C.wmd);R(dx+10,dy+4,4,1,C.gold2);
  R(dx+3,dy-2,7,2,C.cream);P(dx+6,dy-2,'#b8a77a');R(dx+3,dy-1,7,1,'#d9cfa8'); // offenes Buch
  R(dx+13,dy-3,5,1,'#8c2f39');R(dx+13,dy-2,5,1,'#2f5d73');R(dx+14,dy-4,4,1,'#3f6e4a'); // Stapel
  R(dx+20,dy-4,1,4,C.cream);P(dx+20,dy-5,C.warm);anim.flames.push([dx+20,dy-5,C.gold,0]); // Kerze
  P(dx+10,dy-4,C.ice);P(dx+11,dy-3,C.ice);P(dx+12,dy-2,'#8fa6e8'); // Feder
  lights.push({x:dx+20,y:dy-5,r:26,c:[255,170,80],k:.9})}

 /* Holo-Sternkarte rechts */
 if(casesR.length){const hx=Math.min(W-26,win.x+win.w+8),hy=66;
  R(hx+9,hy+14,6,6,'#25306a');R(hx+7,hy+19,10,2,'#3a4677');
  g.globalAlpha=.25;R(hx,hy,24,13,C.cyan);g.globalAlpha=1;
  R(hx,hy,24,1,C.cyan);R(hx,hy+12,24,1,C.cyan);R(hx,hy,1,13,C.cyan);R(hx+23,hy,1,13,C.cyan);
  const pts=[[4,3],[9,6],[14,4],[19,8],[11,9]];for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c2,d]=pts[i+1];const n=Math.max(Math.abs(c2-a),Math.abs(d-b));for(let s=0;s<=n;s++)P(hx+Math.round(a+(c2-a)*s/n),hy+Math.round(b+(d-b)*s/n),'#7fdcff')}
  for(const [a,b] of pts)P(hx+a,hy+b,'#ffffff');
  lights.push({x:hx+12,y:hy+6,r:16,c:[90,220,255],k:.35})}

 /* Teleskop */
 {const tx=cx+14,ty=78;
  for(let i=0;i<10;i++){P(tx-i*.5|0,ty+i,C.wlt);P(tx+i*.5|0,ty+i,C.wlt);P(tx,ty+i,C.wmd)}
  for(let i=0;i<22;i++){const x=tx-Math.round(i*.75),y=ty-Math.round(i*.9);R(x-1,y-1,3,3,i<4?C.gold2:i>18?C.gold:'#3b4a8c');P(x,y-1,i>18?C.cream:'#6273b8')}
  R(tx-1,ty-1,3,3,C.gold2)}

 /* Planetarium-Tisch in der Mitte */
 {const ox=cx-8,oy=82;
  R(ox-9,oy,18,2,C.wlt);R(ox-9,oy,18,1,C.whl);R(ox-7,oy+2,14,2,C.wmd);R(ox-1,oy+4,2,6,C.wmd);R(ox-5,oy+9,10,2,C.wdk);
  R(ox-1,oy-6,2,6,C.gold2);
  anim.orr={x:ox,y:oy-9};lights.push({x:ox,y:oy-9,r:26,c:[255,200,90],k:.7})}

 /* Licht: Bayer-gerasterte Aufhellung */
 g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,W,HT),d=im.data;
 for(let yy=0;yy<HT;yy++)for(let x=0;x<W;x++){const y=yy-TY;
  let lr=0,lg=0,lb=0;
  for(const L of lights){const dx=x-L.x,dy=(y-L.y)*1.2,q=1-Math.sqrt(dx*dx+dy*dy)/L.r;if(q>0){const k=q*q*L.k;lr+=L.c[0]*k;lg+=L.c[1]*k;lb+=L.c[2]*k}}
  // Mondlicht-Strahlen vom Fenster schräg auf den Boden
  if(y>win.bot-6&&!inWin(x,y)){const u=x-(cx-26)-(y-50)*.55;if(u>0&&u<26&&((u|0)%9)<5){const k=.14*(1-(y-50)/60);lr+=60*k;lg+=80*k;lb+=170*k}}
  const th=(BAYER[(x&3)+((y&3)<<2)]+.5)/16;
  const q=v=>{const s=v/14,f=Math.floor(s),fr2=s-f;return (f+(fr2>th?1:0))*14};
  const i=(yy*W+x)*4;
  // Ränder leicht abdunkeln (Vignette)
  const vx=Math.abs(x-cx)/(W/2),vy=y/H,vig=(1-Math.max(0,vx-.6)*.5-(vy<.08&&!TY?.15:0))*(TY&&yy<TY*.6?.6+.4*yy/(TY*.6):1)*(y>H?Math.max(.45,1-(y-H)/90):1);
  d[i]=Math.min(255,d[i]*vig+q(lr));d[i+1]=Math.min(255,d[i+1]*vig+q(lg));d[i+2]=Math.min(255,d[i+2]*vig+q(lb));
 }
 g.putImageData(im,0,0);
 for(let i=0;i<14;i++)anim.motes.push([cx-20+r()*40,52+r()*30,r()*6.28]);
 anim.float=[[win.x-2,50,'#a8423c',0],[win.x+win.w-3,54,'#2f5d73',2]];
 return {cv,anim,W,TY,HT};
}

function frame(g,S,t){
 const {anim}=S;g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);g.translate(0,S.TY||0);
 const P=(x,y,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1)};
 // Sterne funkeln
 anim.stars.forEach(([x,y],i)=>{const v=Math.sin(t*2+i*1.7);if(v>.6){P(x,y,'#ffffff');P(x-1,y,'#8fa6e8');P(x+1,y,'#8fa6e8')}else if(v<-.5)P(x,y,'#3a3f80')});
 // Hängende Ornamente
 anim.hang.forEach(([x,y,k],i)=>{const sw=Math.round(Math.sin(t*1.3+i)*.6);const X=x+sw;
  if(k){P(X,y,C.gold);P(X-1,y+1,C.gold);P(X-1,y+2,C.gold);P(X,y+3,C.gold);P(X,y+1,'#fff6cf')}
  else{const b=Math.sin(t*3+i)>0?'#ffffff':C.ice;P(X,y,b);P(X-1,y+1,C.ice);P(X+1,y+1,C.ice);P(X,y+1,b);P(X,y+2,C.ice);P(X,y-1,C.ice)}});
 // Flammen flackern
 anim.flames.forEach(([x,y,c,blue],i)=>{const f=Math.sin(t*9+i*2.3)+Math.sin(t*13+i);if(blue){P(x,y,f>0?'#d8f6ff':'#9fe3ff');return}
  P(x,y,f>.4?'#fff6cf':c);if(f>-.2)P(x,y-1,f>.8?'#fff6cf':C.warm)});
 // Planetarium: Sonne + kreisende Planeten
 if(anim.orr){const {x,y}=anim.orr;
  g.fillStyle='rgba(255,209,102,.25)';g.fillRect(x-4,y-3,8,7);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<=5)P(x+i,y+j,i+j<-1?'#fff6cf':(i+j>1?C.warm:C.gold));
  [[7,3,'#5ddcff',1.1],[10,4,'#ff5c8a',.7],[5,2,'#5ef2c1',1.8]].forEach(([rx,ry,c,sp],k)=>{
   for(let a=0;a<6.28;a+=.35){if(((a*10)|0)%2)P(x+Math.cos(a)*rx,y+Math.sin(a)*ry*.6,'rgba(255,209,102,.35)')}
   const a=t*sp+k*2;P(x+Math.cos(a)*rx,y+Math.sin(a)*ry*.6,c);P(x+Math.cos(a)*rx+1,y+Math.sin(a)*ry*.6,shade(c,.7))})}
 // Schwebende Bücher
 anim.float.forEach(([x,y,c,ph])=>{const Y=y+Math.round(Math.sin(t*1.5+ph)*1.5);g.fillStyle=c;g.fillRect(x,Y,4,3);P(x+2,Y,'#0b0f2c');g.fillStyle='#fff1c4';g.fillRect(x,Y,4,1);P(x+2,Y,'#0b0f2c')});
 // Staub im Mondlicht
 anim.motes.forEach(([x,y,p],i)=>{const X=x+Math.sin(t*.4+p)*3,Y=y+Math.sin(t*.3+p*2)*2;if(Math.sin(t+p*3)>.2)P(X,Y,'rgba(207,230,255,.6)')});
 g.setTransform(1,0,0,1,0,0);
}

let live=[];const CACHE={};
function draw(el,opt={}){
 const css=el.clientWidth||360,scale=opt.scale||(css<720?2:3);
 const W=Math.max(150,Math.min(520,Math.ceil(css/scale)));
 let cv=el.querySelector('canvas.lscene');if(!cv){cv=document.createElement('canvas');cv.className='lscene';el.prepend(cv)}
 if(cv._W!==W){cv.width=W;cv.height=H;cv._W=W;cv._S=CACHE[W]||(CACHE[W]=build(W))}
 cv.style.height=(H*scale)+'px';el.style.height=(H*scale)+'px';
 const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 frame(g,cv._S,performance.now()/1000);
 if(!live.includes(cv))live.push(cv);
 return cv;
}
let raf=0,last=0;
function loop(ts){
 raf=requestAnimationFrame(loop);
 if(ts-last<125)return;last=ts; // ~8 fps wirkt pixelig und spart Akku
 live=live.filter(cv=>cv.isConnected&&cv.style.display!=='none');if(!live.length){cancelAnimationFrame(raf);raf=0;return}
 if(document.hidden||(window.LibScene.calm&&window.LibScene.calm()))return;
 for(const cv of live){const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;frame(cv.getContext('2d'),cv._S,ts/1000)}
}
function mount(el,opt){const cv=draw(el,opt);if(!raf)raf=requestAnimationFrame(loop);return cv}
// Für den Einstieg: Szene als Bild in passender Größe
function image(W){return build(Math.max(150,Math.min(520,W))).cv}
// Ganzer Seitenhintergrund für den Library-Tab
let BG=null,bgT=0;
function bg(on){
 if(!on){if(BG)BG.style.display='none';return}
 if(!BG){BG=document.createElement('canvas');BG.id='libBg';BG.setAttribute('aria-hidden','true');const sky=document.getElementById('sky');(sky&&sky.parentNode?sky.parentNode.insertBefore(BG,sky.nextSibling):document.body.prepend(BG));
  addEventListener('resize',()=>{clearTimeout(bgT);bgT=setTimeout(()=>{if(BG.style.display!=='none'){BG._k='';bg(true)}},200)})}
 BG.style.display='block';
 const sc=Math.min(innerWidth,innerHeight)<600?3:4,W=Math.max(150,Math.min(700,Math.ceil(innerWidth/sc)));
 // Das große Fenster soll im freien Bereich oben auf der Startseite stehen
 const hero=Math.round(Math.max(200,Math.min(340,innerHeight*.38))),top0=(document.querySelector('header')||{offsetHeight:80}).offsetHeight||80;
 document.body.style.setProperty('--libhero',hero+'px');
 let TY=Math.round((top0+hero/2)/sc)-30,off=0;if(TY<0){off=TY*sc;TY=0}
 const BOT=Math.max(0,Math.ceil(innerHeight/sc)-(TY+H)+Math.ceil(-off/sc));
 const k=W+'x'+TY+'x'+BOT;if(BG._k!==k){BG._k=k;BG._S=CACHE[k]||(CACHE[k]=build(W,TY,BOT));BG.width=W;BG.height=BG._S.HT}
 BG.style.top=off+'px';const HT=BG._S.HT;
 BG.style.width=(W*sc)+'px';BG.style.height=(HT*sc)+'px';
 const g=BG.getContext('2d');g.imageSmoothingEnabled=false;frame(g,BG._S,performance.now()/1000);
 if(!live.includes(BG))live.push(BG);if(!raf)raf=requestAnimationFrame(loop);
}
window.LibScene={mount,image,bg,H,calm:null,_frame:frame,_build:build};
})();
