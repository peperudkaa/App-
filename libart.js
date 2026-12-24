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
/*BOOK*/#libBg{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:0;image-rendering:pixelated;pointer-events:none;filter:brightness(.72) saturate(.95);display:none}
body.inlib #sky{visibility:hidden}
body.inlib .crumb,body.inlib .lnop .sh,body.inlib .lnop .muted{text-shadow:0 2px 0 #000,0 0 6px #000}
.lhall{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;height:var(--libhero,240px);display:flex;align-items:flex-end;margin:-4px 0 14px}
.lhall .lhead{flex:1;border-top:0;background:linear-gradient(0deg,rgba(11,15,44,.85),rgba(11,15,44,0))!important;padding:40px 16px 12px}
.lhall .lhead h1{text-shadow:0 3px 0 #000,0 0 18px rgba(0,0,0,.8)}.lhall .lhead .muted{color:#e6dcff;text-shadow:0 2px 0 #000}

/* Papier-Look für Startseite und Lernkarten */
#libRoot .lsec:not(.lnop){background:#f3dcaa;color:#3b2a1a;padding:14px 16px 16px;border:2px solid #5e3720;box-shadow:4px 4px 0 #000,inset 0 -4px 0 #dcbc84;margin-bottom:16px}
#libRoot .lsec:not(.lnop) .sh{font-family:"VT323",monospace;font-size:26px;color:#7a3b2a;text-shadow:none;padding-bottom:4px;border-bottom:2px dashed #c9a56e;margin-bottom:6px}
#libRoot .lsec:not(.lnop) .muted{color:#7a5a40}
#libRoot .card.px,#libRoot .ltile,#libRoot .lrow{--panel:#f3dcaa;--line:#5e3720;--hl:#c98f2e;color:#3b2a1a;box-shadow:4px 4px 0 #000,inset 0 -4px 0 #dcbc84}
#libRoot .card.px .muted,#libRoot .ltile span,#libRoot .lrow em,#libRoot .lrow small{color:#7a5a40}
#libRoot .card.px h1,#libRoot .card.px h2,#libRoot .card.px h3{color:#7a3b2a;text-shadow:none}
#libRoot .ltile b{color:#7a3b2a!important;font-family:"VT323",monospace;font-size:34px}
#libRoot .lrow b{color:#3b2a1a}
#libRoot .card.px .ghost,#libRoot .lsec .ghost{--panel:#ead0a0;--line:#7a3b2a;--hl:#7a3b2a;color:#4a2e1c;box-shadow:2px 2px 0 rgba(74,46,28,.4)}
#libRoot .lchip{--panel:#fff8e8;--line:#c9a56e;--hl:#c9a56e;color:#3b2a1a;border-left:6px solid var(--c);box-shadow:2px 2px 0 rgba(74,46,28,.35)}
#libRoot .lshelf .lchip{border-left:0}
#libRoot .lchip small{color:#8a6a4a}
#libRoot .lchip:hover{--panel:#ffefc9;transform:translateY(-2px)}
#libRoot .lsearch input,#libRoot .lsearch select{background:#f3dcaa;color:#3b2a1a;border:2px solid #5e3720;box-shadow:3px 3px 0 #000}
#libRoot .lsearch input::placeholder{color:#8a6a4a}
#libRoot .card.px *,#libRoot .lsec:not(.lnop) *,#libRoot .ltile *,#libRoot .lrow *{text-shadow:none}
#libRoot .card.px .llv,#libRoot .lpg .llv,#libRoot .lrow .llv{background:#fff8e8}
#libRoot .card.px .llv.l1,#libRoot .lpg .llv.l1,#libRoot .lrow .llv.l1{color:#2f7f55}#libRoot .card.px .llv.l2,#libRoot .lpg .llv.l2,#libRoot .lrow .llv.l2{color:#9a6418}#libRoot .card.px .llv.l3,#libRoot .lpg .llv.l3,#libRoot .lrow .llv.l3{color:#b03c3c}
/* Karteikarte im Training */
#libRoot .lses{--panel:#fbf3df;padding:18px 22px 22px;color:#3b2a1a;transform:rotate(-.25deg);
 background:linear-gradient(#e06c6c,#e06c6c) 0 52px/100% 2px no-repeat,repeating-linear-gradient(transparent 0 29px,#c6d8ee 29px 30px) 0 54px/100% calc(100% - 54px) no-repeat,#fbf3df;
 box-shadow:0 0 0 2px #5e3720,6px 6px 0 2px #000}
#libRoot .lses .kind{color:#7a3b2a;margin:0 0 14px}
#libRoot .lses .lq,#libRoot .lses .lterm{color:#3b2a1a}
#libRoot .lses .lterm{font-family:"VT323",monospace;font-size:44px;color:#7a3b2a}
#libRoot .lses .note{color:#7a5a40}
#libRoot .lface{--panel:#fffaf0;--line:#c9a56e;--hl:#e06c6c;color:#3b2a1a;box-shadow:3px 3px 0 rgba(74,46,28,.35)}
#libRoot .lface .ldefb{font-size:19px;line-height:1.5}
#libRoot .lopt{--panel:#fff8e8;--line:#c9a56e;--hl:#c9a56e;color:#3b2a1a;box-shadow:2px 2px 0 rgba(74,46,28,.35);transition:transform .1s}
#libRoot .lopt:not(:disabled):hover{--panel:#ffefc9;transform:translateX(3px)}
#libRoot .lopt.ok{--panel:#d9f5e3;--line:#2f8f5f;--hl:#2f8f5f;opacity:1}
#libRoot .lopt.bad{--panel:#fbd9d9;--line:#b84a4a;--hl:#b84a4a;opacity:1}
#libRoot .lbq{--panel:#fff1a8;--line:#d9b84a;--hl:#d9b84a;color:#3b2a1a;transform:rotate(-.6deg);box-shadow:3px 3px 0 rgba(74,46,28,.35)}
#libRoot .lfb{background:#fffaf0;border-left-color:#2f8f5f;box-shadow:2px 2px 0 rgba(74,46,28,.3)}
#libRoot .lfb.bad{border-left-color:#b84a4a}
#libRoot .lfb>b{color:#2f8f5f;font-family:"VT323",monospace;font-size:28px;display:inline-block;transform:rotate(-3deg);border:2px solid currentColor;padding:0 8px}
#libRoot .lfb.bad>b{color:#b84a4a}
#libRoot .lkw{border-color:#8a6a4a;color:#5a4030}#libRoot .lkw.ok{border-color:#2f8f5f;color:#2f8f5f}
#libRoot #lra,#libRoot #lti{background:#fffaf0;color:#3b2a1a;border:2px solid #c9a56e;box-shadow:inset 2px 2px 0 rgba(74,46,28,.15)}
#libRoot .lprog{background:#2a160c;box-shadow:0 0 0 2px #5e3720}#libRoot .lprog i{background:#ffd166}

/* Bücherregal */
.lshelf{display:flex;flex-wrap:wrap;align-items:flex-end;gap:18px 10px;padding:8px 12px 0;margin-top:8px;border:2px solid #1a0f0a;box-shadow:4px 4px 0 #000;
 background:repeating-linear-gradient(#24130b 0 158px,#875531 158px 160px,#5e3720 160px 170px,#2e180d 170px 176px)}
.lbook{width:106px;height:calc(132px + var(--h)*3px);padding:0;border:0;background:none;cursor:pointer;margin-bottom:18px;transition:transform .15s;font:inherit}
.lbook:hover,.lbook:focus-visible{transform:translateY(-6px)}
body.calm .lbook{transition:none}
.lbcov{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;height:100%;padding:12px 8px 10px 12px;text-align:center;color:#fff1c4;
 background:linear-gradient(90deg,rgba(0,0,0,.35) 0 6px,rgba(255,255,255,.12) 6px 7px,transparent 7px),color-mix(in srgb,var(--c) 52%,#1a0f0a);
 box-shadow:0 0 0 2px #1a0f0a,inset 0 0 0 2px rgba(255,209,102,.25),3px 3px 0 2px #000}
.lbcov::before,.lbcov::after{content:'';position:absolute;left:12px;right:6px;height:3px;background:#c98f2e;box-shadow:0 1px 0 #6b4a1a}
.lbcov::before{top:6px}.lbcov::after{bottom:22px}
.lbic{display:block;width:34px;height:34px;filter:drop-shadow(0 0 4px var(--c))}.lbic.big{width:44px;height:44px;flex:none}
.lbcov b{font:19px/1 "VT323",monospace;letter-spacing:0;max-width:100%;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:normal;text-shadow:1px 1px 0 #000}
.lbcov small{font-size:11px;opacity:.85}
.lbpc{position:absolute;left:12px;right:8px;bottom:8px;height:5px;background:#1a0f0a}.lbpc i{display:block;height:100%;background:#ffd166}
@media(max-width:560px){.lshelf{gap:18px 8px;padding:8px 8px 0}.lbook{width:calc((100% - 16px)/3)}.lbcov{padding:12px 6px 10px 10px}.lbcov b{font-size:17px}}
/* Aufgeschlagenes Buch */
.lbkw{display:flex;align-items:flex-start;gap:0;margin-top:6px}
.lbk{flex:1;min-width:0;display:flex;padding:14px;background:color-mix(in srgb,var(--c) 30%,#2a160c);box-shadow:0 0 0 3px #1a0f0a,inset 0 0 0 3px rgba(255,209,102,.18),6px 6px 0 3px #000}
.lpg{flex:1;min-width:0;background:#f3dcaa;color:#4a2e1c;padding:18px 20px 22px;max-height:max(420px,calc(100vh - 270px));overflow:auto;scrollbar-color:#b98a55 #f3dcaa;
 box-shadow:inset 0 -5px 0 #dcbc84,inset 0 0 0 2px #e6c995}
.lpl{box-shadow:inset 0 -5px 0 #dcbc84,inset -14px 0 14px -10px rgba(74,46,28,.35)}
.lpr{box-shadow:inset 0 -5px 0 #dcbc84,inset 14px 0 14px -10px rgba(74,46,28,.35)}
.lbind{flex:none;width:22px;background:#e2c48f repeating-linear-gradient(transparent 0 10px,#2a1a12 10px 15px,#a7825a 15px 16px,transparent 16px 26px)}
.lpg h2,.lpg h3,.lpg h4{font-family:"VT323",monospace;color:#7a3b2a;text-shadow:none;margin:0}
.lpgh{display:flex;gap:12px;align-items:center;padding-bottom:10px;border-bottom:2px dashed #c9a56e;margin-bottom:12px}
.lpgh h2{font-size:30px;line-height:1}.lpgh p{margin:2px 0 0;font-size:13px;color:#7a5a40}
.lbtoc{font-size:22px;margin:14px 0 6px!important}
.lbchs{list-style:none;margin:0;padding:0}.lbch{margin:0 0 12px}.lbch ul{list-style:none;margin:4px 0 0;padding:0}
.lbch h3{font-size:20px;display:flex;gap:8px;align-items:baseline}.lbch h3 span{font-size:15px;color:#fff4d6;background:#7a3b2a;padding:0 6px}
.lbt{display:flex;align-items:center;gap:6px;width:100%;text-align:left;background:none;border:0;border-left:3px solid transparent;color:#4a2e1c;padding:5px 6px;font:inherit;font-size:15px;cursor:pointer}
.lbt small{color:#8a6a4a;font-size:12px;margin-left:auto}
.lbt:hover,.lbt:focus-visible{background:rgba(122,59,42,.12)}.lbt.on{background:rgba(122,59,42,.2);border-left-color:#7a3b2a;font-weight:700}
.lpg .muted{color:#7a5a40}
.lpg .ghost{color:#4a2e1c;background:#ead0a0;border-color:#7a3b2a}
.lbbtn{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.lpk{display:flex;gap:8px;align-items:center;margin:0;font-size:13px;color:#8a6a4a;text-transform:uppercase;letter-spacing:.04em}
.lpt{font-size:38px!important;line-height:1;margin:6px 0 2px!important}.lpde{margin:0 0 6px;font-size:14px}
.lpmeta{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:13px;margin-bottom:6px}
.lbfav{background:#ead0a0;color:#4a2e1c;border:2px solid #7a3b2a;padding:3px 8px;font:inherit;font-size:13px;cursor:pointer}.lbfav[aria-pressed=true]{background:#ffd166}
.lpalt{font-size:12px;color:#8a6a4a;margin:0 0 10px}
.lnote{position:relative;background:#fff4d6;padding:16px 14px 12px;margin:14px 4px 16px;box-shadow:3px 3px 0 rgba(74,46,28,.35);transform:rotate(-.6deg)}
.lnote::before{content:'';position:absolute;top:-7px;left:50%;width:46px;height:14px;margin-left:-23px;background:rgba(255,255,255,.6);box-shadow:0 0 0 1px rgba(201,165,110,.5)}
.lnote h4{font-size:20px}.lnote p{margin:4px 0 0;line-height:1.5}
.lpf{margin:0 0 12px}.lpf h4{font-size:20px}.lpf p{margin:2px 0 0;line-height:1.55}
.lpvs{border-left:4px solid #c0563c;padding-left:10px}
.lprel{display:flex;flex-wrap:wrap;gap:2px}.lprel .lbt{width:auto}
.lpg pre.code{margin-top:8px}
.lpnav{display:flex;justify-content:space-between;gap:8px;margin-top:14px;padding-top:10px;border-top:2px dashed #c9a56e}.lpnav .lbt{width:auto;font-weight:700;color:#7a3b2a}
.lbback{display:none}
.lpintro .lbbtn{justify-content:center}
.lbk{position:relative}
.lturn{position:absolute!important;z-index:4;margin:0;pointer-events:none;overflow:hidden!important;backface-visibility:hidden;transform-origin:left center;animation:lturn .6s cubic-bezier(.45,.05,.55,.95) forwards}
.lturn.back{transform-origin:right center;animation-name:lturnB}
.lturn::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(74,46,28,0),rgba(74,46,28,.45));animation:lshade .6s forwards}
@keyframes lturn{0%{transform:perspective(1600px) rotateY(0)}100%{transform:perspective(1600px) rotateY(-178deg)}}
@keyframes lturnB{0%{transform:perspective(1600px) rotateY(0)}100%{transform:perspective(1600px) rotateY(178deg)}}
@keyframes lshade{0%{opacity:0}60%{opacity:1}100%{opacity:1}}
.lcov{position:absolute;z-index:5;top:0;bottom:0;right:0;width:50%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:min(120px,18vh);gap:10px;color:#fff1c4;pointer-events:none;
 background:linear-gradient(90deg,rgba(0,0,0,.4) 0 8px,transparent 8px),color-mix(in srgb,var(--c) 52%,#1a0f0a);box-shadow:inset 0 0 0 4px rgba(255,209,102,.3),inset 0 0 0 10px color-mix(in srgb,var(--c) 52%,#1a0f0a),inset 0 0 0 12px rgba(255,209,102,.3);
 transform-origin:left center;backface-visibility:hidden;animation:lcov .8s .15s cubic-bezier(.5,0,.4,1) forwards}
.lcov .lbic{width:72px;height:72px;flex:none}.lcov b{font:34px/1 "VT323",monospace;text-shadow:2px 2px 0 #000;text-align:center;padding:0 12px}
@keyframes lcov{to{transform:perspective(1800px) rotateY(-180deg)}}
.lopen{animation:lopen .45s ease-out}
@keyframes lopen{from{transform:scale(.9) translateY(14px);opacity:.2}}
.lopen .lpl{animation:lfade .5s .45s both}
@keyframes lfade{from{opacity:0}}
.lbook.lpull{animation:lpull .28s ease-in forwards;z-index:2}
@keyframes lpull{to{transform:translateY(-16px) scale(1.08)}}
.lshelf.lin .lbook{animation:lbin .45s calc(var(--i)*60ms) both ease-out}
@keyframes lbin{from{transform:translateY(-40px);opacity:0}70%{transform:translateY(3px)}}
.lbook:hover .lbcov{animation:lwig .5s}
@keyframes lwig{30%{transform:rotate(-2deg)}60%{transform:rotate(1.5deg)}}
body.calm .lturn,body.calm .lcov,body.calm .lopen,body.calm .lbook,body.calm .lbcov{animation:none!important}
body.calm .lcov,body.calm .lturn{display:none}
@media(prefers-reduced-motion:reduce){.lturn,.lcov{display:none}.lopen,.lopen .lpl,.lbook,.lbcov{animation:none!important}}
@media(max-width:719px){.lcov{width:100%}}
.lbtabs{display:flex;flex-direction:column;gap:6px;padding-top:28px}
.lbtab{width:46px;height:40px;padding:6px 8px 6px 10px;border:0;cursor:pointer;background:color-mix(in srgb,var(--c) 45%,#3a2214);box-shadow:0 0 0 2px #1a0f0a,3px 3px 0 2px #000;transition:transform .12s}
.lbtab:hover,.lbtab.on{transform:translateX(4px)}.lbtab.on{background:color-mix(in srgb,var(--c) 70%,#3a2214)}
@media(max-width:719px){
 .lbkw{flex-direction:column}
 .lbtabs{flex-direction:row;overflow-x:auto;padding:0 0 6px;order:-1;max-width:100%}
 .lbtab{flex:none;width:40px;height:44px;padding:8px 6px 10px}.lbtab:hover,.lbtab.on{transform:translateY(4px)}
 .lbk{padding:8px}.lbind{display:none}.lpg{max-height:none;padding:14px 14px 18px}
 .lbk.has-t .lpl{display:none}.lbk:not(.has-t) .lpr{display:none}
 .lbback{display:inline-block;background:none;border:0;color:#7a3b2a;font:20px "VT323",monospace;padding:0 0 6px;cursor:pointer}
}

body.calm .lbF,body.calm .lbC1,body.calm .lbC2,body.calm .lbScan{animation:none}
@media(prefers-reduced-motion:reduce){.lbF,.lbC1,.lbC2,.lbScan{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.LibArt={icon,banner};
})();
