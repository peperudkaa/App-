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
const C={sky:['#060a24','#0b1238','#121a4c','#1a2560','#243272','#2f4286'],mist:'#5a78c8',tree1:'#1b2a66',tree2:'#142057',tree3:'#0c1440',trunk:'#08102e',leaf:'#0f1a4a',leafh:'#1f3478',
 water:['#0a1236','#0d1844','#112052','#152862'],rip:'#3e5cb0',riph:'#8fb0ff',
 sw:['#ffffff','#eef0ff','#d4daff','#aeb8f2','#8792d8','#5f68b4'],beak:'#ff9a4d',beakd:'#c4602a',eye:'#0b0f2c',
 pad:'#1d4a6a',padh:'#2f6f8f',padd:'#123247',lotus:'#f6e9ff',lotus2:'#d9b8f0',lotusc:'#ffd166',lamp:'#cfe6ff',lampg:'#7fb6ff',bell:'#f2f6ff',stem:'#2f6a7a',fly:'#e6ff9a'};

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
 moon(Math.round(W*.74),top+Math.round((horizon-top)*.22),6,'#f4f1ff','#cfd6ff');moon(Math.round(W*.8),top+Math.round((horizon-top)*.32),2,'#c3a6ff','#8f7ad8');
 lights.push({x:W*.74,y:top+(horizon-top)*.22,r:30,c:[120,140,255],k:.25});

 /* Nebliger Wald im Hintergrund, drei Ebenen */
 const forest=(base,hgt,step,col,seed)=>{for(let x=-6;x<W+6;x+=step){const h=hgt*(.6+.4*Math.abs(Math.sin(x*.13+seed)));const w=3+Math.abs(Math.sin(x*.7+seed))*4;
  for(let y=0;y<h;y++){const ww=Math.round(w*(.4+.6*Math.min(1,y/h*1.6))+Math.sin(y*.8+x)*1.5);R(x-ww,base-h+y,ww*2+1,1,col)}}};
 forest(horizon,30,6,'#2a3f8a',1);forest(horizon,24,8,'#1f3178',3);forest(horizon,16,11,'#16245e',5);
 // Nebel über dem Wasser
 g.save();for(let y=horizon-12;y<horizon+4;y++){const a=Math.max(0,.32-Math.abs(y-horizon+3)/40);for(let x=0;x<W;x++){const d=1-Math.min(1,Math.abs(x-cx)/(W*.55));g.globalAlpha=Math.round(a*d*8)/8;if(g.globalAlpha>0)P(x,y,C.mist)}}g.restore();

 /* See */
 for(let y=horizon;y<H+BOT;y++){const t=Math.min(1,(y-horizon)/(46+BOT*.5));for(let x=0;x<W;x++){const v=t*(WAT.length-1)+bay(x,y)*.9;P(x,y,WAT[Math.min(WAT.length-1,v|0)])}}
 for(let i=0;i<W*1.2;i++){const y=horizon+2+(r()*(44+BOT))|0,x=r()*W|0,len=2+(r()*6|0);R(x,y,len,1,y<horizon+20?C.rip:'#24397e')}
 // Mondlicht-Pfad
 for(let y=horizon+1;y<H+BOT;y++){if(r()<.45)continue;const spread=4+(y-horizon)*.35,w=1+(r()*4|0);const x=Math.round(W*.74+(r()-.5)*spread*2-w/2);R(x,y,w,1,r()<.4?C.riph:C.rip);if(r()<.3)anim.sparkle.push([x,y,w])}

 /* Bäume am Rand mit Laternen */
 const bigTree=(x0,dir)=>{
  R(x0-4,top,9,H-top-14,'#0d1640');for(let y=top;y<H-14;y++){P(x0+dir*-4,y,'#2a3f8a');if(y%4===0)P(x0-1+(y%3),y,'#16245e')}
  for(let y=H-14;y<H-6;y++){const w=5+(y-(H-14));R(x0-w,y,w*2+1,1,C.trunk)}
  // Äste mit Laub
  for(let k=0;k<4;k++){const by=top+10+k*((horizon-top-6)/4);const len=Math.round(W*.16+k*3);
   for(let i=0;i<len;i++){const x=x0+dir*(4+i),y=Math.round(by+Math.sin(i*.12)*2+i*.12);R(x,y,1,2,C.trunk)}
   for(let i=0;i<len*2;i++){const x=x0+dir*(4+r()*len),y=by-4+r()*8;R(x,y,2+(r()*3|0),1,r()<.3?C.leafh:C.leaf)}
   if(k===1||k===3){const lx=Math.round(x0+dir*(len*.75)),ly=Math.round(by+len*.09+2),str=6+k*2;R(lx,ly,1,str,'#2a3a7a');
    const L=ly+str;R(lx-2,L,5,1,'#0b1238');R(lx-2,L+1,5,6,'#0b1238');R(lx-1,L+2,3,4,C.lampg);P(lx,L+3,'#ffffff');R(lx-1,L+7,3,1,'#0b1238');
    anim.lamps.push([lx,L+3]);lights.push({x:lx,y:L+3,r:22,c:[110,170,255],k:.6})}}
  // Blätterdach
  for(let i=0;i<W*.6;i++){const x=x0+dir*(r()*W*.28)-dir*4,y=top+r()*12;R(x,y,3+(r()*4|0),1+(r()*2|0),r()<.25?C.leafh:C.leaf)}
 };
 bigTree(Math.round(W*.06),1);bigTree(Math.round(W*.94),-1);
 // Uferpflanzen: Maiglöckchen in den unteren Ecken
 const bells=(x0,dir)=>{for(let k=0;k<3;k++){const sx=x0+dir*k*6,sy=H-2-k*3;for(let y=0;y<14;y++)P(sx+Math.round(Math.sin(y*.2)*2)*dir,sy-y,C.stem);
  for(let b=0;b<4;b++){const bx=sx+dir*(2+b*2),by=sy-13+b*3;R(bx,by,1,1,C.stem);R(bx-1,by+1,3,2,C.bell);P(bx-1,by+3,C.bell);P(bx+1,by+3,C.bell);lights.push({x:bx,y:by+2,r:6,c:[200,220,255],k:.3})}}};
 const reeds=(x0,dir)=>{for(let k=0;k<9;k++){const x=x0+dir*k*2+((k*5)%3),h=10+((k*7)%9);for(let y=0;y<h;y++)P(x+Math.round(Math.sin(y*.15+k)*(y/h)*2)*dir,H-1-y,y>h-4&&k%3===0?'#3a5a9a':'#0f1d4f');if(k%3===0){R(x-1+0,H-h-3,2,4,'#24346e')}}};reeds(Math.round(W*.03),1);reeds(Math.round(W*.97),-1);

 /* Seerosen */
 const pad=(x,y,rx,G)=>{const ry=Math.max(2,Math.round(rx*.38));for(let yy=-ry;yy<=ry;yy++)for(let xx=-rx;xx<=rx;xx++){const d=(xx*xx)/(rx*rx)+(yy*yy)/(ry*ry);if(d<=1&&!(xx>0&&Math.abs(yy)<=Math.abs(xx)*.25&&xx>rx*.2))P(x+xx,y+yy,d>.7?C.padd:(yy<0&&xx<0?C.padh:C.pad),G)}};
 const lotus=(x,y)=>{R(x-3,y,7,1,C.lotus2);R(x-2,y-1,5,1,C.lotus);P(x-3,y-1,C.lotus2);P(x+3,y-1,C.lotus2);R(x-1,y-2,3,1,C.lotus);P(x-2,y-3,C.lotus);P(x,y-3,C.lotus);P(x+2,y-3,C.lotus);P(x,y-4,'#ffffff');P(x,y-1,C.lotusc);anim.lotus.push([x,y]);lights.push({x,y:y-2,r:12,c:[200,170,255],k:.45})};
 const pads=[[.18,80,5],[.25,90,7],[.12,94,6],[.72,84,6],[.82,92,8],[.64,95,5],[.9,80,4],[.35,97,5]];
 for(const [fx,y,rx] of pads)pad(Math.round(W*fx),y,rx);
 lotus(Math.round(W*.25),88);lotus(Math.round(W*.82),90);lotus(Math.round(W*.18),78);

 /* Zwei Schwäne, die Hälse bilden ein Herz */
 const SW=C.sw;
 function swan(dir,G,refl,v){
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
  const b0={x:bx+dir*13,y:by-4};const PO=[[4,-34,11,-30],[8,-32,7,-32],[17,-24,24,2]];const f=v<=4?v/4:(v-4)/4,A=PO[v<=4?0:1],B=PO[v<=4?1:2],L=i=>A[i]+(B[i]-A[i])*f;
  const c1={x:bx+dir*L(0),y:by+L(1)},e={x:Math.round(bx+dir*L(2)),y:Math.round(by+L(3))};
  for(let k=0;k<=1;k+=.012){const x=(1-k)*(1-k)*b0.x+2*(1-k)*k*c1.x+k*k*e.x,y=(1-k)*(1-k)*b0.y+2*(1-k)*k*c1.y+k*k*e.y;const th=k<.25?4:3;
   for(let j=0;j<th;j++)px(Math.round(x)+(dir>0?j:-j)-(dir>0?1:-1),Math.round(y),j===0?SW[2]:j===th-1?SW[4]:SW[1])}
  // Kopf
  const hx=e.x,hy=e.y;for(let y=-3;y<=2;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<=9)px(hx+x,hy+y,y<-1?SW[0]:y<1?SW[1]:SW[3]);
  px(hx+dir*3,hy+1,C.eye);px(hx+dir*4,hy+1,C.eye);px(hx+dir*4,hy+2,C.beak);px(hx+dir*5,hy+2,C.beak);px(hx+dir*5,hy+3,C.beak);px(hx+dir*6,hy+4,C.beakd);px(hx+dir*4,hy+3,C.beakd);px(hx+dir*2,hy-1,C.eye);
 }
 // Schwäne als eigene Sprites (3 Halsstellungen), damit sie schwimmen können
 const mk=()=>{const c=document.createElement('canvas');c.width=120;c.height=100;const x=c.getContext('2d');x.translate(60-cx,50-WL);return [c,x]};
 const swans={};for(const dir of [1,-1])for(let v=0;v<=8;v++){const [a,ga]=mk(),[b,gb]=mk();swan(dir,ga,false,v);swan(dir,gb,true,v);swans[dir+'_'+v]=[a,b]}

 /* Licht + Raster */
 g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,W,HT),d=im.data;
 for(let yy=0;yy<HT;yy++)for(let x=0;x<W;x++){const y=yy-TY;let lr=0,lg=0,lb=0;
  for(const L of lights){const dx=x-L.x,dy=(y-L.y)*1.2,q=1-Math.sqrt(dx*dx+dy*dy)/L.r;if(q>0){const k=q*q*L.k;lr+=L.c[0]*k;lg+=L.c[1]*k;lb+=L.c[2]*k}}
  const th=(BAYER[(x&3)+((yy&3)<<2)]+.5)/16;const q=v=>{const s=v/12,f=Math.floor(s);return (f+(s-f>th?1:0))*12};
  const i=(yy*W+x)*4;const vx=Math.abs(x-cx)/(W/2);const vig=(1-Math.max(0,vx-.5)*.55)*(y>H?Math.max(.5,1-(y-H)/100):1);
  d[i]=Math.min(255,d[i]*vig+q(lr));d[i+1]=Math.min(255,d[i+1]*vig+q(lg));d[i+2]=Math.min(255,d[i+2]*vig+q(lb))}
 g.putImageData(im,0,0);
 for(let i=0;i<Math.round(W/7);i++)anim.flies.push([r()*W,40+r()*55,r()*6.28,.5+r()]);
 return {cv,rf,swans,anim,W,TY,HT};
}

