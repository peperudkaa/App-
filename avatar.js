/* Orbitcode – Pixel-Aliens als Avatare.
   Ein Avatar ist ein Objekt {col, head, eyes, mouth, ant, acc, cheeks, spots, hair, hcol, ecol, brows, beard, freckles, pat, top, tcol, wear:{cloth,head,face,ride}}.
   Namen der Items: [de, en, es, fr, pt, it, tr]; fehlt eine Sprache, wird Englisch genommen.
   Alien.svg(avatar) liefert ein Pixel-SVG (34 x 34). Namen: [Deutsch, English, Español, Français]. */
(function(){
const COLS=['#7ee081','#8fc2ff','#ff8fc8','#c3a6ff','#ffd166','#5ef2c1','#ff9a4d','#9db1dc','#4fd1c5','#ff7a7a','#b58cff','#a3e635','#e8c39e','#a0714f','#6b7a99','#ffb4a2','#f4f4f8','#3d4b7a','#ffc94d','#e86bff'];
const ACC=['#ff5c8a','#ffd166','#5ef2c1','#8fc2ff','#ffffff','#c3a6ff','#ff9a4d','#7ee081','#ff8fc8','#1e2a5a'];
const HAIR=['#1d1a22','#4a2c1d','#7b4a2a','#a0522d','#e8c36a','#f1e6c8','#b8bcc8','#ff7eb6','#5aa9ff','#45d49b','#9b6dff','#ff5c5c','#ffc94d','#6a4cff'];
const ECOLS=['#111428','#5a3a22','#2f6fd6','#2e9e5b','#b07a2a','#7a4fd0','#7a8aa6','#ffd166'];
const TCOLS=['#4f7dff','#ff5c8a','#ffd166','#5ef2c1','#8a6cff','#ff9a4d','#eef3ff','#2a2f55','#7ee081','#c0284f'];
const PARTS={
 head:['round','wide','tall','bean'],
 eyes:['two','one','three','happy','star'],
 mouth:['smile','open','cat','fang'],
 ant:['two','one','curly','none'],
 hair:['none','short','spiky','long','bob','curly','bun','mohawk','braids','afro','comet','crest'],
 brows:['none','thin','thick','angry'],
 beard:['none','stubble','full','goatee','mustache','handlebar'],
 pat:['none','stripes','stars'],
 top:['none','tee','stripe','dress','overall','sweater','vest']
};
/* Optionen, die durch Lernfortschritt freigeschaltet werden (alles andere ist von Anfang an frei) */
const LOCKS={'hair:comet':{k:'missions',v:10},'hair:crest':{k:'planet',v:'py'},'hcol:12':{k:'streak',v:7},'hcol:13':{k:'mastered',v:1},'ecol:7':{k:'perfect',v:5},'pat:stars':{k:'level',v:5},'col:18':{k:'tier',v:2},'col:19':{k:'tier',v:3}};
const ITEMS=[
 {id:'scarf',slot:'cloth',p:25,n:['Schal','Scarf','Bufanda','Écharpe','Cachecol','Sciarpa','Atkı']},
 {id:'tee',slot:'cloth',p:30,n:['Stern-Shirt','Star tee','Camiseta estrella','T-shirt étoile','Camiseta estrela','Maglietta stella','Yıldızlı tişört']},
 {id:'hoodie',slot:'cloth',p:40,n:['Kapuzenpulli','Hoodie','Sudadera','Sweat à capuche','Moletom','Felpa','Kapüşonlu']},
 {id:'suit',slot:'cloth',p:60,n:['Raumanzug','Space suit','Traje espacial','Combinaison spatiale','Traje espacial','Tuta spaziale','Uzay giysisi']},
 {id:'cape',slot:'cloth',p:80,n:['Heldenumhang','Hero cape','Capa de héroe','Cape de héros','Capa de herói','Mantello da eroe','Kahraman pelerini']},
 {id:'bow',slot:'head',p:20,n:['Schleife','Bow','Lazo','Nœud','Laço','Fiocco','Fiyonk']},
 {id:'starband',slot:'head',p:35,n:['Sternen-Haarreif','Star headband','Diadema de estrellas','Serre-tête étoilé','Tiara de estrelas','Cerchietto stellato','Yıldızlı taç bandı']},
 {id:'propeller',slot:'head',p:50,n:['Propellermütze','Propeller cap','Gorra con hélice','Casquette à hélice','Boné de hélice','Cappellino a elica','Pervaneli şapka']},
 {id:'crown',slot:'head',p:120,n:['Krone','Crown','Corona','Couronne','Coroa','Corona','Taç']},
 {id:'glasses',slot:'face',p:30,n:['Nerd-Brille','Nerd glasses','Gafas de empollón','Lunettes de geek','Óculos nerd','Occhiali da nerd','İnek gözlüğü']},
 {id:'shades',slot:'face',p:45,n:['Sonnenbrille','Sunglasses','Gafas de sol','Lunettes de soleil','Óculos de sol','Occhiali da sole','Güneş gözlüğü']},
 {id:'cloud',slot:'ride',p:70,n:['Wolke','Cloud','Nube','Nuage','Nuvem','Nuvola','Bulut']},
 {id:'board',slot:'ride',p:90,n:['Hoverboard','Hoverboard','Aeropatín','Hoverboard','Hoverboard','Hoverboard','Hoverboard']},
 {id:'ufo',slot:'ride',p:150,n:['UFO','UFO','OVNI','OVNI','OVNI','UFO','UFO']},
 {id:'kimono',slot:'cloth',p:55,n:['Kimono','Kimono','Kimono','Kimono','Quimono','Kimono','Kimono']},
 {id:'jersey',slot:'cloth',p:45,n:['Trikot','Jersey','Camiseta deportiva','Maillot','Camisa de time','Maglia sportiva','Forma']},
 {id:'labcoat',slot:'cloth',p:50,n:['Laborkittel','Lab coat','Bata de laboratorio','Blouse de labo','Jaleco','Camice','Laboratuvar önlüğü']},
 {id:'beanie',slot:'head',p:25,n:['Mütze','Beanie','Gorro','Bonnet','Gorro','Berretto','Bere']},
 {id:'cap',slot:'head',p:30,n:['Basecap','Cap','Gorra','Casquette','Boné','Cappellino','Kep']},
 {id:'flower',slot:'head',p:20,n:['Blume','Flower','Flor','Fleur','Flor','Fiore','Çiçek']},
 {id:'headphones',slot:'head',p:40,n:['Kopfhörer','Headphones','Auriculares','Casque audio','Fones de ouvido','Cuffie','Kulaklık']},
 {id:'wizard',slot:'head',p:70,n:['Zauberhut','Wizard hat','Sombrero de mago','Chapeau de magicien','Chapéu de mago','Cappello da mago','Büyücü şapkası']},
 {id:'halo',slot:'head',p:90,n:['Heiligenschein','Halo','Aureola','Auréole','Auréola','Aureola','Hale']},
 {id:'monocle',slot:'face',p:35,n:['Monokel','Monocle','Monóculo','Monocle','Monóculo','Monocolo','Monokl']},
 {id:'visor',slot:'face',p:50,n:['Cyber-Visier','Cyber visor','Visor cíber','Visière cyber','Viseira cyber','Visore cyber','Siber vizör']},
 {id:'rocket',slot:'ride',p:110,n:['Rakete','Rocket','Cohete','Fusée','Foguete','Razzo','Roket']}
];
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const shade=(c,f)=>{const v=hex(c).map(x=>Math.max(0,Math.min(255,Math.round(f>1?x+(255-x)*(f-1):x*f))));return '#'+v.map(x=>x.toString(16).padStart(2,'0')).join('')};
const INK='#111428',LINE='#0b1030';
const base=()=>({col:0,head:'round',eyes:'two',mouth:'smile',ant:'two',acc:0,cheeks:true,spots:false,hair:'none',hcol:0,ecol:0,brows:'none',beard:'none',freckles:false,pat:'none',top:'none',tcol:0,wear:{cloth:null,head:null,face:null,ride:null}});

function svg(a,stage=0){
 a={...base(),...a,wear:{...base().wear,...(a&&a.wear||{})}};
 const N=38,O=3,px=new Map(),kind=new Map();
 const set=(x,y,c,k='x')=>{if(x<-O||y<-O||x>31+O||y>31+O)return;px.set((y+O)*N+x+O,c);kind.set((y+O)*N+x+O,k)};
 const get=(x,y)=>kind.get((y+O)*N+x+O);
 const C=COLS[a.col%COLS.length],AC=ACC[a.acc%ACC.length],D=shade(C,.72),Lt=shade(C,1.35);
 const w=a.wear;
 const HC=HAIR[a.hcol%HAIR.length],HD=shade(HC,.68),HL=shade(HC,1.35),EC=ECOLS[a.ecol%ECOLS.length],TC=TCOLS[a.tcol%TCOLS.length],TD=shade(TC,.75),TL=shade(TC,1.45);
 const hatOn=['propeller','crown','beanie','cap','wizard'].includes(w.head);
 const hairPx=[];const hset=(x,y,c)=>{set(x,y,c,'h');hairPx.push([x,y])};
 /* Kopfform */
 const g={round:[15.5,12,8.5,7.5],wide:[15.5,12.5,10.5,6.5],tall:[15.5,11.5,7.5,8.6],bean:[15.5,12,8,7.5]}[a.head]||[15.5,12,8.5,7.5];
 const [cx,cy,rx,ry]=g;
 const inHead=(x,y)=>{let r=rx;if(a.head==='bean')r=rx*(0.82+0.3*((y+.5-(cy-ry))/(2*ry)));const dx=(x+.5-cx)/r,dy=(y+.5-cy)/ry;return dx*dx+dy*dy<=1};
 const tp=x=>{for(let y=0;y<20;y++)if(inHead(x,y))return y;return 20};
 const top=Math.ceil(cy-ry),L0=Math.floor(cx-rx),R0=Math.ceil(cx+rx)-1;
 const xl=y=>{for(let x=0;x<32;x++)if(inHead(x,y))return x;return 16},xr=y=>{for(let x=31;x>=0;x--)if(inHead(x,y))return x;return 15};
 const hairTex=(x,y)=>(x%3===0?HD:HC);
 /* Haare hinter dem Kopf */
 const Hh=a.hair;
 if(Hh==='afro'){for(let y=-3;y<21;y++)for(let x=1;x<31;x++){const dx=(x+.5-cx)/(rx+3.2),dy=(y+.5-(cy-1.5))/(ry+3);if(dx*dx+dy*dy<=1)hset(x,y,(x*7+y*3)%5===0?HD:(x*3+y*5)%11===0?HL:HC)}}
 const backHair=(yEnd)=>{for(let y=top-1;y<=yEnd;y++)for(let x=1;x<31;x++){const dx=(x+.5-cx)/(rx+1.6),dy=Math.min(0,(y+.5-cy))/(ry+1.6);let ok=dx*dx+dy*dy<=1;if(y>=yEnd-1&&Math.abs(x+.5-cx)>rx+.6-(y-yEnd+2))ok=false;if(ok)hset(x,y,hairTex(x,y))}};
 if(Hh==='long')backHair(23);
 if(Hh==='bob')backHair(Math.round(cy)+4);
 if(Hh==='braids')for(const bx of [L0-1,R0])for(let y=Math.round(cy)-1;y<=Math.round(cy)+10;y++){const last=y===Math.round(cy)+10;for(const x of [bx,bx+1])hset(x,y,last?AC:(y+x)%2?HD:HC)}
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
 const capeC=k=>px.get(k)==='#e8365f'||px.get(k)==='#c0284f';
 /* Muster auf dem Körper */
 if(a.pat==='stripes')paint((x,y,k)=>{if(!capeC(k)&&y%2===1&&x>=9&&x<=22)px.set(k,shade(C,.86))});
 if(a.pat==='stars')for(const [x,y] of [[12,20],[19,22],[14,26],[20,25],[10,23]])if(get(x,y)==='b')set(x,y,'#fff3c0','b');
 /* Grund-Outfit (frei, mit Farbe) */
 const T=a.top,body=(f)=>paint((x,y,k)=>{if(x>=8&&x<=23&&!capeC(k))f(x,y,k)});
 if(T==='tee'||T==='stripe')body((x,y,k)=>{if(y<=23)px.set(k,y===19?TD:T==='stripe'&&y%2===0?TL:TC)});
 if(T==='dress'){body((x,y,k)=>px.set(k,y===23?TD:TC));for(const [x,y] of [[10,26],[21,26],[10,27],[21,27],[9,27],[22,27]])set(x,y,TC,'b')}
 if(T==='overall'){body((x,y,k)=>{if(y>=22)px.set(k,y===24&&x>=15&&x<=16?TD:TC)});for(const x of [13,18])for(let y=19;y<=21;y++)set(x,y,TC,'b');set(13,22,'#ffd166','b');set(18,22,'#ffd166','b')}
 if(T==='sweater')body((x,y,k)=>px.set(k,y===19||y===27||(y===24&&(x<11||x>20))?TD:TC));
 if(T==='vest')body((x,y,k)=>{if(y<=26&&((x>=11&&x<=13)||(x>=18&&x<=20)))px.set(k,y===19?TD:TC)});
 if(w.cloth==='labcoat'){body((x,y,k)=>px.set(k,x===15&&y>=21?'#c8d3f0':'#eef3ff'));for(const [x,y] of [[13,19],[14,20],[18,19],[17,20],[18,24],[19,24]])set(x,y,'#c8d3f0','b');set(12,22,'#4f7dff','b');set(12,23,'#4f7dff','b')}
 if(w.cloth==='kimono'){body((x,y,k)=>px.set(k,y===23||y===24?'#ffd166':(x+y)%4===0?'#e8365f':'#c0284f'));for(const [x,y] of [[14,19],[15,20],[17,19],[16,20],[15,21]])set(x,y,'#eef3ff','b')}
 if(w.cloth==='jersey'){body((x,y,k)=>{if(y<=24)px.set(k,y===19||x===9||x===22?'#eef3ff':'#4f7dff')});for(const [x,y] of [[14,21],[15,21],[16,21],[17,21],[17,22],[16,23],[16,24]])set(x,y,'#eef3ff','b')}
 if(w.cloth==='suit')paint((x,y,k)=>{if(x>=8&&x<=23&&px.get(k)!=='#e8365f'&&px.get(k)!=='#c0284f'){px.set(k,y===19||y===20?'#9db1dc':'#eef3ff');if(y>=22&&y<=23&&x>=14&&x<=17)px.set(k,x<16?'#4f7dff':'#ff5c8a');if(y===25&&x>=12&&x<=19)px.set(k,'#c8d3f0')}});
 if(w.cloth==='hoodie')paint((x,y,k)=>{if(x<8||x>23||px.get(k)==='#e8365f'||px.get(k)==='#c0284f')return;px.set(k,'#8a6cff');if(y>=24&&y<=25&&x>=13&&x<=18)px.set(k,'#6d50e0');if(y===19)px.set(k,'#6d50e0')});
 if(w.cloth==='hoodie'){set(14,21,'#ffffff','b');set(14,22,'#ffffff','b');set(17,21,'#ffffff','b');set(17,22,'#ffffff','b')}
 if(w.cloth==='tee')paint((x,y,k)=>{if(y<=24&&x>=9&&x<=22&&px.get(k)!=='#e8365f'){px.set(k,'#ffd166');if(y===19)px.set(k,'#e0a93c')}});
 if(w.cloth==='tee'){for(const [x,y] of [[15,20],[16,20],[14,21],[15,21],[16,21],[17,21],[15,22],[16,22],[14,23],[17,23]])set(x,y,'#ff9a4d','b')}
 /* Kopf */
 for(let y=2;y<21;y++)for(let x=4;x<28;x++)if(inHead(x,y))set(x,y,C,'h');
 for(let y=2;y<21;y++)for(let x=4;x<28;x++)if(inHead(x,y)&&(!inHead(x+1,y+1)))set(x,y,D,'h');
 for(const [x,y] of [[10,top+3],[11,top+2],[12,top+2],[10,top+4]])if(inHead(x,y))set(x,y,Lt,'h');
 if(a.spots)for(const [x,y] of [[19,top+2],[20,top+3],[22,top+5],[9,top+7],[21,top+9],[18,top+1]])if(inHead(x,y)&&inHead(x+1,y+1))set(x,y,D,'h');
 if(a.pat==='stars')for(const [x,y] of [[21,top+3],[9,top+6],[18,top+1]])if(inHead(x,y)&&inHead(x+1,y+1))set(x,y,'#fff3c0','h');
 /* Haare vorne */
 const cap=(n,side)=>{for(let y=top;y<=top+n+(side?2:0);y++)for(let x=0;x<32;x++){if(!inHead(x,y))continue;const edge=Math.abs(x+.5-cx)>rx-2.5;if(y<=top+n||(side&&edge))hset(x,y,y===top&&x>=11&&x<=13?HL:(x+y)%5===0?HD:HC)}};
 if(['short','spiky','bun','braids','comet'].includes(Hh))cap(2,Hh==='short');
 if(Hh==='long'||Hh==='bob'){cap(2,false);for(let y=top;y<=Math.round(cy)+2;y++)for(let x=0;x<32;x++)if(inHead(x,y)&&(!inHead(x-2,y)||!inHead(x+2,y)))hset(x,y,hairTex(x,y));set(16,top,HD,'h')}
 if(Hh==='curly'){for(let y=top;y<=top+3;y++)for(let x=0;x<32;x++)if(inHead(x,y)&&(y<=top+2||x%2))hset(x,y,(x+y)%3===0?HD:HC);if(!hatOn)for(let x=L0+1;x<=R0-1;x++)if(x%3!==1)hset(x,tp(x)-1,(x%2)?HC:HL)}
 if(Hh==='afro')cap(1,false);
 if(Hh==='braids'){set(15,top,HD,'h');set(16,top,HD,'h')}
 if(Hh==='spiky'&&!hatOn)for(const x of [9,12,15,18,21]){const y=tp(x);hset(x,y-1,HC);hset(x+1,y-1,HC);hset(x,y-2,HL)}
 if(Hh==='bun'&&!hatOn){for(let y=top-6;y<top;y++)for(let x=11;x<=20;x++){const dx=x+.5-15.5,dy=y+.5-(top-2.5);if(dx*dx+dy*dy<=7)hset(x,y,(x+y)%4===0?HD:HC)}for(let x=13;x<=18;x++)set(x,top-1,AC,'h')}
 if(Hh==='mohawk')for(const x of [14,15,16,17]){const y0=tp(x);for(let y=hatOn?y0:y0-3;y<=y0+1;y++)hset(x,y,x===14||x===17?HD:y<y0-1?HL:HC)}
 if(Hh==='comet'){const tail=[[19,-1],[20,-1],[21,-2],[22,-2],[23,-3],[24,-3],[25,-4],[26,-5]];tail.forEach(([x,dy],i)=>{const c=i<3?HC:i<6?'#ffd166':'#fff3c0';hset(x,top+dy,c);hset(x,top+dy+1,i<5?HC:'#ffd166')});hset(27,top-6,'#ffffff');hset(24,top-6,'#ffffff')}
 if(Hh==='crest'){cap(1,false);if(!hatOn)[[12,2],[13,3],[14,4],[15,5],[16,5],[17,4],[18,3],[19,2]].forEach(([x,h])=>{const y0=tp(x);for(let j=1;j<=h;j++)hset(x,y0-j,j===h?AC:(x+j)%2?HC:HD)})}
 if(a.hcol===13)hairPx.forEach(([x,y],i)=>{if(i%7===3)set(x,y,i%2?'#ffffff':'#ffd166','h')});
 /* Sommersprossen */
 const my0=Math.round(cy)+4;
 if(a.freckles)for(const [x,y] of [[10,my0-1],[12,my0-1],[11,my0],[19,my0-1],[21,my0-1],[20,my0]])if(inHead(x,y))set(x,y,shade(C,.66),'f');
 /* Schal liegt auf dem Hals */
 if(w.cloth==='scarf'){for(let x=10;x<=21;x++)for(const y of [19,20])set(x,y,(x+y)%4<2?'#ff5c8a':'#ffd166','b');for(const [x,y] of [[18,21],[19,21],[18,22],[19,22],[18,23],[19,23]])set(x,y,y%2?'#ff5c8a':'#ffd166','b')}
 /* Augen */
 const E=a.eyes,ey=Math.round(cy)-1;
 const eye=(x,y,wd,ht)=>{for(let i=0;i<wd;i++)for(let j=0;j<ht;j++){if((i===0||i===wd-1)&&(j===0||j===ht-1)&&wd>2&&ht>2)continue;set(x+i,y+j,INK,'f')}
  if(a.ecol){if(wd>2){for(let i=1;i<wd-1;i++)for(let j=1;j<ht-1;j++)set(x+i,y+j,EC,'f')}else{set(x,y+2,EC,'f');set(x+1,y+2,EC,'f')}}
  set(x+(wd>2?1:0),y+(ht>2?1:0),'#ffffff','f')};
 if(E==='two'){eye(10,ey,4,4);eye(18,ey,4,4)}
 if(E==='three'){eye(9,ey,2,3);eye(15,ey-1,2,3);eye(21,ey,2,3)}
 if(E==='one'){for(let i=0;i<6;i++)for(let j=0;j<6;j++){if((i===0||i===5)&&(j===0||j===5))continue;set(13+i,ey-2+j,'#ffffff','f')}for(let i=0;i<3;i++)for(let j=0;j<3;j++)set(14+i,ey-1+j+1,a.ecol?EC:INK,'f');if(a.ecol)set(15,ey+1,INK,'f');set(14,ey,'#ffffff','f');set(15,ey,'#ffffff','f')}
 if(E==='happy'){for(const ox of [10,18])for(const [x,y] of [[0,2],[1,1],[2,1],[3,2]])set(ox+x,ey+y,INK,'f')}
 if(E==='star'){for(const ox of [10,18])for(const [x,y,c] of [[1,0],[2,0],[0,1],[1,1,1],[2,1,1],[3,1],[1,2],[2,2],[0,3],[3,3]])set(ox+x,ey+y,c?(a.ecol?EC:'#ffd166'):INK,'f')}
 /* Augenbrauen */
 const BC=Hh!=='none'?(a.hcol===13?HC:HD):shade(C,.5);
 if(a.brows!=='none'){const boxes={two:[[10,4,ey],[18,4,ey]],three:[[9,2,ey],[15,2,ey-1],[21,2,ey]],one:[[13,6,ey-2]],happy:[[10,4,ey+1],[18,4,ey+1]],star:[[10,4,ey],[18,4,ey]]}[E]||[];
  for(const [x,wd,y0] of boxes){const y=y0-2,left=x+wd/2<15.5,mid=Math.abs(x+wd/2-15.5)<1;let pts=[];
   if(a.brows==='thin')pts=wd===2?[[x,y],[x+1,y]]:[[x+wd/2-1,y],[x+wd/2,y]];
   else if(a.brows==='thick')pts=(wd===2?[x-1,x,x+1,x+2]:[...Array(wd).keys()].map(i=>x+i)).map(xx=>[xx,y]);
   else{const xs=wd===2?[x-1,x,x+1,x+2]:[...Array(wd).keys()].map(i=>x+i);pts=xs.map((xx,i)=>[xx,mid?y:(left?(i<xs.length/2?y-1:y):(i<xs.length/2?y:y-1))])}
   for(const [px2,py2] of pts)if(inHead(px2,py2))set(px2,py2,BC,'f')}}
 /* Bart */
 const my=ey+5,M=a.mouth,BD=Hh!=='none'?HC:shade(C,.45);
 if(a.beard==='full'||a.beard==='stubble'){const sp=a.beard==='stubble';for(let y=my-2;y<=21;y++)for(let x=8;x<=23;x++){const zone=y>=my+2||((x<=12||x>=19)&&y>=my)||((x<=10||x>=21)&&y>=my-2);const ok=inHead(x,y)||(y>=19&&y<=20+(sp?0:1)&&x>=12&&x<=19&&y<=19+(x>=13&&x<=18?2:1));if(zone&&ok&&(!sp||(x+y)%2===0))set(x,y,sp?shade(C,.62):((x+y)%4===0?shade(BD,.8):BD),'f')}}
 if(a.beard==='goatee'){for(let x=14;x<=17;x++){set(x,my+2,BD,'f');set(x,my+3,BD,'f')}set(15,my+4,BD,'f');set(16,my+4,BD,'f')}
 if(a.beard==='mustache'||a.beard==='handlebar'){for(let x=13;x<=18;x++)set(x,my-1,BD,'f');set(12,my,BD,'f');set(19,my,BD,'f');if(a.beard==='handlebar'){set(11,my,BD,'f');set(20,my,BD,'f');set(11,my-1,BD,'f');set(20,my-1,BD,'f');set(10,my-2,BD,'f');set(21,my-2,BD,'f')}}
 if(M==='smile')for(const [x,y] of [[13,0],[14,1],[15,1],[16,1],[17,1],[18,0]])set(x,my+y,INK,'f');
 if(M==='open'){for(let x=14;x<=17;x++){set(x,my,INK,'f');set(x,my+1,INK,'f')}set(15,my+1,'#ff8fa8','f');set(16,my+1,'#ff8fa8','f')}
 if(M==='cat')for(const [x,y] of [[13,0],[14,1],[15,0],[16,0],[17,1],[18,0]])set(x,my+y,INK,'f');
 if(M==='fang'){for(const [x,y] of [[13,0],[14,1],[15,1],[16,1],[17,1],[18,0]])set(x,my+y,INK,'f');set(16,my+2,'#ffffff','f')}
 if(a.cheeks)for(const x of [8,9,22,23])if(inHead(x,my-1)&&inHead(x,my))set(x,my-1,'#ff8fb8','f');
 /* Brillen */
 if(w.face==='glasses'){const F='#ffd166';for(const ox of [9,17]){for(let i=0;i<6;i++){set(ox+i,ey-1,F,'f');set(ox+i,ey+4,F,'f')}for(let j=0;j<6;j++){set(ox,ey-1+j,F,'f');set(ox+5,ey-1+j,F,'f')}}set(15,ey,F,'f');set(16,ey,F,'f')}
 if(w.face==='shades'){for(const ox of [9,17])for(let i=0;i<6;i++)for(let j=0;j<4;j++){if(j===3&&(i===0||i===5))continue;set(ox+i,ey+j,j===0?'#2a2f55':'#141833','f')}set(10,ey+1,'#8fc2ff','f');set(18,ey+1,'#8fc2ff','f');set(15,ey,'#141833','f');set(16,ey,'#141833','f');set(7,ey+1,'#141833','f');set(8,ey,'#141833','f');set(23,ey,'#141833','f');set(24,ey+1,'#141833','f')}
 if(w.face==='monocle'){const F='#ffd166';for(let i=0;i<6;i++){set(17+i,ey-1,F,'f');set(17+i,ey+4,F,'f')}for(let j=0;j<6;j++){set(17,ey-1+j,F,'f');set(22,ey-1+j,F,'f')}set(18,ey,'#cfe9ff','f');for(const [x,y] of [[23,ey+5],[23,ey+6],[24,ey+7],[24,ey+8]])set(x,y,F,'f')}
 if(w.face==='visor'){for(let x=6;x<=25;x++)for(let j=0;j<3;j++){if(!inHead(x,ey+j)&&!(x===xl(ey+1)-1||x===xr(ey+1)+1))continue;set(x,ey+j,j===0?'#8fe8ff':j===1?'#5ddcff':'#2a7fbf','f')}set(10,ey,'#ffffff','f');set(11,ey,'#ffffff','f')}
 /* Kopfschmuck */
 const H=w.head;
 if(H==='starband'){for(let x=7;x<=24;x++){const y=tp(x);if(y<20)set(x,y+1,'#ff8fc8','h')}const st=(x,y)=>{for(const [i,j] of [[1,0],[0,1],[1,1],[2,1],[1,2]])set(x+i,y+j,'#ffd166','h');set(x+1,y+1,'#ffffff','h')};st(8,tp(9)-2);st(21,tp(22)-2);st(14,tp(15)-3)}
 if(H==='crown'){const b=tp(15);for(let x=11;x<=20;x++){set(x,b,'#ffd166','h');set(x,b-1,'#ffd166','h')}for(const x of [11,15,16,20]){set(x,b-2,'#ffd166','h');set(x,b-3,'#ffd166','h')}set(13,b-2,'#ffd166','h');set(18,b-2,'#ffd166','h');set(13,b,'#ff5c8a','h');set(18,b,'#5ef2c1','h');set(15,b-1,'#8fc2ff','h');set(16,b-1,'#8fc2ff','h')}
 if(H==='propeller'){const b=tp(15);for(let x=10;x<=21;x++){const y=tp(x);for(let k=0;k<3;k++)if(y+k<=b+2)set(x,y+k,k===2?'#ff5c8a':(x<16?'#4f7dff':'#ffd166'),'h')}set(15,b-1,'#9db1dc','h');set(16,b-1,'#9db1dc','h');set(15,b-2,'#9db1dc','h');for(let x=11;x<=20;x++)set(x,b-3,x<15?'#ff5c8a':x>16?'#5ef2c1':'#9db1dc','h')}
 if(H==='bow'){const b=tp(20);const P='#ff5c8a',Q='#ff8fc8';for(const [x,y,c] of [[18,-3],[19,-3],[18,-2],[19,-2,1],[20,-2],[21,-1],[22,-2],[23,-2,1],[24,-3],[25,-3],[24,-2],[25,-2],[18,-1],[19,-1],[24,-1],[25,-1],[20,-1],[23,-1],[22,-1]])set(x,b+y+1,c?Q:P,'h');set(21,b-1,'#ffd166','h');set(22,b-1,'#ffd166','h')}
 if(H==='beanie'){const b=top;for(let y=b;y<=b+3;y++)for(let x=0;x<32;x++)if(inHead(x,y))set(x,y,y===b+3?'#c0284f':x%2?'#e04a78':'#ff5c8a','h');for(let x=11;x<=20;x++)set(x,b-1,x%2?'#e04a78':'#ff5c8a','h');for(let x=13;x<=18;x++)set(x,b-2,'#ff5c8a','h');for(const [x,y] of [[15,b-4],[16,b-4],[14,b-3],[15,b-3],[16,b-3],[17,b-3]])set(x,y,'#ffffff','h')}
 if(H==='cap'){const b=top;for(let y=b;y<=b+2;y++)for(let x=0;x<32;x++)if(inHead(x,y))set(x,y,'#4f7dff','h');for(let x=12;x<=19;x++)set(x,b-1,'#4f7dff','h');for(let x=xl(b+3);x<=xr(b+3)+4;x++)set(x,b+3,'#2a4fd0','h');set(15,b,'#ffd166','h');set(16,b,'#ffd166','h')}
 if(H==='headphones'){for(let x=L0;x<=R0;x++){const y=tp(x)-1;if(y>-3)set(x,y,'#2a2f55','h')}for(let y=top;y<ey-1;y++){set(xl(y)-1,y,'#2a2f55','h');set(xr(y)+1,y,'#2a2f55','h')}const a1=xl(ey),b1=xr(ey);for(let y=ey-1;y<=ey+2;y++){set(a1-2,y,'#ff5c8a','h');set(a1-1,y,'#ff5c8a','h');set(a1,y,'#2a2f55','h');set(b1,y,'#2a2f55','h');set(b1+1,y,'#ff5c8a','h');set(b1+2,y,'#ff5c8a','h')}}
 if(H==='wizard'){const b=top;for(let x=7;x<=24;x++)set(x,b,'#5b3fd0','h');for(let x=8;x<=23;x++)set(x,b+1,'#5b3fd0','h');for(let k=1;k<=8;k++){const hw=Math.max(0,Math.floor((8-k)*.7)),c0=15.5+k/3;for(let x=Math.floor(c0-hw-1);x<=Math.ceil(c0+hw);x++)set(x,b-k,'#8a6cff','h')}set(14,b-2,'#ffd166','h');set(18,b-4,'#ffd166','h');set(16,b-6,'#ffffff','h')}
 if(H==='halo'){const y0=top-4;for(let x=12;x<=19;x++){set(x,y0,'#ffe58a','h');set(x,y0+2,'#ffd166','h')}for(const x of [10,11,20,21])set(x,y0+1,'#ffd166','h')}
 if(H==='flower'){const x0=9,y0=tp(9)-1;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])set(x0+dx,y0+dy,'#ff8fc8','h');set(x0,y0,'#ffd166','h');set(x0+2,y0+1,'#7ee081','h');set(x0+3,y0+1,'#7ee081','h')}
 /* Fahrzeuge */
 if(w.ride==='ufo'){for(let y=25;y<=30;y++)for(let x=2;x<=29;x++){const dx=(x+.5-16)/14,dy=(y+.5-27.5)/3.2;if(dx*dx+dy*dy<=1)set(x,y,y<=26?'#d6def5':y===30?'#6f7fb8':'#a9b6dc','r')}for(let x=5;x<=27;x+=4)set(x,28,['#ff5c8a','#ffd166','#5ef2c1'][x%3],'r');for(let x=7;x<=24;x++)set(x,24,'#8fe8ff','r')}
 if(w.ride==='board'){for(let x=5;x<=26;x++){set(x,29,'#5ddcff','r');set(x,30,'#2a7fbf','r')}set(4,29,'#5ddcff','r');set(27,29,'#5ddcff','r');for(let x=7;x<=24;x+=3)set(x,31,'#ffd166','r')}
 if(w.ride==='cloud'){for(const [x0,y0,r] of [[10,28,3.2],[16,27,3.8],[22,28,3.2],[6,29,2.4],[26,29,2.4]])for(let y=23;y<=31;y++)for(let x=2;x<=30;x++){const dx=x+.5-x0,dy=y+.5-y0;if(dx*dx+dy*dy<=r*r&&y>=25)set(x,y,y>=30?'#c8d3f0':'#ffffff','r')}}
 if(w.ride==='rocket'){for(let x=7;x<=25;x++)for(let y=28;y<=30;y++)set(x,y,y===28?'#ffffff':y===30?'#c8d3f0':'#eef3ff','r');for(const [x,y] of [[26,28],[26,29],[26,30],[27,29],[28,29],[27,28],[27,30]])set(x,y,'#ff5c8a','r');for(const [x,y] of [[7,27],[8,27],[7,31],[8,31],[9,31],[9,27]])set(x,y,'#ff5c8a','r');set(19,29,'#8fe8ff','r');set(20,29,'#8fe8ff','r');for(let y=28;y<=30;y++){set(6,y,'#ffd166','r');set(5,y,y===29?'#ffd166':'#ff9a4d','r')}set(4,29,'#ff9a4d','r');set(3,29,'#ff5c8a','r')}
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
const free=(k,v)=>!LOCKS[k+':'+v];
function random(seed,wear){let s=seed>>>0||1;const r=()=>{s=Math.imul(s^(s>>>15),2246822507)+0x9e3779b9>>>0;return s/4294967296};const p=k=>{const o=PARTS[k].filter(v=>free(k,v));return o[r()*o.length|0]};const n=(k,arr)=>{const o=arr.map((_,i)=>i).filter(i=>free(k,i));return o[r()*o.length|0]};
 const a={col:n('col',COLS),head:p('head'),eyes:p('eyes'),mouth:p('mouth'),ant:p('ant'),acc:n('acc',ACC),cheeks:r()<.6,spots:r()<.3,hair:r()<.55?p('hair'):'none',hcol:n('hcol',HAIR),ecol:r()<.5?0:n('ecol',ECOLS),brows:r()<.5?'none':p('brows'),beard:r()<.8?'none':p('beard'),freckles:r()<.2,pat:r()<.8?'none':p('pat'),top:r()<.5?'none':p('top'),tcol:n('tcol',TCOLS),wear:{cloth:null,head:null,face:null,ride:null}};
 if(wear){for(const slot of ['cloth','head','face','ride'])if(r()<.35){const its=ITEMS.filter(i=>i.slot===slot);a.wear[slot]=its[r()*its.length|0].id}}
 return a}
const name=(it,li)=>it.n[li]||it.n[1];
window.Alien={svg,random,base,name,COLS,ACC,HAIR,ECOLS,TCOLS,PARTS,ITEMS,LOCKS,STAGES:[1,3,6,10]};
})();
