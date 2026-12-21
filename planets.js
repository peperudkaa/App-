/* Orbitcode – Pixel-Planeten und Galaxien.
   Ein Planet entsteht aus einem Bauplan (spec) und der Farbwelt seiner Galaxie.
   Alle Planeten teilen dieselben Regeln: 48×48 Pixel, Licht von oben links, 5 Helligkeitsstufen mit Bayer-Dithering,
   1 Pixel dunkle Kontur. Unterschiedlich sind Form, Oberfläche (Stil der Galaxie + Variante), Ringe, Atmosphäre, Mond und Details.
   Bilder werden erst beim ersten Anzeigen erzeugt und dann zwischengespeichert. */
(function(){
const N=48,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),dith=(x,y)=>BAY[(y&3)*4+(x&3)];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const shade=(c,f)=>c.map(v=>Math.max(0,Math.min(255,f<1?v*f:v+(255-v)*(f-1))));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rng=s=>{s=(s>>>0)||1;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const LV=[.3,.52,.76,1,1.28];
const CACHE={};

/* Oberflächen je Galaxie-Stil: liefert für einen Punkt (u,v in −1..1 auf der Kugel) einen Helligkeitsfaktor und optional eine Akzentfarbe */
function surface(style,sp,r,P){
 const ph=r()*6.28,k=sp.k||1;
 if(style==='dunes'){const cr=Array.from({length:3+(sp.cr||0)},()=>[r()*2-1,r()*2-1,.12+r()*.18]);
  return(u,v)=>{let f=.84+.24*Math.sin(v*(7+3*k)+Math.sin(u*3+ph)*1.6);for(const[a,b,s]of cr){const q=Math.hypot(u-a,v-b);if(q<s)f*=.72;else if(q<s+.06)f*=1.12}
   if(sp.lava&&Math.abs(Math.sin(u*9+ph)+Math.sin(v*7-ph))<.18)return[f,P.a2,1];return[f]}}
 if(style==='grid'){const g=sp.g||5,o=Math.floor(r()*g);
  return(u,v,x,y)=>{const on=((x+o)%g===0)||((y+o*2)%g===0);if(on&&(sp.dots?((x+y)%2===0):true))return[1.05,P.a,.75];return[.95+.08*Math.sin(u*4+ph)]}}
 if(style==='neural'){const nd=Array.from({length:6+(sp.n||3)},()=>[r()*1.6-.8,r()*1.6-.8]);
  const near=(u,v)=>{let m=9;for(const[a,b]of nd)m=Math.min(m,Math.hypot(u-a,v-b));return m};
  const seg=(u,v)=>{for(let i=0;i<nd.length;i++){const[a,b]=nd[i],[c,d]=nd[(i+1)%nd.length];const t=Math.max(0,Math.min(1,((u-a)*(c-a)+(v-b)*(d-b))/((c-a)**2+(d-b)**2||1)));if(Math.hypot(u-(a+t*(c-a)),v-(b+t*(d-b)))<.035)return true}return false};
  return(u,v)=>{const q=near(u,v);if(q<.07)return[1.3,P.a2,1];if(seg(u,v))return[1.1,P.a,.6];return[.9+.15*Math.sin(u*2.5+v*3+ph)]}}
 if(style==='shield'){const s=sp.hx||.32;
  return(u,v)=>{const q=u/s,w=v/(s*.87),row=Math.floor(w),off=(row%2)*.5,cx=q-off-Math.floor(q-off)-.5,cy=w-row-.5,e=Math.max(Math.abs(cx)*1.1+Math.abs(cy)*.6,Math.abs(cy));
   if(e>.44)return[.55];if(e<.18&&sp.core)return[1.25,P.a,.55];return[1.05-e*.5]}}
 if(style==='crystal'){const pts=Array.from({length:9+(sp.n||0)},()=>[r()*2-1,r()*2-1,.75+r()*.5]);
  return(u,v)=>{let b=9,b2=9,f=1;for(const[a,c,l]of pts){const q=Math.hypot(u-a,v-c);if(q<b){b2=b;b=q;f=l}else if(q<b2)b2=q}
   if(b2-b<.04)return[1.3,P.a,.5];return[f]}}
 if(style==='industrial'){const bands=sp.bands||6;
  return(u,v,x,y)=>{const t=(v+1)*bands/2,fr=t-Math.floor(t);if(fr<.12)return[.6];if(sp.rivets&&fr>.45&&fr<.6&&(x%4===0))return[1.3,P.a,.5];return[(Math.floor(t)%2?.92:1.04)+.05*Math.sin(u*6+ph)]}}
 if(style==='circuit'){const G=Array.from({length:N},()=>new Uint8Array(N));
  for(let t=0;t<(sp.tr||7);t++){let x=8+Math.floor(r()*32),y=8+Math.floor(r()*32);for(let s=0;s<5;s++){const dir=Math.floor(r()*4),len=3+Math.floor(r()*7);for(let j=0;j<len;j++){if(dir===0)x++;else if(dir===1)x--;else if(dir===2)y++;else y--;x=Math.max(0,Math.min(N-1,x));y=Math.max(0,Math.min(N-1,y));G[y][x]=1}G[y][x]=2}}
  return(u,v,x,y)=>{if(G[y][x]===2)return[1.35,P.a2,1];if(G[y][x]===1)return[1.15,P.a,.8];return[.95+.06*((x>>2)+(y>>2)&1)]}}
 if(style==='strata'){const L=sp.layers||7;
  return(u,v,x,y)=>{const t=(v*(1+.12*Math.sin(u*2+ph))+1)*L/2,i=Math.floor(t),fr=t-i;if(fr<.14)return[.55];if(sp.nodes&&fr>.4&&fr<.6&&(x+i*3)%7===0)return[1.35,P.a2,1];return[1,i%2?P.b2:null,i%2?.55:0]}}
 return()=>[1];
}

/* Bauplan → Bild. spec: style (Galaxie), b/a/a2 Farbindex in der Palette, size s|m|l, flat (abgeplattet),
   ring none|thin|wide|double|tilt, atmo (0–2), moon, plus stilspezifische Werte (lava, g, dots, n, hx, core, bands, rivets, tr, layers, nodes, k, cr) */
function draw(id,spec,pal,gray){
 const key=id+'|'+(gray?1:0);if(CACHE[key])return CACHE[key];
 const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),d=im.data,r=rng(hash(id));
 const C=pal.c.map(hex),P={b:C[spec.b||0],b2:C[(spec.b2??((spec.b||0)+1))%C.length],a:C[spec.a??2],a2:C[spec.a2??3],glow:hex(pal.glow)};
 const ring=spec.ring||'none',R={s:13.5,m:16,l:18.5}[spec.size||'m']*(ring==='none'?1:.82),flat=spec.flat?.86:1,cx=23.5,cy=23.5,RX=Math.min(R*1.75,22.6),RY=RX*.28;
 const surf=surface(spec.style,spec,r,P);
 const put=(x,y,c,a=255)=>{const i=(y*N+x)*4;if(a<255&&d[i+3]){const t=a/255;c=mix([d[i],d[i+1],d[i+2]],c,t);a=255}d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=Math.max(d[i+3],a)};
 const tilt=ring==='tilt'?-.62:-.32,rw=ring==='wide'?[.58,1]:ring==='double'?[.6,1]:[.78,1];
 const ringAt=(x,y)=>{if(ring==='none')return null;const u=x-cx,v=y-cy,X=u*Math.cos(tilt)+v*Math.sin(tilt),Y=-u*Math.sin(tilt)+v*Math.cos(tilt),e=(X/RX)**2+(Y/RY)**2;
  if(e<rw[0]||e>rw[1])return null;if(ring==='double'&&e>.76&&e<.84)return null;return{front:Y>0,lit:e<(rw[0]+rw[1])/2}};
 /* Atmosphäre: weicher Rand in der Leuchtfarbe */
 if(spec.atmo)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(x-cx)/R,dy=(y-cy)/(R*flat),q=Math.sqrt(dx*dx+dy*dy);if(q>1&&q<1+.1*spec.atmo&&dith(x,y)<.6)put(x,y,P.glow,spec.atmo>1?150:95)}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const dx=(x-cx)/R,dy=(y-cy)/(R*flat),dd=dx*dx+dy*dy,rb=ringAt(x,y);
  if(rb&&!rb.front)put(x,y,shade(P.a,rb.lit?1.15:.6));
  if(dd<=1&&!(rb&&rb.front)){
   const nz=Math.sqrt(1-dd),light=Math.max(0,-.55*dx-.5*dy+.67*nz);
   const[f,acc,at]=surf(dx,dy,x,y);let col=P.b;if(acc&&at)col=mix(P.b,acc,at);
   const idx=Math.max(0,Math.min(4,Math.floor((.12+light*1.05)*f*3.4+dith(x,y))));
   put(x,y,dd>.86&&idx<2?shade(P.b,.2):shade(col,LV[idx]));
  }else if(rb&&rb.front)put(x,y,shade(P.a,rb.lit?1.3:.72));
 }
 /* Kontur */
 const alpha=(x,y)=>x<0||y<0||x>=N||y>=N?0:d[(y*N+x)*4+3];const edge=[];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(x-cx)/R,dy=(y-cy)/(R*flat);if(dx*dx+dy*dy<=1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const ex=(x+a-cx)/R,ey=(y+b-cy)/(R*flat);return ex*ex+ey*ey>1}))edge.push([x,y])}
 for(const[x,y]of edge){const rb=ringAt(x,y);if(!(rb&&rb.front))put(x,y,shade(P.b,.16))}
 /* Mond */
 if(spec.moon){const mr=3.2,mx=Math.min(N-mr-1,cx+R*.95+3),my=Math.max(mr+1,cy-R*.8);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=Math.hypot(x-mx,y-my);if(q<=mr&&!alpha(x,y)){const l=Math.max(0,-(x-mx)/mr*.6-(y-my)/mr*.5+.6);put(x,y,shade(mix(P.b,[200,205,220],.6),LV[Math.max(0,Math.min(4,Math.floor(l*3.6+dith(x,y))))]))}}}
 if(gray)for(let i=0;i<d.length;i+=4)if(d[i+3]){const l=(d[i]+d[i+1]+d[i+2])/3;d[i]=l*.42;d[i+1]=l*.48;d[i+2]=l*.72}
 g.putImageData(im,0,0);return CACHE[key]=cv.toDataURL();
}

