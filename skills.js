/* Orbitcode – Fähigkeiten (Skill-Baum) und Lerngedächtnis.
   SKILLS: sprachübergreifende Programmierfähigkeiten mit Voraussetzungen (need) und Position im Baum (r = Reihe, x = Spalte 0–4).
   MAP: welche Lektion (Kurs:Index) welche Fähigkeit trainiert.
   Namen: [de, en, es, fr, pt, it, tr] in der Reihenfolge von window.UI_LANGS. */
(function(){
const SKILLS=[
 {id:'fund',r:0,x:2,need:[],ic:'astro',n:['Grundlagen','Programming fundamentals','Fundamentos','Bases de la programmation','Fundamentos','Fondamenti','Programlama temelleri']},
 {id:'vars',r:1,x:1,need:['fund'],ic:'bolt',n:['Variablen & Datentypen','Variables & data types','Variables y tipos','Variables et types','Variáveis e tipos','Variabili e tipi','Değişkenler ve veri tipleri']},
 {id:'machine',r:1,x:3,need:['fund'],ic:'gear',n:['Computer & Speicher','Computers & memory','Ordenador y memoria','Ordinateur et mémoire','Computador e memória','Computer e memoria','Bilgisayar ve bellek']},
 {id:'web',r:1,x:4,need:['fund'],ic:'planet',n:['Webseiten','Web pages','Páginas web','Pages web','Páginas web','Pagine web','Web sayfaları']},
 {id:'think',r:1,x:0,need:['fund'],ic:'star',n:['Problemlösen & Algorithmen-Denken','Problem solving & algorithmic thinking','Resolución de problemas y pensamiento algorítmico','Résolution de problèmes et pensée algorithmique','Resolução de problemas e pensamento algorítmico','Problem solving e pensiero algoritmico','Problem çözme ve algoritmik düşünme']},
 {id:'tools',r:1,x:2,need:['fund'],ic:'gear',n:['Werkzeuge & Terminal','Tools & terminal','Herramientas y terminal','Outils et terminal','Ferramentas e terminal','Strumenti e terminale','Araçlar ve terminal']},
 {id:'cond',r:2,x:0,need:['vars'],ic:'flag',n:['Bedingungen','Conditions','Condiciones','Conditions','Condições','Condizioni','Koşullar']},
 {id:'text',r:2,x:3,need:['vars'],ic:'star',n:['Texte & Strings','Text & strings','Texto y strings','Texte et chaînes','Texto e strings','Testo e stringhe','Metin ve string']},
 {id:'loops',r:3,x:0,need:['cond'],ic:'flame',n:['Schleifen','Loops','Bucles','Boucles','Laços','Cicli','Döngüler']},
 {id:'coll',r:3,x:2,need:['loops','vars'],ic:'gem',n:['Listen & Arrays','Lists & arrays','Listas y arrays','Listes et tableaux','Listas e arrays','Liste e array','Listeler ve diziler']},
 {id:'func',r:4,x:1,need:['loops'],ic:'bolt',n:['Funktionen','Functions','Funciones','Fonctions','Funções','Funzioni','Fonksiyonlar']},
 {id:'ds',r:4,x:3,need:['coll'],ic:'gem',n:['Datenstrukturen','Data structures','Estructuras de datos','Structures de données','Estruturas de dados','Strutture dati','Veri yapıları']},
 {id:'data',r:4,x:4,need:['ds'],ic:'gear',n:['Datenbanken & SQL','Databases & SQL','Bases de datos y SQL','Bases de données et SQL','Bancos de dados e SQL','Database e SQL','Veritabanları ve SQL']},
 {id:'errors',r:5,x:0,need:['func'],ic:'cross',n:['Fehler & Debugging','Errors & debugging','Errores y depuración','Erreurs et débogage','Erros e depuração','Errori e debug','Hatalar ve hata ayıklama']},
 {id:'algo',r:5,x:2,need:['func','coll'],ic:'star',n:['Algorithmen','Algorithms','Algoritmos','Algorithmes','Algoritmos','Algoritmi','Algoritmalar']},
 {id:'oop',r:5,x:3,need:['func'],ic:'astro',n:['Objekte & Klassen','Objects & classes','Objetos y clases','Objets et classes','Objetos e classes','Oggetti e classi','Nesneler ve sınıflar']},
 {id:'adv',r:6,x:2,need:['algo','oop','errors'],ic:'flag',n:['Fortgeschrittenes Programmieren','Advanced programming','Programación avanzada','Programmation avancée','Programação avançada','Programmazione avanzata','İleri programlama']}
];
const MAP={
 py:['fund','vars','vars','vars','cond','cond','cond','cond','loops','loops','loops','loops','coll','coll','coll','algo','text','text','text','text','func','func','func','func','ds','ds','ds','adv','errors','oop','oop','algo','tools','tools','tools','ds','data','data','data','data','func','func','algo','errors','oop','oop','oop','oop'],
 js:['vars','text','cond','loops','func','func','coll','coll','coll','web','web','adv'],ts:['vars','oop','adv'],java:['fund','oop','coll'],go:['vars','errors','adv'],rs:['vars','machine','cond'],
 c:['fund','machine','machine'],sql:['data','data','data','data','data','data','data','data','data','data','think','data'],hw:['machine','machine','machine','machine','fund','fund','machine','machine','machine','cond','think','think','think','think','tools','tools'],html:['web','web','web','web','data','web','web','web','web','web','web','web'],
 css:['web','web','web','web','web','web','web','web','web','web','web','web'],
 digfund:['machine','machine','machine','machine','text','machine','cond','cond','think','machine','cond','machine'],
 git:['tools','tools','tools','tools','tools','think','tools','tools','tools','errors','tools','tools'],
 algo:['algo','algo','algo','algo','algo','algo','ds','ds','ds','ds','ds','algo'],
 secfund:['think','think','think','tools','tools','tools','tools','web','tools','errors','web','tools'],
 cs:['vars','oop','adv'],scala:['vars','func','oop'],cpp:['vars','coll','machine']
};
/* Abstände der Wiederholung in Tagen je Gedächtnisstufe (Leitner-System) */
const INT=[0,1,3,7,16,35];
const STR=[0,.35,.6,.8,.92,1];
window.SKILLS={SKILLS,MAP,INT,STR,name:(s,li)=>s.n[li]||s.n[1]};
})();
