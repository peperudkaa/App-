/* Orbitcode – Pixel-Art-Hintergrund fürs Profil: Mondsee mit zwei Schwänen.
   Nachtblauer Wald, Laternen, Seerosen, Glühwürmchen, Spiegelungen im Wasser.
   Selbst gezeichnet (prozedural), hochskaliert ohne Glättung. ProfileScene.bg(true/false). */
(function(){
'use strict';
const H=100,WL=66; // Wasserlinie der Schwäne
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const C={sky:['#070720','#0e0b34','#1a1048','#28165a','#2c2470','#2a3c84'],mist:'#7a68c8',tree1:'#1b2a66',tree2:'#142057',tree3:'#0c1440',trunk:'#08102e',leaf:'#1a1650',leafh:'#2f6a8a',
 water:['#0a1236','#0d1844','#112052','#152862'],rip:'#3e5cb0',riph:'#8fb0ff',
 sw:['#ffffff','#e8f6ff','#c8e4ff','#a2c0f4','#8492e0','#6060b8'],beak:'#5ff5d8',beakd:'#2bb8a8',eye:'#0b0f2c',
 pad:'#1d4a6a',padh:'#2f6f8f',padd:'#123247',lotus:'#ffd2f4',lotus2:'#e08ad8',lotusc:'#7ff9e6',lamp:'#cfe6ff',lampg:'#7fb6ff',bell:'#f2f6ff',stem:'#2f6a7a',fly:'#e6ff9a'};

function build(W,TY,BOT){
 TY=Math.max(0,TY|0);BOT=Math.max(0,BOT|0);const HT=TY+H+BOT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=HT;const g=cv.getContext('2d');g.translate(0,TY);
 const rf=document.createElement('canvas');rf.width=W;rf.height=HT;const gr=rf.getContext('2d');gr.translate(0,TY); // Spiegelungen
 const r=rng(5);
 const R=(x,y,w,h,c,G)=>{if(w<=0||h<=0)return;(G||g).fillStyle=c;(G||g).fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(x,y,c,G)=>R(x,y,1,1,c,G);
 const cx=Math.round(W/2);const lights=[];const anim={lamps:[],flies:[],stars:[],lotus:[],sparkle:[]};
 const bay=(x,y)=>BAYER[((x+256)&3)+(((y+256)&3)<<2)]/16;

 const ramp=(cols,n)=>{const o=[];for(let i=0;i<cols.length-1;i++)for(let j=0;j<n;j++)o.push(mix(cols[i],cols[i+1],j/n));o.push(cols[cols.length-1]);return o};
 const SKY=ramp(C.sky,3),WAT=ramp(C.water,4);
 /* Himmel */
 const top=-TY,horizon=54;
 for(let y=top;y<horizon;y++){const t=(y-top)/(horizon-top);for(let x=0;x<W;x++){const v=t*(SKY.length-1)+bay(x,y)*.9;P(x,y,SKY[Math.min(SKY.length-1,v|0)])}}
 for(let i=0;i<W*(horizon-top)/45;i++){const x=r()*W|0,y=top+(r()*(horizon-top)*.7)|0;P(x,y,r()<.25?'#ffffff':'#8fa6e8');if(r()<.3)anim.stars.push([x,y])}
 // Monde
 const moon=(mx,my,mr,c1,c2)=>{for(let y=-mr;y<=mr;y++)for(let x=-mr;x<=mr;x++){const d=x*x+y*y;if(d<=mr*mr)P(mx+x,my+y,(x+y)<-mr*.4||bay(x,y)>.75?c1:c2)}};
 moon(Math.round(W*.72),horizon-40,6,'#f4f1ff','#cfd6ff');moon(Math.round(W*.78),horizon-31,2,'#c3a6ff','#8f7ad8');
 lights.push({x:W*.72,y:horizon-40,r:30,c:[120,140,255],k:.25});

 // Nebelband (violett/türkis)
 for(let y=top;y<horizon-6;y++)for(let x=0;x<W;x++){const n=Math.sin(x*.035+y*.06)+Math.sin(x*.011-y*.09+2)*1.2+Math.sin((x+y)*.05)*.5;const v=n-(Math.abs(y-(top+(horizon-top)*.45))/((horizon-top)*.35))*1.6;
  if(v>.9&&bay(x,y)<.5)P(x,y,'#3a2a7e');if(v>1.5&&bay(x,y)<.35)P(x,y,'#5a3a96');if(v>2.1&&bay(x,y)<.25)P(x,y,'#2e7a9a')}
 // Ringplanet
 {const px0=Math.round(W*.3),py0=horizon-34,pr=8;
  for(let y=-pr;y<=pr;y++)for(let x=-pr;x<=pr;x++){const d=x*x+y*y;if(d<=pr*pr){const l=(-x-y)/(pr*1.6)+bay(x,y)*.5;P(px0+x,py0+y,l>.55?'#ffb3c8':l>.15?'#e07aa6':l>-.3?'#a04a8a':'#5a2a6a');if(Math.abs(y+x*.15-2)<1)P(px0+x,py0+y,'#ffd0dc')}}
  for(let a=0;a<6.283;a+=.02){const x=Math.round(px0+Math.cos(a)*17),y=Math.round(py0+Math.sin(a)*4-Math.cos(a)*2);if(Math.sin(a)>0||Math.hypot(x-px0,y-py0)>pr)P(x,y,Math.sin(a)>0?'#ffe1a8':'#c79a6a')}
  lights.push({x:px0,y:py0,r:26,c:[200,110,190],k:.25})}
 /* Nebliger Wald im Hintergrund, drei Ebenen */
 const forest=(base,hgt,step,col,seed)=>{for(let x=-6;x<W+6;x+=step){const h=hgt*(.6+.4*Math.abs(Math.sin(x*.13+seed)));const w=3+Math.abs(Math.sin(x*.7+seed))*4;
  for(let y=0;y<h;y++){const ww=Math.round(w*(.4+.6*Math.min(1,y/h*1.6))+Math.sin(y*.8+x)*1.5);R(x-ww,base-h+y,ww*2+1,1,col)}}};
 const shroom=(x,base,h,cw,col,cap)=>{R(x-1,base-h,3,h,col);for(let y=0;y<cw*.5;y++){const w=Math.round(cw*Math.sqrt(1-(y/(cw*.5))**2));R(x-w,base-h-y,w*2+1,1,cap)}};
 const spire=(x,base,h,col,hi)=>{for(let y=0;y<h;y++){const w=Math.max(0,Math.round((1-y/h)*3));R(x-w,base-y,w*2+1,1,col);if(y%3===0)P(x-w,base-y,hi)}};
 for(let x=-4;x<W+8;x+=7){const k=Math.abs(Math.sin(x*.37));if(k>.55)shroom(x,horizon,10+k*14,6+k*6,'#2a2f7a','#363a8c');else spire(x,horizon,14+k*26,'#2a3a88','#4a5ab0')}
 forest(horizon,20,8,'#1f2a72',3);
 for(let x=3;x<W;x+=13){const k=Math.abs(Math.sin(x*.21+1));if(k>.4)shroom(x,horizon,6+k*10,4+k*5,'#161f5a','#1d2668');else spire(x,horizon,8+k*16,'#18205e','#2e3a86')}
 for(let x=5;x<W;x+=23){const k=Math.abs(Math.sin(x*.5));if(k>.5){P(x,horizon-8-k*14,'#7ff9e6');lights.push({x,y:horizon-8-k*14,r:7,c:[90,230,210],k:.35})}}
 // Nebel über dem Wasser
 g.save();for(let y=horizon-12;y<horizon+4;y++){const a=Math.max(0,.32-Math.abs(y-horizon+3)/40);for(let x=0;x<W;x++){const d=1-Math.min(1,Math.abs(x-cx)/(W*.55));g.globalAlpha=Math.round(a*d*8)/8;if(g.globalAlpha>0)P(x,y,C.mist)}}g.restore();

 /* See */
 for(let y=horizon;y<H+BOT;y++){const t=Math.min(1,(y-horizon)/(46+BOT*.5));for(let x=0;x<W;x++){const v=t*(WAT.length-1)+bay(x,y)*.9;P(x,y,WAT[Math.min(WAT.length-1,v|0)])}}
 for(let i=0;i<W*1.2;i++){const y=horizon+2+(r()*(44+BOT))|0,x=r()*W|0,len=2+(r()*6|0);if(Math.abs(x-cx)<40&&y<WL+30&&y>WL-6)continue;R(x,y,len,1,y<horizon+20?C.rip:'#24397e')}
 // Mondlicht-Pfad
 for(let y=horizon+1;y<H+BOT;y++){if(r()<.45)continue;const spread=4+(y-horizon)*.35,w=1+(r()*4|0);const x=Math.round(W*.72+(r()-.5)*spread*2-w/2);R(x,y,w,1,r()<.4?C.riph:C.rip);if(r()<.3)anim.sparkle.push([x,y,w])}

 /* Bäume am Rand mit Laternen */
 const bigTree=(x0,dir)=>{
  R(x0-4,top,9,H-top-14,'#0d1640');for(let y=top;y<H-14;y++){P(x0+dir*-4,y,'#2a3f8a');if(y%4===0)P(x0-1+(y%3),y,'#16245e')}
  for(let y=H-14;y<H-6;y++){const w=5+(y-(H-14));R(x0-w,y,w*2+1,1,C.trunk)}
  // Äste mit Laub
  for(let k=0;k<4;k++){const by=top+10+k*((horizon-top-6)/4);const len=Math.round(W*.16+k*3);
   for(let i=0;i<len;i++){const x=x0+dir*(4+i),y=Math.round(by+Math.sin(i*.12)*2+i*.12);R(x,y,1,2,C.trunk)}
   for(let i=0;i<len*2;i++){const x=x0+dir*(4+r()*len),y=by-4+r()*8;R(x,y,2+(r()*3|0),1,r()<.3?C.leafh:C.leaf)}
   for(let i=0;i<len/5;i++){const x=Math.round(x0+dir*(6+r()*len)),y=Math.round(by-3+r()*6);const c=r()<.5?'#ff8ad8':'#7ff9e6';P(x,y,c);P(x,y+1,c);lights.push({x,y,r:5,c:c==='#7ff9e6'?[90,230,210]:[230,110,200],k:.3})}
   if(k===1||k===3){const lx=Math.round(x0+dir*(len*.75)),ly=Math.round(by+len*.09+2),str=6+k*2;R(lx,ly,1,str,'#2a3a7a');
    const L=ly+str;R(lx-1,L,3,1,'#7ff9e6');R(lx-2,L+1,5,1,'#bff8ff');R(lx-1,L+1,3,1,'#e8ffff');R(lx-5,L+2,11,1,'#8a94c8');R(lx-6,L+3,13,1,'#c4cbef');R(lx-5,L+4,11,1,'#5a62a0');P(lx-3,L+3,'#ffe066');P(lx,L+3,'#7ff9e6');P(lx+3,L+3,'#ffe066');
    for(let k2=0;k2<5;k2++){const w=1+k2;for(let x=-w;x<=w;x++)if(bay(lx+x,L+5+k2)<.5-k2*.08)P(lx+x,L+5+k2,'#5ad8c8')}
    anim.lamps.push([lx,L+1]);lights.push({x:lx,y:L+4,r:24,c:[90,220,210],k:.6})}}
  // Blätterdach
  for(let i=0;i<W*.6;i++){const x=x0+dir*(r()*W*.28)-dir*4,y=top+r()*12;R(x,y,3+(r()*4|0),1+(r()*2|0),r()<.25?C.leafh:C.leaf)}
 };
 bigTree(Math.round(W*.06),1);bigTree(Math.round(W*.94),-1);
 // Uferpflanzen: Maiglöckchen in den unteren Ecken
 const bells=(x0,dir)=>{for(let k=0;k<3;k++){const sx=x0+dir*k*6,sy=H-2-k*3;for(let y=0;y<14;y++)P(sx+Math.round(Math.sin(y*.2)*2)*dir,sy-y,C.stem);
  for(let b=0;b<4;b++){const bx=sx+dir*(2+b*2),by=sy-13+b*3;R(bx,by,1,1,C.stem);R(bx-1,by+1,3,2,C.bell);P(bx-1,by+3,C.bell);P(bx+1,by+3,C.bell);lights.push({x:bx,y:by+2,r:6,c:[200,220,255],k:.3})}}};
 const reeds=(x0,dir)=>{for(let k=0;k<9;k++){const x=x0+dir*k*2+((k*5)%3),h=10+((k*7)%9);for(let y=0;y<h;y++)P(x+Math.round(Math.sin(y*.15+k)*(y/h)*2)*dir,H-1-y,y>h-4&&k%3===0?'#3a5a9a':'#0f1d4f');if(k%3===0){const c=k%2?'#ff8ad8':'#7ff9e6';R(x-1,H-h-3,3,3,c);P(x,H-h-2,'#ffffff');lights.push({x,y:H-h-2,r:9,c:k%2?[230,110,200]:[90,230,210],k:.45})}}};reeds(Math.round(W*.03),1);reeds(Math.round(W*.97),-1);

 /* Seerosen */
 const pad=(x,y,rx,G)=>{const ry=Math.max(2,Math.round(rx*.38));for(let yy=-ry;yy<=ry;yy++)for(let xx=-rx;xx<=rx;xx++){const d=(xx*xx)/(rx*rx)+(yy*yy)/(ry*ry);if(d<=1&&!(xx>0&&Math.abs(yy)<=Math.abs(xx)*.25&&xx>rx*.2))P(x+xx,y+yy,d>.7?C.padd:(yy<0&&xx<0?C.padh:C.pad),G)}};
 const lotus=(x,y)=>{R(x-3,y,7,1,C.lotus2);R(x-2,y-1,5,1,C.lotus);P(x-3,y-1,C.lotus2);P(x+3,y-1,C.lotus2);R(x-1,y-2,3,1,C.lotus);P(x-2,y-3,C.lotus);P(x,y-3,C.lotus);P(x+2,y-3,C.lotus);P(x,y-4,'#ffffff');P(x,y-1,C.lotusc);anim.lotus.push([x,y]);lights.push({x,y:y-2,r:13,c:[230,130,220],k:.5})};
 const pads=[[.18,80,5],[.25,90,7],[.12,94,6],[.72,84,6],[.82,92,8],[.64,95,5],[.9,80,4],[.35,97,5]];
 for(const [fx,y,rx] of pads)pad(Math.round(W*fx),y,rx);
 lotus(Math.round(W*.25),88);lotus(Math.round(W*.82),90);lotus(Math.round(W*.18),78);

 /* Zwei Schwäne, die Hälse bilden ein Herz */
 const SW=C.sw;
 function swan(dir,G,refl){
  const bx=cx-dir*15,by=WL-6; // Körpermitte
  const px=(x,y,c)=>{if(refl)P(x,2*WL-y,c,G);else P(x,y,c,G)};
  // Körper + gewölbter Flügel + Schwanz
  for(let y=-14;y<=6;y++)for(let x=-18;x<=18;x++){
   const body=(x*x)/324+(y*y)/(y>0?36:49)<=1&&y>-5;
   const wx=x+dir*4,wy=y+5;const wing=(wx*wx)/169+(wy*wy)/(wy<0?90:30)<=1&&y<=2;
   const tx=dir>0?-x:x;const tail=tx>12&&tx<19&&y<=1&&y>=-3-(tx-12)*1.1;
   if(!(body||wing||tail))continue;
   const X=bx+x*dir;
   let s=(-x*dir*.035)+(y*.11)+bay(X,y)*.35;
   if(wing&&!body)s-=.2;
   if(wing&&y<0){const f=(x*dir+y*1.5+80)%6;if(f<1)s+=.55} // Federn
   if(y>3)s+=.35;
   const i=Math.max(0,Math.min(SW.length-1,Math.round(1.2+s*2.6)));px(X,by+y,SW[i])}
  // Hals: Kurve vom Körper nach oben, zur Mitte geneigt (Herzform)
  const b0={x:bx+dir*13,y:by-4},c1={x:bx+dir*4,y:by-34},e={x:cx-dir*4,y:by-30};
  for(let k=0;k<=1;k+=.012){const x=(1-k)*(1-k)*b0.x+2*(1-k)*k*c1.x+k*k*e.x,y=(1-k)*(1-k)*b0.y+2*(1-k)*k*c1.y+k*k*e.y;const th=k<.25?4:3;
   for(let j=0;j<th;j++)px(Math.round(x)+(dir>0?j:-j)-(dir>0?1:-1),Math.round(y),j===0?SW[2]:j===th-1?SW[4]:SW[1])}
  // Kopf
  const hx=e.x,hy=e.y;for(let y=-3;y<=2;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<=9)px(hx+x,hy+y,y<-1?SW[0]:y<1?SW[1]:SW[3]);
  // Leuchtfühler
  for(let k=0;k<5;k++)px(hx-dir*(1+(k>2?1:0)),hy-3-k,SW[3]);px(hx-dir*2,hy-8,'#7ff9e6');px(hx-dir*3,hy-8,'#7ff9e6');px(hx-dir*2,hy-9,'#7ff9e6');px(hx-dir*3,hy-9,'#bff8ff');
  // Sternpunkte auf dem Flügel
  for(const [sx,sy] of [[3,-7],[7,-5],[-1,-4],[10,-2],[5,-1]]){px(bx+dir*sx,by+sy,'#7ff9e6')}
  px(hx+dir*3,hy+1,C.eye);px(hx+dir*4,hy+1,C.eye);px(hx+dir*4,hy+2,C.beak);px(hx+dir*5,hy+2,C.beak);px(hx+dir*5,hy+3,C.beak);px(hx+dir*6,hy+4,C.beakd);px(hx+dir*4,hy+3,C.beakd);px(hx+dir*2,hy-1,C.eye);
 }
 swan(1,g,false);swan(-1,g,false);swan(1,gr,true);swan(-1,gr,true);
 // Seerosen-Spiegelung leicht
 lights.push({x:cx,y:WL-16,r:58,c:[150,165,255],k:.5});for(const dd of [1,-1])lights.push({x:cx-dd*2,y:WL-38,r:10,c:[90,230,210],k:.55});
 // Wasserkranz um die Schwäne
 for(let a=0;a<6.28;a+=.06){const x=Math.round(cx+Math.cos(a)*36),y=Math.round(WL+1+Math.sin(a)*3);if(Math.sin(a)>-.2)P(x,y,C.riph)}

 /* Licht + Raster */
 g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,W,HT),d=im.data;
 for(let yy=0;yy<HT;yy++)for(let x=0;x<W;x++){const y=yy-TY;let lr=0,lg=0,lb=0;
  for(const L of lights){const dx=x-L.x,dy=(y-L.y)*1.2,q=1-Math.sqrt(dx*dx+dy*dy)/L.r;if(q>0){const k=q*q*L.k;lr+=L.c[0]*k;lg+=L.c[1]*k;lb+=L.c[2]*k}}
  const th=(BAYER[(x&3)+((yy&3)<<2)]+.5)/16;const q=v=>{const s=v/12,f=Math.floor(s);return (f+(s-f>th?1:0))*12};
  const i=(yy*W+x)*4;const vx=Math.abs(x-cx)/(W/2);const vig=(1-Math.max(0,vx-.5)*.55)*(y>H?Math.max(.5,1-(y-H)/100):1);
  d[i]=Math.min(255,d[i]*vig+q(lr));d[i+1]=Math.min(255,d[i+1]*vig+q(lg));d[i+2]=Math.min(255,d[i+2]*vig+q(lb))}
 g.putImageData(im,0,0);
 for(let i=0;i<Math.round(W/7);i++)anim.flies.push([r()*W,40+r()*55,r()*6.28,.5+r()]);
 return {cv,rf,anim,W,TY,HT};
}

function frame(g,S,t){
 const {anim}=S;g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);
 // Spiegelung der Schwäne mit Wellen
 const y0=S.TY+WL+1,y1=Math.min(S.HT,S.TY+WL+40);g.globalAlpha=.4;
 for(let y=y0;y<y1;y++){const sh=Math.round(Math.sin(t*2.2+y*.9)*((y-y0)/8+.4));if((y-y0)%3===2)continue;g.drawImage(S.rf,0,y,S.W,1,sh,y,S.W,1)}
 g.globalAlpha=1;g.translate(0,S.TY);
 const P=(x,y,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1)};
 anim.stars.forEach(([x,y],i)=>{if(Math.sin(t*1.5+i*1.9)>.7){P(x,y,'#ffffff');P(x+1,y,'#8fa6e8');P(x-1,y,'#8fa6e8')}});
 anim.sparkle.forEach(([x,y,w],i)=>{if(Math.sin(t*3+i*1.3)>.4)P(x+((t*4+i)|0)%Math.max(1,w),y,'#ffffff')});
 anim.lamps.forEach(([x,y],i)=>{const f=Math.sin(t*4+i*2)+Math.sin(t*7+i);g.fillStyle=f>-.5?'#ffffff':'#7ff9e6';g.fillRect(x-1,y,3,1);if(f>.8){g.fillStyle='rgba(127,249,230,.3)';g.fillRect(x-3,y-1,7,3)}});
 anim.lotus.forEach(([x,y],i)=>{const pu=.5+.5*Math.sin(t*1.6+i);g.fillStyle=`rgba(255,160,230,${(.1+pu*.25).toFixed(3)})`;g.fillRect(x-4,y-5,9,6)});
 anim.flies.forEach(([x,y,p,s],i)=>{const fc=i%3===0?'#ff9ae0':'#9ffcef';const X=(x+Math.sin(t*.6*s+p)*10+t*.8*s)%S.W,Y=y+Math.sin(t*.9*s+p*2)*5;const on=Math.sin(t*2*s+p*4);if(on>0){P(X,Y,fc);if(on>.85){g.fillStyle=i%3===0?'rgba(255,154,224,.3)':'rgba(159,252,239,.3)';g.fillRect(Math.round(X)-1,Math.round(Y)-1,3,3)}}});
 g.setTransform(1,0,0,1,0,0);
}

