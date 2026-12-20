/* Orbitcode – Pixel-Aliens als Avatare.
   Ein Avatar ist ein Objekt {col, head, eyes, mouth, ant, acc, cheeks, spots, wear:{cloth,head,face,ride}}.
   Alien.svg(avatar) liefert ein Pixel-SVG (34 x 34). Namen: [Deutsch, English, Español, Français]. */
(function(){
const COLS=['#7ee081','#8fc2ff','#ff8fc8','#c3a6ff','#ffd166','#5ef2c1','#ff9a4d','#9db1dc'];
const ACC=['#ff5c8a','#ffd166','#5ef2c1','#8fc2ff','#ffffff','#c3a6ff'];
const PARTS={
 head:['round','wide','tall','bean'],
 eyes:['two','one','three','happy','star'],
 mouth:['smile','open','cat','fang'],
 ant:['two','one','curly','none']
};
const ITEMS=[
 {id:'scarf',slot:'cloth',p:25,n:['Schal','Scarf','Bufanda','Écharpe']},
 {id:'tee',slot:'cloth',p:30,n:['Stern-Shirt','Star tee','Camiseta estrella','T-shirt étoile']},
 {id:'hoodie',slot:'cloth',p:40,n:['Kapuzenpulli','Hoodie','Sudadera','Sweat à capuche']},
 {id:'suit',slot:'cloth',p:60,n:['Raumanzug','Space suit','Traje espacial','Combinaison spatiale']},
 {id:'cape',slot:'cloth',p:80,n:['Heldenumhang','Hero cape','Capa de héroe','Cape de héros']},
 {id:'bow',slot:'head',p:20,n:['Schleife','Bow','Lazo','Nœud']},
 {id:'starband',slot:'head',p:35,n:['Sternen-Haarreif','Star headband','Diadema de estrellas','Serre-tête étoilé']},
 {id:'propeller',slot:'head',p:50,n:['Propellermütze','Propeller cap','Gorra con hélice','Casquette à hélice']},
 {id:'crown',slot:'head',p:120,n:['Krone','Crown','Corona','Couronne']},
 {id:'glasses',slot:'face',p:30,n:['Nerd-Brille','Nerd glasses','Gafas de empollón','Lunettes de geek']},
 {id:'shades',slot:'face',p:45,n:['Sonnenbrille','Sunglasses','Gafas de sol','Lunettes de soleil']},
 {id:'cloud',slot:'ride',p:70,n:['Wolke','Cloud','Nube','Nuage']},
 {id:'board',slot:'ride',p:90,n:['Hoverboard','Hoverboard','Aeropatín','Hoverboard']},
 {id:'ufo',slot:'ride',p:150,n:['UFO','UFO','OVNI','OVNI']}
];
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const shade=(c,f)=>{const v=hex(c).map(x=>Math.max(0,Math.min(255,Math.round(f>1?x+(255-x)*(f-1):x*f))));return '#'+v.map(x=>x.toString(16).padStart(2,'0')).join('')};
const INK='#111428',LINE='#0b1030';
const base=()=>({col:0,head:'round',eyes:'two',mouth:'smile',ant:'two',acc:0,cheeks:true,spots:false,wear:{cloth:null,head:null,face:null,ride:null}});

function svg(a,stage=0){
 a={...base(),...a,wear:{...base().wear,...(a&&a.wear||{})}};
 const N=38,O=3,px=new Map(),kind=new Map();
 const set=(x,y,c,k='x')=>{if(x<-O||y<-O||x>31+O||y>31+O)return;px.set((y+O)*N+x+O,c);kind.set((y+O)*N+x+O,k)};
 const get=(x,y)=>kind.get((y+O)*N+x+O);
 const C=COLS[a.col%COLS.length],AC=ACC[a.acc%ACC.length],D=shade(C,.72),Lt=shade(C,1.35);
 const w=a.wear;
 /* Kopfform */
 const g={round:[15.5,12,8.5,7.5],wide:[15.5,12.5,10.5,6.5],tall:[15.5,11.5,7.5,8.6],bean:[15.5,12,8,7.5]}[a.head]||[15.5,12,8.5,7.5];
 const [cx,cy,rx,ry]=g;
 const inHead=(x,y)=>{let r=rx;if(a.head==='bean')r=rx*(0.82+0.3*((y+.5-(cy-ry))/(2*ry)));const dx=(x+.5-cx)/r,dy=(y+.5-cy)/ry;return dx*dx+dy*dy<=1};
 /* Umhang hinter dem Körper */
 if(w.cloth==='cape')for(let y=20;y<=29;y++)for(let x=8-(y-20>>2);x<=23+(y-20>>2);x++)set(x,y,y%2&&x%3===0?'#c0284f':'#e8365f','b');
 /* Antennen */
 const stalk=(xs)=>{for(const [x,y] of xs)set(x,y,D,'h')};
 const ball=(x,y,s=2)=>{for(let i=0;i<s;i++)for(let j=0;j<s;j++)set(x+i,y+j,AC,'h');set(x,y,shade(AC,1.5),'h')};
 const down=(x,y0)=>{for(let y=y0;y<12&&!inHead(x,y);y++)set(x,y,D,'h')};
 if(a.ant==='two'){stalk([[11,2],[12,3]]);down(12,4);stalk([[20,2],[19,3]]);down(19,4);ball(10,0);ball(20,0)}
 if(a.ant==='one'){down(15,2);down(16,3);ball(14,0,3)}
 if(a.ant==='curly'){stalk([[17,0],[18,0],[19,1],[18,2],[17,2],[16,3]]);down(16,4);set(18,1,AC,'h');set(20,1,AC,'h');set(20,2,AC,'h')}
 /* Körper */
 for(let y=19;y<=27;y++)for(let x=11;x<=20;x++){if((y===27)&&(x===11||x===20))continue;set(x,y,C,'b')}
 for(let y=21;y<=26;y++)for(let x=13;x<=18;x++){if((y===21||y===26)&&(x===13||x===18))continue;set(x,y,Lt,'b')}
 for(const s of [9,10])for(let y=21;y<=24;y++)set(s,y,s===9&&y===21?0:C,'b');
 for(const s of [21,22])for(let y=21;y<=24;y++)set(s,y,s===22&&y===21?0:C,'b');
 [[9,21],[22,21]].forEach(([x,y])=>{px.delete((y+O)*N+x+O);kind.delete((y+O)*N+x+O)});
 for(const x of [11,12,13,14,17,18,19,20])set(x,28,D,'b');
 /* Kleidung */
 const paint=(f)=>{for(const [k,t] of kind)if(t==='b'){const y=Math.floor(k/N)-O,x=k%N-O;if(y>=19&&y<=27&&!(w.cloth==='cape'&&(x<9||x>22||y>27)))f(x,y,k)}};
 if(w.cloth==='suit')paint((x,y,k)=>{if(x>=8&&x<=23&&px.get(k)!=='#e8365f'&&px.get(k)!=='#c0284f'){px.set(k,y===19||y===20?'#9db1dc':'#eef3ff');if(y>=22&&y<=23&&x>=14&&x<=17)px.set(k,x<16?'#4f7dff':'#ff5c8a');if(y===25&&x>=12&&x<=19)px.set(k,'#c8d3f0')}});
 if(w.cloth==='hoodie')paint((x,y,k)=>{if(x<8||x>23||px.get(k)==='#e8365f'||px.get(k)==='#c0284f')return;px.set(k,'#8a6cff');if(y>=24&&y<=25&&x>=13&&x<=18)px.set(k,'#6d50e0');if(y===19)px.set(k,'#6d50e0')});
 if(w.cloth==='hoodie'){set(14,21,'#ffffff','b');set(14,22,'#ffffff','b');set(17,21,'#ffffff','b');set(17,22,'#ffffff','b')}
 if(w.cloth==='tee')paint((x,y,k)=>{if(y<=24&&x>=9&&x<=22&&px.get(k)!=='#e8365f'){px.set(k,'#ffd166');if(y===19)px.set(k,'#e0a93c')}});
 if(w.cloth==='tee'){for(const [x,y] of [[15,20],[16,20],[14,21],[15,21],[16,21],[17,21],[15,22],[16,22],[14,23],[17,23]])set(x,y,'#ff9a4d','b')}
 /* Kopf */
 for(let y=2;y<21;y++)for(let x=4;x<28;x++)if(inHead(x,y))set(x,y,C,'h');
 for(let y=2;y<21;y++)for(let x=4;x<28;x++)if(inHead(x,y)&&(!inHead(x+1,y+1)))set(x,y,D,'h');
 const top=Math.ceil(cy-ry);
 for(const [x,y] of [[10,top+3],[11,top+2],[12,top+2],[10,top+4]])if(inHead(x,y))set(x,y,Lt,'h');
 if(a.spots)for(const [x,y] of [[19,top+2],[20,top+3],[22,top+5],[9,top+7],[21,top+9],[18,top+1]])if(inHead(x,y)&&inHead(x+1,y+1))set(x,y,D,'h');
 /* Schal liegt auf dem Hals */
 if(w.cloth==='scarf'){for(let x=10;x<=21;x++)for(const y of [19,20])set(x,y,(x+y)%4<2?'#ff5c8a':'#ffd166','b');for(const [x,y] of [[18,21],[19,21],[18,22],[19,22],[18,23],[19,23]])set(x,y,y%2?'#ff5c8a':'#ffd166','b')}
 /* Augen */
 const E=a.eyes,ey=Math.round(cy)-1;
 const eye=(x,y,wd,ht)=>{for(let i=0;i<wd;i++)for(let j=0;j<ht;j++){if((i===0||i===wd-1)&&(j===0||j===ht-1)&&wd>2&&ht>2)continue;set(x+i,y+j,INK,'f')}set(x+(wd>2?1:0),y+(ht>2?1:0),'#ffffff','f')};
 if(E==='two'){eye(10,ey,4,4);eye(18,ey,4,4)}
 if(E==='three'){eye(9,ey,2,3);eye(15,ey-1,2,3);eye(21,ey,2,3)}
 if(E==='one'){for(let i=0;i<6;i++)for(let j=0;j<6;j++){if((i===0||i===5)&&(j===0||j===5))continue;set(13+i,ey-2+j,'#ffffff','f')}for(let i=0;i<3;i++)for(let j=0;j<3;j++)set(14+i,ey-1+j+1,INK,'f');set(14,ey,'#ffffff','f');set(15,ey,'#ffffff','f')}
 if(E==='happy'){for(const ox of [10,18])for(const [x,y] of [[0,2],[1,1],[2,1],[3,2]])set(ox+x,ey+y,INK,'f')}
 if(E==='star'){for(const ox of [10,18])for(const [x,y,c] of [[1,0],[2,0],[0,1],[1,1,1],[2,1,1],[3,1],[1,2],[2,2],[0,3],[3,3]])set(ox+x,ey+y,c?'#ffd166':INK,'f')}
 /* Mund & Bäckchen */
 const my=ey+5,M=a.mouth;
 if(M==='smile')for(const [x,y] of [[13,0],[14,1],[15,1],[16,1],[17,1],[18,0]])set(x,my+y,INK,'f');
 if(M==='open'){for(let x=14;x<=17;x++){set(x,my,INK,'f');set(x,my+1,INK,'f')}set(15,my+1,'#ff8fa8','f');set(16,my+1,'#ff8fa8','f')}
 if(M==='cat')for(const [x,y] of [[13,0],[14,1],[15,0],[16,0],[17,1],[18,0]])set(x,my+y,INK,'f');
 if(M==='fang'){for(const [x,y] of [[13,0],[14,1],[15,1],[16,1],[17,1],[18,0]])set(x,my+y,INK,'f');set(16,my+2,'#ffffff','f')}
 if(a.cheeks)for(const x of [8,9,22,23])if(inHead(x,my-1)&&inHead(x,my))set(x,my-1,'#ff8fb8','f');
 /* Brillen */
 if(w.face==='glasses'){const F='#ffd166';for(const ox of [9,17]){for(let i=0;i<6;i++){set(ox+i,ey-1,F,'f');set(ox+i,ey+4,F,'f')}for(let j=0;j<6;j++){set(ox,ey-1+j,F,'f');set(ox+5,ey-1+j,F,'f')}}set(15,ey,F,'f');set(16,ey,F,'f')}
 if(w.face==='shades'){for(const ox of [9,17])for(let i=0;i<6;i++)for(let j=0;j<4;j++){if(j===3&&(i===0||i===5))continue;set(ox+i,ey+j,j===0?'#2a2f55':'#141833','f')}set(10,ey+1,'#8fc2ff','f');set(18,ey+1,'#8fc2ff','f');set(15,ey,'#141833','f');set(16,ey,'#141833','f');set(7,ey+1,'#141833','f');set(8,ey,'#141833','f');set(23,ey,'#141833','f');set(24,ey+1,'#141833','f')}
 /* Kopfschmuck */
 const H=w.head,tp=x=>{for(let y=0;y<20;y++)if(inHead(x,y))return y;return 20};
 if(H==='starband'){for(let x=7;x<=24;x++){const y=tp(x);if(y<20)set(x,y+1,'#ff8fc8','h')}const st=(x,y)=>{for(const [i,j] of [[1,0],[0,1],[1,1],[2,1],[1,2]])set(x+i,y+j,'#ffd166','h');set(x+1,y+1,'#ffffff','h')};st(8,tp(9)-2);st(21,tp(22)-2);st(14,tp(15)-3)}
 if(H==='crown'){const b=tp(15);for(let x=11;x<=20;x++){set(x,b,'#ffd166','h');set(x,b-1,'#ffd166','h')}for(const x of [11,15,16,20]){set(x,b-2,'#ffd166','h');set(x,b-3,'#ffd166','h')}set(13,b-2,'#ffd166','h');set(18,b-2,'#ffd166','h');set(13,b,'#ff5c8a','h');set(18,b,'#5ef2c1','h');set(15,b-1,'#8fc2ff','h');set(16,b-1,'#8fc2ff','h')}
 if(H==='propeller'){const b=tp(15);for(let x=10;x<=21;x++){const y=tp(x);for(let k=0;k<3;k++)if(y+k<=b+2)set(x,y+k,k===2?'#ff5c8a':(x<16?'#4f7dff':'#ffd166'),'h')}set(15,b-1,'#9db1dc','h');set(16,b-1,'#9db1dc','h');set(15,b-2,'#9db1dc','h');for(let x=11;x<=20;x++)set(x,b-3,x<15?'#ff5c8a':x>16?'#5ef2c1':'#9db1dc','h')}
 if(H==='bow'){const b=tp(20);const P='#ff5c8a',Q='#ff8fc8';for(const [x,y,c] of [[18,-3],[19,-3],[18,-2],[19,-2,1],[20,-2],[21,-1],[22,-2],[23,-2,1],[24,-3],[25,-3],[24,-2],[25,-2],[18,-1],[19,-1],[24,-1],[25,-1],[20,-1],[23,-1],[22,-1]])set(x,b+y+1,c?Q:P,'h');set(21,b-1,'#ffd166','h');set(22,b-1,'#ffd166','h')}
 /* Fahrzeuge */
 if(w.ride==='ufo'){for(let y=25;y<=30;y++)for(let x=2;x<=29;x++){const dx=(x+.5-16)/14,dy=(y+.5-27.5)/3.2;if(dx*dx+dy*dy<=1)set(x,y,y<=26?'#d6def5':y===30?'#6f7fb8':'#a9b6dc','r')}for(let x=5;x<=27;x+=4)set(x,28,['#ff5c8a','#ffd166','#5ef2c1'][x%3],'r');for(let x=7;x<=24;x++)set(x,24,'#8fe8ff','r')}
 if(w.ride==='board'){for(let x=5;x<=26;x++){set(x,29,'#5ddcff','r');set(x,30,'#2a7fbf','r')}set(4,29,'#5ddcff','r');set(27,29,'#5ddcff','r');for(let x=7;x<=24;x+=3)set(x,31,'#ffd166','r')}
 if(w.ride==='cloud'){for(const [x0,y0,r] of [[10,28,3.2],[16,27,3.8],[22,28,3.2],[6,29,2.4],[26,29,2.4]])for(let y=23;y<=31;y++)for(let x=2;x<=30;x++){const dx=x+.5-x0,dy=y+.5-y0;if(dx*dx+dy*dy<=r*r&&y>=25)set(x,y,y>=30?'#c8d3f0':'#ffffff','r')}}
 /* Entwicklungsstufe 1+: Sternzeichen auf der Stirn */
 if(stage>=1&&!w.head){const y=top+1;for(const [x,yy,c] of [[15,y,'#ffd166'],[16,y,'#ffd166'],[15,y+1,'#fff3c0'],[16,y+1,'#ffd166']])if(inHead(x,yy))set(x,yy,c,'h')}
 /* Umriss */
 const out=[];for(const [k] of px){const x=k%N,y=Math.floor(k/N);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*N+x+dx;if(x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&!px.has(n))out.push(n)}}
 for(const n of out)px.set(n,LINE);
 if(stage>=2){const ring=[];for(const [k,c] of px){if(c!==LINE)continue;const x=k%N,y=Math.floor(k/N);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*N+x+dx;if(x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&!px.has(n))ring.push(n)}}
  for(const n of ring){const x=n%N,y=Math.floor(n/N);if(stage>=3||(x+y)%2===0)px.set(n,AC+(stage>=3?'aa':'77'))}}
 if(stage>=3)for(const [x,y] of [[2,6],[34,10],[33,30],[3,26]]){for(const [dx,dy] of [[0,-1],[-1,0],[0,0],[1,0],[0,1]])px.set((y+dy)*N+x+dx,dx||dy?'#ffd166':'#ffffff')}
 let r='';for(let y=0;y<N;y++)for(let x=0;x<N;){const c=px.get(y*N+x);if(!c){x++;continue}let e=x;while(e<N&&px.get(y*N+e)===c)e++;r+=`<rect x="${x}" y="${y}" width="${e-x}" height="1" fill="${c}"/>`;x=e}
 return `<svg class="alien" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
function random(seed,wear){let s=seed>>>0||1;const r=()=>{s=Math.imul(s^(s>>>15),2246822507)+0x9e3779b9>>>0;return s/4294967296};const p=k=>PARTS[k][r()*PARTS[k].length|0];
 const a={col:r()*COLS.length|0,head:p('head'),eyes:p('eyes'),mouth:p('mouth'),ant:p('ant'),acc:r()*ACC.length|0,cheeks:r()<.6,spots:r()<.3,wear:{cloth:null,head:null,face:null,ride:null}};
 if(wear){for(const slot of ['cloth','head','face','ride'])if(r()<.35){const its=ITEMS.filter(i=>i.slot===slot);a.wear[slot]=its[r()*its.length|0].id}}
 return a}
window.Alien={svg,random,base,COLS,ACC,PARTS,ITEMS,STAGES:[1,3,6,10]};
})();