/* Galaxie-Bild: Spirale aus Sternpixeln in der Farbwelt, Kern in der Leuchtfarbe */
function galaxy(id,pal,arms,twist,gray){
 const key='G'+id+(gray?1:0);if(CACHE[key])return CACHE[key];
 const M=64,cv=document.createElement('canvas');cv.width=cv.height=M;const g=cv.getContext('2d'),im=g.createImageData(M,M),d=im.data,r=rng(hash(id));
 const C=pal.c.map(hex),G=hex(pal.glow);
 const put=(x,y,c,a)=>{x|=0;y|=0;if(x<0||y<0||x>=M||y>=M)return;const i=(y*M+x)*4;if(d[i+3]>=a)return;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=a};
 for(let y=0;y<M;y++)for(let x=0;x<M;x++){const q=Math.hypot(x-31.5,y-31.5);if(q<6)put(x,y,shade(G,q<3?1.5:1.15),255);else if(q<9&&dith(x,y)<(9-q)/4)put(x,y,G,200)}
 for(let a=0;a<arms;a++)for(let i=0;i<260;i++){const t=i/260,ang=a*2*Math.PI/arms+t*twist+(r()-.5)*.5,rad=5+t*25+(r()-.5)*3;const c=C[Math.floor(r()*C.length)];
  put(31.5+Math.cos(ang)*rad,31.5+Math.sin(ang)*rad*.62,shade(c,1.1-t*.5),Math.round(255*(1-t*.55)))}
 for(let i=0;i<40;i++)put(r()*M,r()*M,C[Math.floor(r()*C.length)],120);
 if(gray)for(let i=0;i<d.length;i+=4)if(d[i+3]){const l=(d[i]+d[i+1]+d[i+2])/3;d[i]=l*.42;d[i+1]=l*.48;d[i+2]=l*.72}
 g.putImageData(im,0,0);return CACHE[key]=cv.toDataURL();
}
window.PlanetArt={draw,galaxy,hash};
})();
