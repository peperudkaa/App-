/* Orbitcode – Pixel-Art-Hintergrund des Lernen-Tabs: tiefes Weltall mit einer großen,
   langsam drehenden Spiralgalaxie aus Sternenstaub, Funkelsternen, Planetenrand und Mond.
   Selbst gezeichnet (prozedural). LearnScene.bg(true/false) schaltet die Szene. */
(function(){
'use strict';
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const nh=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=nh(xi,yi),b=nh(xi+1,yi),c=nh(xi,yi+1),d=nh(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>{let s=0,a=.5,f=1;for(let i=0;i<4;i++){s+=a*vn(x*f,y*f);f*=2;a*=.5}return s};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
// Galaxie-Farben von innen nach außen
const GC=['#fffaf0','#fff0c8','#ffd9a8','#f6b8dc','#e29ad8','#c3a2f2','#9a82e6','#7a8af0','#62d2e6','#4aa6d8','#5a62c8'];
const DUST=['#141a48','#1f2a6a','#33429a','#5566c8','#8a9ae8'];
const SPK=['#ffffff','#cfe6ff','#ffb8e6','#c9b2ff','#8ff0ff'];

function build(BW,BH){
 const cv=document.createElement('canvas');cv.width=BW;cv.height=BH;const g=cv.getContext('2d');
 const im=g.createImageData(BW,BH),d=im.data,r=rng(77);
 const wide=BW>BH*1.1,m=Math.min(BW,BH);
 const put=(x,y,c)=>{x|=0;y|=0;if(x<0||y<0||x>=BW||y>=BH)return;const k=(y*BW+x)*4,C=typeof c==='string'?hex(c):c;d[k]=C[0];d[k+1]=C[1];d[k+2]=C[2];d[k+3]=255};
 // Schwarzer Grund mit Staubströmen (gepunktet wie Sternenstaub)
 for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const k=(y*BW+x)*4;d[k]=2;d[k+1]=3;d[k+2]=10;d[k+3]=255;
  const th=(BAYER[(x&3)+((y&3)<<2)]+.5)/16;
  const s=fbm(x/48+3,y/30)*1.15+.35*Math.sin((x*.6-y)*.018)-.62;
  if(s>0){const dens=Math.min(1,s*2.2);if(nh(x,y)<dens*.55){const i=Math.min(DUST.length-1,Math.floor(s*6+th*1.2));put(x,y,DUST[i])}}}
 // Hintergrundsterne
 for(let i=0;i<BW*BH/90;i++){const x=r()*BW,y=r()*BH,c=r()<.7?'#4a5aa8':r()<.6?'#a8b8ff':'#ffffff';put(x,y,c)}
 // Planetenrand unten links (warm leuchtender Bogen)
 const pr=wide?BH*1.05:BW*1.1,pcx=wide?-pr*.42:-pr*.35,pcy=BH+pr*(wide?.62:.78);
 const PL=['#0b0a14','#2a1e2a','#6a4a4a','#b0886a','#e8c890','#fff0c0'];
 for(let y=Math.max(0,Math.floor(pcy-pr-4));y<BH;y++)for(let x=0;x<BW;x++){const dd=Math.hypot(x-pcx,y-pcy);if(dd>pr+2)continue;
  const th=(BAYER[(x&3)+((y&3)<<2)]+.5)/16;
  if(dd>pr){if(th<(pr+2-dd)*.25)put(x,y,'#8a6a8a');continue}
  const edge=(pr-dd);const lit=Math.max(0,1-edge/(pr*.12))*(.55+.45*((x-pcx)/pr+(pcy-y)/pr));
  const v=lit*5+th*.9;put(x,y,PL[Math.max(0,Math.min(5,Math.floor(v)))])}
 // Mond (Sichel) über dem Planetenrand
 {const mr=Math.max(9,Math.round(m*(wide?.07:.09))),mx=wide?BW*.2:BW*.24,my=wide?BH*.6:BH*.68;
  for(let y=-mr;y<=mr;y++)for(let x=-mr;x<=mr;x++){const q=x*x+y*y;if(q>mr*mr)continue;const th=(BAYER[((x+64)&3)+(((y+64)&3)<<2)]+.5)/16;
   const sh=Math.hypot(x+mr*.42,y+mr*.12)/mr;const l=Math.min(1,Math.max(0,(sh-.78)*3.2));const nz=Math.sqrt(1-q/(mr*mr));
   const c=l<=0?(nz<.25&&x>0&&th<.5?'#4a3a78':'#06060f'):(l*3+th>3.1?'#fffaf0':l*3+th>2?'#ffe6b8':l*3+th>1?'#c8a8f0':'#6a58b8');put(mx+x,my+y,c)}
  for(let a=0;a<6.283;a+=.02){const x=mx+Math.cos(a)*(mr+1),y=my+Math.sin(a)*(mr+1);if(Math.cos(a+.3)>.2)put(x,y,'#3a2e6a')}}
 g.putImageData(im,0,0);

 /* Galaxie als Teilchen (wird jedes Bild leicht gedreht) */
 const GR=wide?Math.min(BW*.32,BH*.62):BW*.42,gx=wide?BW*.66:BW*.52,gy=wide?BH*.4:BH*.3,tilt=-.42,flat=.42;
 const parts=[];const N=Math.min(16000,Math.round(GR*GR*1.1));
 for(let i=0;i<N;i++){const arm=i&1;let rr=Math.pow(r(),.62);const core=r()<.16;if(core)rr*=.28;
  const disk=!core&&r()<.22;const ang=arm*Math.PI+Math.log(rr+.05)*2.6+(r()-.5)*(core||disk?6.28:.8+rr*.7);
  const jr=rr*(1+(r()-.5)*.12);
  const ci=Math.min(GC.length-1,Math.max(0,Math.floor(jr*GC.length*1.05+(r()-.5)*2.2)));
  if(disk&&r()<.5)continue;parts.push([jr*GR,ang,disk?GC[Math.min(GC.length-1,ci+2)]:GC[ci],r()<.03&&rr>.4])}
 // dunkle Staubbahn (leicht versetzte Lücken)
 const glow=document.createElement('canvas');glow.width=BW;glow.height=BH;{const gg=glow.getContext('2d');const gr=gg.createRadialGradient(gx,gy,0,gx,gy,GR*.55);gr.addColorStop(0,'rgba(255,230,200,.55)');gr.addColorStop(.4,'rgba(200,130,210,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');gg.fillStyle=gr;gg.fillRect(0,0,BW,BH)}
 // Funkelsterne
 const sparks=[];for(let i=0;i<Math.round(BW*BH/2600)+6;i++)sparks.push({x:r()*BW|0,y:r()*BH|0,c:SPK[r()*SPK.length|0],len:2+(r()*4|0),ph:r()*6.28,sp:.5+r()*1.2});
 // ein heller Begleitstern bei der Galaxie
 sparks.push({x:Math.round(gx-GR*.55),y:Math.round(gy-GR*.42),c:'#cfe6ff',len:6,ph:0,sp:.4,big:1});
 return {cv,glow,parts,sparks,gx,gy,tilt,flat,BW,BH};
}

function frame(g,S,t){
 g.drawImage(S.cv,0,0);
 g.save();g.globalCompositeOperation='lighter';g.drawImage(S.glow,0,0);g.restore();
 const rot=t*.018,ct=Math.cos(S.tilt),st=Math.sin(S.tilt);
 for(const [rr,a,c,tw] of S.parts){const A=a+rot,X=Math.cos(A)*rr,Y=Math.sin(A)*rr*S.flat;const x=Math.round(S.gx+X*ct-Y*st),y=Math.round(S.gy+X*st+Y*ct);
  g.fillStyle=c;g.fillRect(x,y,1,1);if(tw&&Math.sin(t*2+rr)>.6){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}
 for(const s of S.sparks){const a=(Math.sin(t*s.sp*1.5+s.ph)+1)/2,L=Math.round(a*s.len);
  g.fillStyle=s.c;g.fillRect(s.x,s.y,1,1);
  for(let k=1;k<=L;k++){g.globalAlpha=(1-k/(L+1))*.95;g.fillRect(s.x+k,s.y,1,1);g.fillRect(s.x-k,s.y,1,1);g.fillRect(s.x,s.y+k,1,1);g.fillRect(s.x,s.y-k,1,1)}
  g.globalAlpha=1;if(s.big){g.globalAlpha=.35+.25*a;g.fillRect(s.x-1,s.y-1,3,3);g.globalAlpha=.15;g.fillRect(s.x-2,s.y-2,5,5);g.globalAlpha=1}}
}

let BG=null,bgT=0,raf=0,last=0;
function loop(ts){
 if(!BG||BG.style.display==='none'){raf=0;return}
 raf=requestAnimationFrame(loop);if(ts-last<110)return;last=ts;
 if(document.hidden||(window.LearnScene.calm&&window.LearnScene.calm()))return;
 frame(BG.getContext('2d'),BG._S,ts/1000);
}
function bg(on){
 document.body.classList.toggle('inlearn',!!on);
 if(!on){if(BG)BG.style.display='none';return}
 if(!BG){BG=document.createElement('canvas');BG.id='learnBg';BG.setAttribute('aria-hidden','true');const sky=document.getElementById('sky');(sky&&sky.parentNode?sky.parentNode.insertBefore(BG,sky.nextSibling):document.body.prepend(BG));
  addEventListener('resize',()=>{clearTimeout(bgT);bgT=setTimeout(()=>{if(BG.style.display!=='none'){BG._k='';bg(true)}},200)})}
 BG.style.display='block';
 const P=innerWidth>1400?4:3,BW=Math.ceil(innerWidth/P),BH=Math.ceil(innerHeight/P),k=BW+'x'+BH;
 if(BG._k!==k){BG._k=k;BG._S=build(BW,BH);BG.width=BW;BG.height=BH}
 BG.style.width=BW*P+'px';BG.style.height=BH*P+'px';
 const g=BG.getContext('2d');g.imageSmoothingEnabled=false;frame(g,BG._S,performance.now()/1000);
 if(!raf)raf=requestAnimationFrame(loop);
}
const st=document.createElement('style');st.textContent=`#learnBg{position:fixed;left:0;top:0;z-index:0;image-rendering:pixelated;pointer-events:none;display:none}
body.inlearn #sky{visibility:hidden}`;
document.head.appendChild(st);
window.LearnScene={bg,calm:null,_build:build,_frame:frame};
})();
