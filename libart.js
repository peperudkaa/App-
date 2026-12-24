/* Orbitcode – Pixel-Art für die Code Library: Kategorie-Icons und Archiv-Banner.
   Alles als SVG mit crispEdges, damit es auf jeder Bildschirmgröße scharf bleibt. */
(function(){
'use strict';
// X = Kategoriefarbe, H = Kategoriefarbe halbtransparent, W hell, Y gold, D dunkel, L Linie, R/G Punkte
const PAL={W:'#eaf3ff',Y:'#ffd166',D:'#0b0f2c',L:'#8fc2ff',R:'#ff5c8a',G:'#5ef2c1',O:'#ff9a4d'};
const ICON={
 prog:['XXXXXXXXXXXX','XRXYXGXXXXXX','XXXXXXXXXXXX','XDDDDDDDDDDX','XDWDDDDDDDDX','XDDWDDDDDDDX','XDDDWDDDDDDX','XDDWDDDDDDDX','XDWDDDWWWWDX','XDDDDDDDDDDX','XXXXXXXXXXXX'],
 cs:['....XXXX....','....XWWX....','....XXXX....','.....LL.....','..LLLLLLLL..','..L......L..','..L......L..','XXXX....HHHH','XYYX....HWWH','XXXX....HHHH'],
 hw:['..L.L.L.L.L.','.XXXXXXXXXX.','LXDDDDDDDDXL','.XDYYYYYYDX.','LXDYWYYYYDXL','.XDYYYYYYDX.','LXDYYYYYYDXL','.XDYYYYYYDX.','LXDDDDDDDDXL','.XXXXXXXXXX.','..L.L.L.L.L.'],
 sw:['XXXXXXXXXXXX','XWXWXXXXXXXX','XXXXXXXXXXXX','XDDDDDDDDDDX','XDDDDDYDDDDX','XDDDDYYYDDDX','XDDDYYDYYDDX','XDDDDYYYDDDX','XDDDDDYDDDDX','XDDDDDDDDDDX','XXXXXXXXXXXX'],
 db:['..XXXXXXXX..','.XWWWWWWWWX.','.XXXXXXXXXX.','.XHHHHHHHGX.','.XXXXXXXXXX.','.XHHHHHHHGX.','.XXXXXXXXXX.','.XHHHHHHHRX.','.XXXXXXXXXX.','..XXXXXXXX..'],
 net:['....XXXX....','....XWWX....','....XXXX....','.....LL.....','....L..L....','...L....L...','..L......L..','XXXX.LL.XXXX','XWWXLLLLXWWX','XXXX....XXXX'],
 sec:['.XXXXXXXXXX.','XXHHHHHHHHXX','XHHHHWWHHHHX','XHHHWWWWHHHX','XHHHWWWWHHHX','XHHHHWWHHHHX','.XHHHWWHHHX.','.XHHHWWHHHX.','..XHHHHHHX..','...XHHHHX...','....XXXX....'],
 ai:['.....YY.....','.....XX.....','..XXXXXXXX..','.XHHHHHHHHX.','LXHWWHHWWHXL','LXHWDHHWDHXL','.XHHHHHHHHX.','.XHHYYYYHHX.','.XHHHHHHHHX.','..XXXXXXXX..','...LL..LL...'],
 math:['XXXXXXXXXX','XXX.....XX','.XXX......','..XXX.....','...XXX....','..XXX.....','.XXX......','XXX.....XX','XXXXXXXXXX']
};
function grid(rows,col){
 const w=Math.max(...rows.map(r=>r.length)),h=rows.length;let s='';
 rows.forEach((row,y)=>{for(let x=0;x<row.length;){const ch=row[x];if(ch==='.'){x++;continue}let e=x;while(e<row.length&&row[e]===ch)e++;
  const f=ch==='X'||ch==='H'?col:PAL[ch];s+=`<rect x="${x}" y="${y}" width="${e-x}" height="1" fill="${f}"${ch==='H'?' fill-opacity=".45"':''}/>`;x=e}});
 return {s,w,h};
}
function icon(id,col){const r=ICON[id];if(!r)return '';const g=grid(r,col||'currentColor');
 return `<svg class="lpx" viewBox="-1 -1 ${g.w+2} ${g.h+2}" shape-rendering="crispEdges" aria-hidden="true">${g.s}</svg>`}

// Banner: Archivhalle mit Regalen, schwebenden Büchern, Holo-Schirm und Kristallen
const BOOKS=['#ff5c8a','#ffd166','#5ef2c1','#5ddcff','#c3a6ff','#ff9a4d','#8fc2ff'];
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const BAN={};
function banner(px){
 const H=40,W=Math.max(110,Math.min(420,Math.round((px||360)/3)));
 if(BAN[W])return BAN[W];
 const r=rng(7);let s='';const R=(x,y,w,h,f,o)=>{s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${o?` fill-opacity="${o}"`:''}/>`};
 for(let i=0;i<W/3;i++)R(r()*W|0,r()*H*.7|0,1,1,'#eaf3ff',(.3+r()*.6).toFixed(2));
 const shelf=(x0,w)=>{R(x0-1,2,1,36,'#3a2614');R(x0+w,2,1,36,'#3a2614');R(x0,2,w,36,'#160c2e',.7);
  for(let row=0;row<3;row++){const y=3+row*11;R(x0,y+9,w,1,'#6b4a2a');R(x0,y+10,w,1,'#3a2614');
  let x=x0+1;while(x<x0+w-1){const bw=1+(r()*2|0),bh=4+(r()*5|0);if(r()<.1){x+=2;continue}R(x,y+9-bh,Math.min(bw,x0+w-1-x),bh,BOOKS[r()*BOOKS.length|0]);if(bh>5)R(x,y+10-bh,1,1,'#fff6cf',.5);x+=bw+(r()<.3?1:0)}}};
 const sw=Math.round(Math.min(W*.3,70)),gap=4;
 // Regale links (hinter dem Titel) und rechts, bei breiten Bannern mehrere
 for(let x=2;x+sw<=W*.42;x+=sw+gap)shelf(x,sw);
 for(let x=W-2-sw;x>=W*.58;x-=sw+gap)shelf(x,sw);
 // Holo-Schirm in der Mitte
 const hw=Math.min(36,Math.round(W*.2)),hx=Math.round(W/2-hw/2),hy=5;R(hx,hy,hw,18,'#5ddcff',.18);R(hx,hy,hw,1,'#5ddcff',.8);R(hx,hy+17,hw,1,'#5ddcff',.8);R(hx,hy,1,18,'#5ddcff',.8);R(hx+hw-1,hy,1,18,'#5ddcff',.8);
 s+=`<g class="lbScan">`;for(let l=0;l<4;l++)R(hx+3,hy+3+l*3,Math.max(3,Math.round(hw*.25)+((l*7)%Math.round(hw*.4))),1,'#eaf3ff',.75);s+=`</g>`;
 R(hx+hw-10,hy+3,6,6,'#ffd166',.8);R(hx+hw-9,hy+4,4,4,'#0b0f2c',.6);R(hx+hw-8,hy+5,2,2,'#ffd166');
 R(W/2-4|0,24,8,2,'#8fc2ff');R(W/2-2|0,26,4,3,'#25306a');
 R(0,36,W,4,'#1a0f33');R(Math.round(W*.25),36,Math.round(W*.5),1,'#5ddcff',.35);
 const crys=(x,y,c)=>{R(x+1,y,1,1,c);R(x,y+1,3,2,c);R(x+1,y+3,1,1,c);R(x+1,y+1,1,1,'#ffffff',.7)};
 s+=`<g class="lbC1">`;crys(hx-9,14,'#c3a6ff');s+=`</g><g class="lbC2">`;crys(hx+hw+6,10,'#5ef2c1');s+=`</g>`;
 const fb=(x,y,c,k)=>{s+=`<g class="lbF lbF${k}">`;R(x,y,5,4,c);R(x+2,y,1,4,'#0b0f2c',.6);R(x,y,5,1,'#fff6cf',.5);s+=`</g>`};
 fb(hx-6,28,'#ff5c8a',1);fb(hx+hw+1,25,'#ffd166',2);fb(hx+6,30,'#5ef2c1',3);fb(hx+hw-12,31,'#c3a6ff',1);
 return BAN[W]=`<svg class="lban" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
}
const css=`.lpx{width:100%;height:100%;display:block;image-rendering:pixelated}
.lci{display:inline-flex;width:30px;height:30px;filter:drop-shadow(0 0 6px var(--c))}
.lci.big{width:56px;height:56px}
.lbanw{position:relative;margin:-4px 0 14px;border:2px solid #2a3a7a;box-shadow:4px 4px 0 #000;overflow:hidden;background:linear-gradient(#120b33,#24124a 70%,#3a1d52);height:120px}
.lhall{margin:-4px 0 14px;border:2px solid #2a3a7a;box-shadow:4px 4px 0 #000;background:#0b0f2c;overflow:hidden}
.lscw{position:relative;overflow:hidden;background:#1b1838;height:200px}
.lscene{display:block;width:100%;image-rendering:pixelated;image-rendering:crisp-edges}
.lbal{position:absolute;left:calc(50% - 46px);bottom:3px;width:36px!important;height:36px!important;z-index:1}
@media(min-width:720px){.lbal{left:calc(50% - 70px);bottom:4px;width:48px!important;height:48px!important}}
.lhall .lhead{margin:0;padding:12px 16px;border-top:2px solid #2a3a7a;background:linear-gradient(90deg,#141a45,#0b0f2c)}
.lban{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
.lbanw .lhead{position:relative;z-index:1;margin:0;padding:14px 16px;align-items:flex-start;background:linear-gradient(90deg,rgba(11,15,44,.85),rgba(11,15,44,.35) 60%,transparent)}
.lbanw .lhead .muted{color:#cfe0ff}
.lbF{animation:lbF 3.2s ease-in-out infinite}.lbF2{animation-delay:-1.1s}.lbF3{animation-delay:-2.2s}
@keyframes lbF{50%{transform:translateY(-3px)}}
.lbC1,.lbC2{animation:lbC 2.4s ease-in-out infinite}.lbC2{animation-delay:-1.2s}
@keyframes lbC{50%{opacity:.45}}
.lbScan{animation:lbS 4s steps(4) infinite}
@keyframes lbS{50%{opacity:.5}}
body.calm .lbF,body.calm .lbC1,body.calm .lbC2,body.calm .lbScan{animation:none}
@media(prefers-reduced-motion:reduce){.lbF,.lbC1,.lbC2,.lbScan{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.LibArt={icon,banner};
})();
