/* Orbitcode – Spielsystem: Sammlung (Raumschiffe, Begleiter, Abzeichen), Duell-Fragen, Mitspieler.
   Texte: [Deutsch, English]. Bedingungen (req) beziehen sich auf echte Lernleistungen. */
(function(){
/* ---------- Pixel-Sprites mit automatischem Umriss ---------- */
function sprite(rows,pal,gray){
 const h=rows.length,w=Math.max(...rows.map(r=>r.length)),N=[w+2,h+2],px=new Map();
 rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'&&pal[ch])px.set((y+1)*N[0]+x+1,pal[ch])}));
 if(gray)for(const [k] of px)px.set(k,'#2a3466');
 const out=[];for(const [k] of px){const x=k%N[0],y=Math.floor(k/N[0]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*N[0]+x+dx;if(!px.has(n))out.push(n)}}
 for(const n of out)px.set(n,gray?'#4a5590':'#0b1030');
 let s='';for(let y=0;y<N[1];y++)for(let x=0;x<N[0];){const c=px.get(y*N[0]+x);if(!c){x++;continue}let e=x;while(e<N[0]&&px.get(y*N[0]+e)===c)e++;s+=`<rect x="${x}" y="${y}" width="${e-x}" height="1" fill="${c}"/>`;x=e}
 return `<svg class="spx" viewBox="0 0 ${N[0]} ${N[1]}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
}
const P=(b,d,l,extra={})=>({B:b,D:d,L:l,W:'#ffffff',G:'#8fe8ff',F:'#ff9a4d',Y:'#ffd166',R:'#ff5c8a',K:'#111428',P:'#ff8fb8',...extra});

const SHIPS={
 scout:[['................','.....BB.........','....BBBB........','FF.BBBBBBBB.....','FYBBBBBGGBBB....','FYBBBBBGGBBBB...','FF.DDBBBBBB.....','....DDDD........','.....DD.........'],P('#cfe6ff','#8fa6d8','#ffffff')],
 comet:[['.........LLL....','YY......LBBBL...','.YYY...LBBGGBL..','..FFYYYBBBGGBB..','.YYY...DBBBBBD..','YY......DBBBD...','.........DDD....'],P('#ff8fc8','#c85a96','#ffd1ea')],
 arrow:[['..DD............','..DBB...........','F.DBBBBB........','FYBBBBBBBGGB....','FYBBBBBBBBBBBBB.','F.DBBBBBBBBD....','..DBB...........','..DD............'],P('#ff6f91','#b83a5c','#ffb3c6')],
 hauler:[['...DDDDDDDD.....','..DBBBBBBBBD....','F.BBRBBRBBBBBG..','FYBBBBBBBBBBBGG.','FYBBBBBBBBBBBGG.','F.BBRBBRBBBBBG..','..DBBBBBBBBD....','...DDDDDDDD.....'],P('#ffd166','#c99a2e','#fff0b8')],
 nebula:[['......GGG.......','.....GGWGG......','....LBBBBBL.....','.LLBBBBBBBBBLL..','LBBYBBYBBYBBYBL.','.DDBBBBBBBBBDD..','....DDDDDDD.....','.....F...F......'],P('#c3a6ff','#8467c9','#e6dbff')],
 duelist:[['..DD............','..DBD...........','...DBBB.........','F..BBBBBBGG.....','FYBBBBBBBBGGB...','F..BBBBBBBB.....','...DBBB.........','..DBD...........','..DD............'],P('#5ef2c1','#2aa883','#c4ffea')],
 cruiser:[['....DDDDD.......','...DBBBBBBD.....','F.DBBBRBBBBBD...','FYBBBBBBBBBBGGB.','FYBBBBBBBBBBGGBB','F.DBBBRBBBBBD...','...DBBBBBBD.....','....DDDDD.......'],P('#8fc2ff','#4f7dbf','#d6e9ff')],
 cup:[['....YYYYYY......','....YWYYYY......','.....YYYY.......','......YY........','...LBBBBBBL.....','.LBBYBBYBBYBL...','LBBBBBBBBBBBBL..','.DDDDDDDDDDDD...'],P('#ffb347','#c47a17','#ffe1a8')],
 mother:[['....DDDDDDDD....','..DDBBBBBBBBDD..','.DBBBGBBBGBBBBD.','DBBBBBBBBBBBBBBD','BYBBYBBYBBYBBYBB','DBBBBBBBBBBBBBBD','.DDBBBBBBBBBBDD.','...DDDDDDDDDD...','....F..F..F.....'],P('#9db1dc','#5a6c9c','#dbe5ff')]
};
const PETS={
 blob:[['....BBBB....','...BLLBBB...','..BLBBBBBB..','..BBKBBKBB..','.BBBBBBBBBB.','.BBBBKKBBBB.','BBBBBBBBBBBB','.DDDDDDDDDD.'],P('#7ee081','#4aa856','#c8ffd0')],
 kitten:[['.B......B...','.BB....BB...','.BBBBBBBB...','BBKBBBBKBB..','BBBBPPBBBB..','.BBBBBBBB.B.','..BBBBBB..B.','..B.BB.B.BB.'],P('#dbe5ff','#9db1dc','#ffffff')],
 pyth:[['.....BBB....','....BKBBB...','....BBBBR...','.......BB...','..BBBBBB....','.BB.........','.BBBBBBBB...','........BB..','..DDDDDDDB..'],P('#ffd166','#4f7dff','#fff0b8',{D:'#4f7dff'})],
 robo:[['.....Y......','.....D......','..DDDDDDD...','..DGGDGGD...','..DDDDDDD...','..DDRRRDD...','...DDDDD....','.DDBBBBBDD..','...BBBBB....','...D...D....'],P('#9db1dc','#c8d3f0','#ffffff')],
 star:[['.....B......','....BBB.....','BBBBBKBKBBBB','.BBBBBBBBBB.','..BBBPPBBB..','..BBB..BBB..','.BB......BB.'],P('#ff9a4d','#c8622a','#ffd1a8')],
 owl:[['.B........B.','.BBBBBBBBBB.','BWWBBBBWWBB.','BWKBBBBWKB..','BBBBYYBBBB..','.BLLLLLLBB..','.BLLLLLLB...','..BBBBBB....','..Y....Y....'],P('#a07a5a','#6d5038','#e8d2b8')],
 jelly:[['...BBBBBB...','..BLLBBBBB..','.BBLBBBBBBB.','.BBKBBBBKBB.','.BBBBBBBBBB.','.B.B.B.B.B..','.B..B.B..B..','..B.B..B.B..'],P('#c3a6ff','#8467c9','#f0e8ff')],
 bugsy:[['....KK......','...K..K.....','..KKKKKK....','.RRKRRKRR...','RRKRRKRRRR..','RKRRKRRKRR..','.RRRKRRRR...','..K.K..K....'],P('#ff5c8a','#b83a5c','#ffb3c6')]
};
const BADGE_ART={skill1:['#5ef2c1','gear'],skill5:['#8fc2ff','gear'],sure3:['#ffd166','check'],review10:['#5ddcff','bolt'],chal1:['#ff9a4d','cup'],first:['#5ef2c1','check'],streak3:['#ff9a4d','flame'],flawless:['#ffd166','star'],polyglot:['#ff8fc8','planet'],hwbuff:['#9fb0ff','bolt'],xp100:['#ffd166','star'],explorer:['#8fc2ff','flag'],pioneer:['#c3a6ff','flag'],legend:['#ffd166','rocket'],duel:['#5ef2c1','cup'],champ:['#ffb347','cup'],rival:['#ff5c8a','bolt'],master:['#7ee081','check'],polymath:['#c3a6ff','planet']};

/* ---------- Sammlung ----------
   req: k = missions | perfect | streak | level | tier | planet | mastered | courses | duels | duelsWon | tourWins | rivalWins | fixed | xp | free */
const COLLECT=[
 {id:'scout',kind:'ship',req:{k:'free'},n:['Späher','Scout','Explorador','Éclaireur','Batedor','Esploratore','Keşif gemisi']},
 {id:'comet',kind:'ship',req:{k:'missions',v:3},n:['Komet','Comet','Cometa','Comète','Cometa','Cometa','Kuyruklu yıldız']},
 {id:'arrow',kind:'ship',req:{k:'planet',v:'html'},n:['Pfeil','Arrow','Flecha','Flèche','Flecha','Freccia','Ok']},
 {id:'hauler',kind:'ship',req:{k:'tier',v:2},n:['Frachter','Hauler','Carguero','Cargo','Cargueiro','Cargo','Yük gemisi']},
 {id:'nebula',kind:'ship',req:{k:'planet',v:'js'},n:['Nebelgleiter','Nebula glider','Planeador nebular','Planeur nébuleux','Planador nebular','Aliante nebulare','Bulutsu süzülücü']},
 {id:'duelist',kind:'ship',req:{k:'duelsWon',v:3},n:['Duell-Jäger','Duel fighter','Caza de duelo','Chasseur de duel','Caça de duelo','Caccia da duello','Düello avcısı']},
 {id:'cruiser',kind:'ship',req:{k:'mastered',v:3},n:['Sternkreuzer','Star cruiser','Crucero estelar','Croiseur stellaire','Cruzador estelar','Incrociatore stellare','Yıldız kruvazörü']},
 {id:'cup',kind:'ship',req:{k:'tourWins',v:1},n:['Pokalschiff','Trophy ship','Nave trofeo','Vaisseau trophée','Nave troféu','Astronave trofeo','Kupa gemisi']},
 {id:'mother',kind:'ship',req:{k:'tier',v:4},n:['Mutterschiff','Mothership','Nave nodriza','Vaisseau-mère','Nave-mãe','Astronave madre','Ana gemi']},
 {id:'blob',kind:'pet',req:{k:'missions',v:1},n:['Glibber','Blobby','Gelatina','Gloubi','Gosminha','Gelatino','Pelte']},
 {id:'kitten',kind:'pet',req:{k:'streak',v:3},n:['Mondkätzchen','Moon kitten','Gatito lunar','Chaton lunaire','Gatinho lunar','Gattino lunare','Ay kedisi']},
 {id:'pyth',kind:'pet',req:{k:'planet',v:'py'},n:['Pixel-Schlange','Pixel snake','Serpiente píxel','Serpent pixel','Cobra pixel','Serpente pixel','Piksel yılan']},
 {id:'robo',kind:'pet',req:{k:'planet',v:'hw'},n:['Robo-Bit','Robo-Bit','Robo-Bit','Robo-Bit','Robo-Bit','Robo-Bit','Robo-Bit']},
 {id:'star',kind:'pet',req:{k:'perfect',v:3},n:['Sternfisch','Starfish','Estrella de mar','Étoile de mer','Estrela-do-mar','Stella marina','Deniz yıldızı']},
 {id:'owl',kind:'pet',req:{k:'level',v:5},n:['Eulo','Owlo','Buhito','Hibou','Corujinha','Gufetto','Baykuşçuk']},
 {id:'jelly',kind:'pet',req:{k:'rivalWins',v:1},n:['Weltraumqualle','Space jelly','Medusa espacial','Méduse spatiale','Água-viva espacial','Medusa spaziale','Uzay denizanası']},
 {id:'bugsy',kind:'pet',req:{k:'fixed',v:5},n:['Käferchen','Bugsy','Bichito','Coccinelle','Besourinho','Coleottero','Böcekçik']},
 {id:'first',kind:'badge',req:{k:'missions',v:1},n:['Erster Start','First launch','Primer despegue','Premier décollage','Primeira decolagem','Primo decollo','İlk kalkış']},
 {id:'streak3',kind:'badge',req:{k:'streak',v:3},n:['Dauerbrenner','On fire','En racha','En feu','Pegando fogo','In fiamme','Alev alev']},
 {id:'flawless',kind:'badge',req:{k:'perfect',v:1},n:['Fehlerfrei','Flawless','Sin errores','Sans faute','Sem erros','Impeccabile','Kusursuz']},
 {id:'xp100',kind:'badge',req:{k:'xp',v:100},n:['100 XP','100 XP','100 XP','100 XP','100 XP','100 XP','100 XP']},
 {id:'master',kind:'badge',req:{k:'mastered',v:1},n:['Planetenmeister','Planet master','Maestro planetario','Maître planétaire','Mestre planetário','Maestro planetario','Gezegen ustası']},
 {id:'polymath',kind:'badge',req:{k:'mastered',v:3},n:['Universalgenie','Polymath','Genio universal','Touche-à-tout','Gênio universal','Genio universale','Çok yönlü dahi']},
 {id:'hwbuff',kind:'badge',req:{k:'planet',v:'hw'},n:['Hardware-Kenner','Hardware buff','Experto en hardware','Pro du matériel','Fera do hardware','Esperto di hardware','Donanım uzmanı']},
 {id:'explorer',kind:'badge',req:{k:'tier',v:2},n:['Entdecker','Explorer','Explorador','Explorateur','Explorador','Esploratore','Kâşif']},
 {id:'pioneer',kind:'badge',req:{k:'tier',v:3},n:['Pionier','Pioneer','Pionero','Pionnier','Pioneiro','Pioniere','Öncü']},
 {id:'legend',kind:'badge',req:{k:'tier',v:4},n:['Hyperraum-Legende','Hyperspace legend','Leyenda del hiperespacio','Légende de l’hyperespace','Lenda do hiperespaço','Leggenda dell’iperspazio','Hiperuzay efsanesi']},
 {id:'duel',kind:'badge',req:{k:'duels',v:1},n:['Erstes Duell','First duel','Primer duelo','Premier duel','Primeiro duelo','Primo duello','İlk düello']},
 {id:'rival',kind:'badge',req:{k:'rivalWins',v:1},n:['Rivale besiegt','Rival beaten','Rival vencido','Rival battu','Rival derrotado','Rivale battuto','Rakip yenildi']},
 {id:'champ',kind:'badge',req:{k:'tourWins',v:1},n:['Turniersieger','Tournament champion','Campeón del torneo','Champion du tournoi','Campeão do torneio','Campione del torneo','Turnuva şampiyonu']},
 {id:'skill1',kind:'badge',req:{k:'skBasic',v:1},n:['Erste Fähigkeit','First skill','Primera habilidad','Première compétence','Primeira habilidade','Prima abilità','İlk beceri']},
 {id:'skill5',kind:'badge',req:{k:'skBasic',v:5},n:['Vielseitig','All-rounder','Polivalente','Polyvalent','Versátil','Versatile','Çok yönlü']},
 {id:'sure3',kind:'badge',req:{k:'skMaster',v:3},n:['Sattelfest','Rock solid','A prueba de todo','Solide comme un roc','Firme como rocha','Solido come una roccia','Kaya gibi sağlam']},
 {id:'review10',kind:'badge',req:{k:'reviews',v:10},n:['Gedächtnisprofi','Memory pro','Memoria de acero','Pro de la mémoire','Memória de aço','Memoria di ferro','Hafıza ustası']},
 {id:'chal1',kind:'badge',req:{k:'chal',v:1},n:['Herausforderer','Challenger','Retador','Challenger','Desafiante','Sfidante','Meydan okuyan']},
 {id:'crown',kind:'acc',req:{k:'tourWins',v:1},n:['Krone','Crown']},
 {id:'cape',kind:'acc',req:{k:'mastered',v:2},n:['Heldenumhang','Hero cape']},
 {id:'headphones',kind:'acc',req:{k:'missions',v:5},n:['Kopfhörer','Headphones']},
 {id:'labcoat',kind:'acc',req:{k:'planet',v:'hw'},n:['Laborkittel','Lab coat']},
 {id:'wizard',kind:'acc',req:{k:'planet',v:'py'},n:['Zauberhut','Wizard hat']},
 {id:'halo',kind:'acc',req:{k:'perfect',v:10},n:['Heiligenschein','Halo']},
 {id:'visor',kind:'acc',req:{k:'fixed',v:10},n:['Cyber-Visier','Cyber visor']},
 {id:'rocket',kind:'acc',req:{k:'tier',v:3},n:['Rakete','Rocket']}
];
/* Namen: [de, en, es, fr, pt, it, tr] in der Reihenfolge von window.UI_LANGS */
/* Exploration: Belohnung für das Meistern eines Planeten */
const PLANET_REWARD={py:'pyth',html:'arrow',hw:'robo',js:'nebula'};

/* ---------- Duell-Fragen ----------
   ty: complete | bug | output | sql | logic,  lv: 1–3,  w: Verständnis-Check (Antwort 0 ist richtig, wird gemischt) */
const DUEL=[
 {ty:'output',lv:1,q:['Was gibt der Code aus?','What does the code print?'],code:'x = 5\nx = x + 3\nprint(x)',o:['5','8','53','x + 3'],a:1,e:['x wird auf 5 + 3 gesetzt, also 8.','x is set to 5 + 3, so 8.'],w:{q:['Warum 8?','Why 8?'],o:[['x bekommt den neuen Wert 5 + 3','x gets the new value 5 + 3'],['print rechnet von selbst','print does the maths by itself']]}},
 {ty:'complete',lv:1,q:['Hänge "Linus" an die Liste an.','Append "Linus" to the list.'],code:'const crew = ["Ada"];\ncrew.___("Linus");',o:['push','add','append','insert'],a:0,e:['In JavaScript hängt push() ans Ende an.','In JavaScript, push() adds to the end.'],w:{q:['Was macht push?','What does push do?'],o:[['Hängt ans Ende an','Adds to the end'],['Ersetzt das erste Element','Replaces the first item']]}},
 {ty:'bug',lv:1,q:['Wo ist der Fehler?','Where is the bug?'],code:'for i in range(3)\n    print(i)',o:[['Nach range(3) fehlt der Doppelpunkt','The colon after range(3) is missing'],['range braucht zwei Zahlen','range needs two numbers'],['print muss großgeschrieben werden','print must be capitalized'],['Kein Fehler','No bug']],a:0,e:['Schleifen-Köpfe enden in Python mit einem Doppelpunkt.','Loop headers in Python end with a colon.'],w:{q:['Wofür steht der Doppelpunkt?','What is the colon for?'],o:[['Er leitet einen eingerückten Block ein','It starts an indented block'],['Er beendet das Programm','It ends the program']]}},
 {ty:'sql',lv:1,q:['Was liefert die Abfrage?','What does the query return?'],code:'SELECT name FROM crew\nWHERE age > 30;',o:[['Namen aller Crewmitglieder über 30','Names of all crew over 30'],['Alle Spalten der Crew','All columns of crew'],['Die Anzahl der Crew','The crew count'],['Namen aller unter 30','Names of everyone under 30']],a:0,e:['SELECT name wählt die Spalte, WHERE filtert die Zeilen.','SELECT name picks the column, WHERE filters the rows.'],w:{q:['Was macht WHERE?','What does WHERE do?'],o:[['Es filtert Zeilen','It filters rows'],['Es sortiert Zeilen','It sorts rows']]}},
 {ty:'logic',lv:1,q:['Ein Roboter startet bei 2 und verdoppelt 3-mal. Wo landet er?','A robot starts at 2 and doubles 3 times. Where does it end?'],o:['6','8','16','12'],a:2,e:['2 → 4 → 8 → 16.','2 → 4 → 8 → 16.'],w:{q:['Wie rechnet man das kurz?','What is the short way?'],o:['2 · 2³','2 + 3 · 2']}},
 {ty:'logic',lv:1,q:['Was ergibt der Ausdruck?','What does the expression give?'],code:'true OR false',o:['true','false','null',['Fehler','Error']],a:0,e:['OR ist true, sobald eine Seite true ist.','OR is true as soon as one side is true.'],w:{q:['Wann ist OR true?','When is OR true?'],o:[['Wenn mindestens eine Seite true ist','When at least one side is true'],['Nur wenn beide Seiten true sind','Only when both sides are true']]}},
 {ty:'output',lv:2,q:['Was gibt der Code aus?','What does the code print?'],code:'console.log([1, 2, 3].map(n => n * 2).length)',o:['3','6','[2, 4, 6]','12'],a:0,e:['map liefert [2, 4, 6], das sind 3 Elemente.','map returns [2, 4, 6], which has 3 items.'],w:{q:['Warum 3?','Why 3?'],o:[['map ändert die Länge nicht','map keeps the length'],['length zählt die Summe','length counts the sum']]}},
 {ty:'bug',lv:2,q:['Warum wird undefined ausgegeben?','Why is undefined printed?'],code:'function sum(a, b) {\n  a + b;\n}\nconsole.log(sum(2, 3));',o:[['Es fehlt return','return is missing'],['a und b sind Strings','a and b are strings'],['console.log ist falsch','console.log is wrong'],['sum muss async sein','sum must be async']],a:0,e:['Ohne return gibt eine Funktion undefined zurück.','Without return a function gives back undefined.'],w:{q:['Was liefert eine Funktion ohne return?','What does a function without return give back?'],o:['undefined','0']}},
 {ty:'sql',lv:2,q:['Was zeigt das Ergebnis?','What does the result show?'],code:'SELECT planet, COUNT(*)\nFROM crew\nGROUP BY planet;',o:[['Wie viele Crewmitglieder pro Planet','How many crew per planet'],['Alle Planeten doppelt','Every planet twice'],['Nur den größten Planeten','Only the biggest planet'],['Einen Fehler','An error']],a:0,e:['GROUP BY bildet eine Gruppe pro Planet, COUNT zählt sie.','GROUP BY makes one group per planet, COUNT counts it.'],w:{q:['Was macht GROUP BY?','What does GROUP BY do?'],o:[['Es bildet Gruppen gleicher Werte','It groups equal values'],['Es sortiert alphabetisch','It sorts alphabetically']]}},
 {ty:'complete',lv:2,q:['Lies das Alter von Linus, sonst 0.','Read Linus\'s age, otherwise 0.'],code:'ages = {"Ada": 36}\nprint(ages.___("Linus", 0))',o:['get','find','read','fetch'],a:0,e:['dict.get() liefert einen Standardwert, wenn der Schlüssel fehlt.','dict.get() returns a default when the key is missing.'],w:{q:['Warum get statt ages["Linus"]?','Why get instead of ages["Linus"]?'],o:[['get liefert einen Standardwert statt eines Fehlers','get gives a default instead of an error'],['get ist nur schneller','get is just faster']]}},
 {ty:'logic',lv:2,q:['Wie viel ist 0b1010 im Dezimalsystem?','What is 0b1010 in decimal?'],o:['8','10','12','1010'],a:1,e:['1·8 + 0·4 + 1·2 + 0·1 = 10.','1·8 + 0·4 + 1·2 + 0·1 = 10.'],w:{q:['Welche Stellen zählen?','Which places count?'],o:['8 + 2','8 + 4']}},
 {ty:'output',lv:2,q:['Was gibt der Code aus?','What does the code print?'],code:'String s = "Orbit";\nSystem.out.println(s.length());',o:['4','5','6','Orbit'],a:1,e:['"Orbit" hat 5 Zeichen.','"Orbit" has 5 characters.'],w:{q:['Was zählt length()?','What does length() count?'],o:[['Die Zeichen im String','The characters in the string'],['Die Wörter im String','The words in the string']]}},
 {ty:'output',lv:3,q:['In welcher Reihenfolge erscheint die Ausgabe?','In which order does the output appear?'],code:'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',o:['A B C','A C B','B A C','C A B'],a:1,e:['Der Callback von setTimeout läuft erst, wenn der aktuelle Code fertig ist.','The setTimeout callback only runs once the current code is done.'],w:{q:['Warum kommt B zuletzt?','Why does B come last?'],o:[['Callbacks laufen erst nach dem aktuellen Code','Callbacks run after the current code'],['0 ms bedeutet eigentlich 1 Sekunde','0 ms really means 1 second']]}},
 {ty:'bug',lv:3,q:['Wo ist der Fehler?','Where is the bug?'],code:'int a[3] = {1, 2, 3};\nfor (int i = 0; i <= 3; i++)\n    printf("%d", a[i]);',o:[['i <= 3 liest über das Array hinaus','i <= 3 reads past the array'],['printf braucht \\n','printf needs \\n'],['Arrays starten bei 1','Arrays start at 1'],['Kein Fehler','No bug']],a:0,e:['Gültige Indizes sind 0 bis 2. a[3] ist undefiniertes Verhalten.','Valid indexes are 0 to 2. a[3] is undefined behavior.'],w:{q:['Welcher Index ist der letzte?','Which index is the last?'],o:['2','3']}},
 {ty:'sql',lv:3,q:['Was passiert mit Crew ohne Schiff?','What happens to crew without a ship?'],code:'SELECT c.name, s.model\nFROM crew c\nLEFT JOIN ships s ON s.id = c.ship_id;',o:[['Sie erscheint mit NULL bei model','They appear with NULL as model'],['Sie fehlt im Ergebnis','They are missing'],['Die Abfrage bricht ab','The query fails'],['Sie bekommt ein zufälliges Schiff','They get a random ship']],a:0,e:['LEFT JOIN behält alle Zeilen der linken Tabelle und füllt Lücken mit NULL.','LEFT JOIN keeps every row of the left table and fills gaps with NULL.'],w:{q:['Was unterscheidet LEFT JOIN von JOIN?','How does LEFT JOIN differ from JOIN?'],o:[['LEFT JOIN behält alle Zeilen links','LEFT JOIN keeps all left rows'],['LEFT JOIN sortiert nach links','LEFT JOIN sorts to the left']]}},
 {ty:'logic',lv:3,q:['Binäre Suche in 1024 sortierten Zahlen: Wie viele Schritte braucht sie höchstens etwa?','Binary search in 1024 sorted numbers: about how many steps at most?'],o:['10','100','512','1024'],a:0,e:['Jeder Schritt halbiert den Bereich: 2¹⁰ = 1024.','Each step halves the range: 2¹⁰ = 1024.'],w:{q:['Warum so wenige?','Why so few?'],o:[['Jeder Schritt halbiert den Suchbereich','Each step halves the search range'],['Sie prüft 100 Zahlen gleichzeitig','It checks 100 numbers at once']]}},
 {ty:'complete',lv:3,q:['Vervollständige die Rekursion.','Complete the recursion.'],code:'def fact(n):\n    if n == 0:\n        return 1\n    return n * ___(n - 1)',o:['fact','n','return','factorial'],a:0,e:['Die Funktion ruft sich selbst mit n - 1 auf.','The function calls itself with n - 1.'],w:{q:['Was verhindert eine Endlos-Rekursion?','What stops endless recursion?'],o:[['Der Fall n == 0','The case n == 0'],['Das Multiplizieren','The multiplication']]}},
 {ty:'output',lv:3,q:['Was gibt der Code aus?','What does the code print?'],code:'a = [1, 2]\nb = a\nb.append(3)\nprint(a)',o:['[1, 2]','[1, 2, 3]','[3]',['Fehler','Error']],a:1,e:['b = a kopiert nicht, beide Namen zeigen auf dieselbe Liste.','b = a does not copy, both names point to the same list.'],w:{q:['Warum ändert sich a?','Why does a change?'],o:[['a und b zeigen auf dieselbe Liste','a and b point to the same list'],['append ändert alle Listen','append changes every list']]}}
];
const BOTS=['Nova','Kepler','Vega','Orion','Lyra','Sirius','Atlas','Juno','Rigel','Mira','Castor','Quasar','Pixel','Luna','Comet','Astra'];
const FRIENDS=[['Mika',3],['Sam',6],['Alex',2]];
window.GAME={sprite,SHIPS,PETS,BADGE_ART,COLLECT,PLANET_REWARD,DUEL,BOTS,FRIENDS};
})();