let BG=null,bgT=0,raf=0,last=0;const CACHE={};
function loop(ts){
 if(!BG||BG.style.display==='none'){raf=0;return}
 raf=requestAnimationFrame(loop);if(ts-last<110)return;last=ts;
 if(document.hidden||(window.ProfileScene.calm&&window.ProfileScene.calm()))return;
 frame(BG.getContext('2d'),BG._S,ts/1000);
}
function bg(on){
 document.body.classList.toggle('inme',!!on);
 if(!on){if(BG)BG.style.display='none';return}
 if(!BG){BG=document.createElement('canvas');BG.id='meBg';BG.setAttribute('aria-hidden','true');const sky=document.getElementById('sky');(sky&&sky.parentNode?sky.parentNode.insertBefore(BG,sky.nextSibling):document.body.prepend(BG));
  addEventListener('resize',()=>{clearTimeout(bgT);bgT=setTimeout(()=>{if(BG.style.display!=='none'){BG._k='';bg(true)}},200)})}
 BG.style.display='block';
 const sc=Math.min(innerWidth,innerHeight)<600?3:4,W=Math.max(150,Math.min(700,Math.ceil(innerWidth/sc)));
 const hero=Math.round(Math.max(200,Math.min(340,innerHeight*.38))),top0=(document.querySelector('header')||{offsetHeight:80}).offsetHeight||80;
 document.body.style.setProperty('--mehero',hero+'px');
 let TY=Math.round((top0+hero*.5)/sc)-(WL-16),off=0;if(TY<0){off=TY*sc;TY=0}
 const BOT=Math.max(0,Math.ceil(innerHeight/sc)-(TY+H)+Math.ceil(-off/sc));
 const k=W+'x'+TY+'x'+BOT;if(BG._k!==k){BG._k=k;BG._S=CACHE[k]||(CACHE[k]=build(W,TY,BOT));BG.width=W;BG.height=BG._S.HT}
 BG.style.top=off+'px';BG.style.width=(W*sc)+'px';BG.style.height=(BG._S.HT*sc)+'px';
 const g=BG.getContext('2d');g.imageSmoothingEnabled=false;frame(g,BG._S,performance.now()/1000);
 if(!raf)raf=requestAnimationFrame(loop);
}
const st=document.createElement('style');st.textContent=`#meBg{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:0;image-rendering:pixelated;pointer-events:none;filter:brightness(.92);display:none}
body.inme #sky{visibility:hidden}
body.inme #v-me{padding-top:calc(var(--mehero,260px) - 40px)}
body.inme #v-me .sh,body.inme #v-me>h1,body.inme #v-me>.muted{text-shadow:0 2px 0 #000,0 0 8px #000}`;
document.head.appendChild(st);
window.ProfileScene={bg,calm:null,_build:build,_frame:frame};
})();