function frame(g,S,t){
 const {anim}=S;g.setTransform(1,0,0,1,0,0);g.drawImage(S.cv,0,0);
 const P=(x,y,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1)};
 // Schwäne: gleiten gemeinsam über den See, trennen sich, tauchen den Kopf ein und finden wieder zum Herz zusammen
 const cx=Math.round(S.W/2),A=Math.min(34,S.W*.09);
 const drift=Math.round(Math.sin(t*.06)*A),sepR=Math.sin(t*.13+.6),sep=Math.round(Math.max(0,sepR)*12);
 const sw=[1,-1].map(dir=>{const ph=t*.55+(dir>0?0:2.2);const cl=x=>Math.max(0,Math.min(1,x));const up=cl((Math.max(0,sepR)*12-1)/6),dp=cl((Math.sin(ph)-.55)/.3)*cl((sep-6)/3);
  return {dir,ox:drift+(dir>0?-sep:sep),bob:Math.round(Math.sin(t*1.3+dir*1.7)*.7),v:dp>0?4+Math.round(dp*4):Math.round(up*4)}});
 const wy=S.TY+WL;
 // Mondschein-Glanz um die Schwäne
 g.save();g.globalCompositeOperation='lighter';const gx=cx+drift,gr=g.createRadialGradient(gx,wy-16,2,gx,wy-16,60);gr.addColorStop(0,'rgba(70,80,140,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(gx-60,wy-76,120,120);g.restore();
 // Wellenringe
 sw.forEach(s=>{for(let n=0;n<2;n++){const a=((t*.45+n*.5+(s.dir>0?0:.25))%1);const rx=20+a*26,ry=2+a*3,x0=cx-s.dir*15+s.ox;g.fillStyle=`rgba(143,176,255,${((1-a)*.55).toFixed(2)})`;
   for(let k=0;k<6.283;k+=1.6/rx){if(Math.sin(k)<-.15)continue;g.fillRect(Math.round(x0+Math.cos(k)*rx),Math.round(wy+1+Math.sin(k)*ry),1,1)}}
  if(s.v===2){const bx=cx-s.dir*15+s.ox+s.dir*25,a=(t*1.5)%1;g.fillStyle=`rgba(200,220,255,${((1-a)*.8).toFixed(2)})`;for(let k=0;k<6.283;k+=.5)g.fillRect(Math.round(bx+Math.cos(k)*(2+a*6)),Math.round(wy+3+Math.sin(k)*(1+a)),1,1)}});
 // Spiegelungen mit Wellen
 g.globalAlpha=.4;const y0=wy+1,y1=Math.min(S.HT,wy+40);
 sw.forEach(s=>{const im=S.swans[s.dir+'_'+s.v][1];for(let y=y0;y<y1;y++){const sh=Math.round(Math.sin(t*2.2+y*.9)*((y-y0)/8+.4));if((y-y0)%3===2)continue;g.drawImage(im,0,y-s.bob-wy+50,120,1,sh+s.ox+cx-60,y,120,1)}});
 g.globalAlpha=1;
 // Schwäne (Unterkante leicht im Wasser abgeschnitten)
 sw.forEach(s=>{const im=S.swans[s.dir+'_'+s.v][0];g.drawImage(im,0,0,120,51,s.ox+cx-60,s.bob+wy-50,120,51)});
 g.translate(0,S.TY);
 anim.stars.forEach(([x,y],i)=>{if(Math.sin(t*1.5+i*1.9)>.7){P(x,y,'#ffffff');P(x+1,y,'#8fa6e8');P(x-1,y,'#8fa6e8')}});
 anim.sparkle.forEach(([x,y,w],i)=>{if(Math.sin(t*3+i*1.3)>.4)P(x+((t*4+i)|0)%Math.max(1,w),y,'#ffffff')});
 anim.lamps.forEach(([x,y],i)=>{const f=Math.sin(t*4+i*2)+Math.sin(t*7+i);g.fillStyle=f>-.5?'#ffffff':'#cfe6ff';g.fillRect(x,y,1,1);if(f>.8){g.fillStyle='rgba(160,200,255,.35)';g.fillRect(x-2,y-2,5,5)}});
 anim.lotus.forEach(([x,y],i)=>{const pu=.5+.5*Math.sin(t*1.6+i);g.fillStyle=`rgba(230,200,255,${(.1+pu*.25).toFixed(3)})`;g.fillRect(x-4,y-5,9,6)});
 anim.flies.forEach(([x,y,p,s],i)=>{const X=(x+Math.sin(t*.6*s+p)*10+t*.8*s)%S.W,Y=y+Math.sin(t*.9*s+p*2)*5;const on=Math.sin(t*2*s+p*4);if(on>0){P(X,Y,'#e6ff9a');if(on>.85){g.fillStyle='rgba(230,255,154,.3)';g.fillRect(Math.round(X)-1,Math.round(Y)-1,3,3)}}});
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
