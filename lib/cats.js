/* Orbitcode – Code Library: Kategorien und Datenmodell.
   Ein Begriff: {id, cat, sub, lv (1 Beginner, 2 Intermediate, 3 Advanced), en, de, syn:[Synonyme], ab:[Abkürzungen],
   def:[de,en], exp:[de,en], ex:[de,en], code?, app:[de,en], vs?:[de,en] (Abgrenzung), rel:[ids],
   kw:[de,en] (Schlüsselkonzepte für Active Recall: Gruppen mit ';' getrennt, Alternativen mit '|'),
   pr:[de,en] (Praxis-Situation, deren Antwort dieser Begriff ist), prc? (Code zur Praxis-Situation)}.
   Neue Begriffe: LIB.add([...]) in einer eigenen Datei lib/<kategorie>.js. Doppelte ids werden abgewiesen. */
(function(){
const C=(id,col,ic,n,sub)=>({id,col,ic,n,sub:sub.map(([i,de,en])=>({id:i,n:[de,en]}))});
const LIB=window.LIB={cats:[
 C('prog','#ffd166','{ }',['Programmierung','Programming'],[
  ['fund','Grundlagen der Programmierung','Programming Fundamentals'],['vars','Variablen und Datentypen','Variables and Data Types'],['ops','Operatoren und Ausdrücke','Operators and Expressions'],
  ['cond','Bedingungen','Conditional Statements'],['loops','Schleifen und Iteration','Loops and Iterations'],['func','Funktionen und Methoden','Functions and Methods'],
  ['oop','Objektorientierung','Object-Oriented Programming'],['class','Klassen und Objekte','Classes and Objects'],['inh','Vererbung und Polymorphie','Inheritance and Polymorphism'],
  ['ds','Datenstrukturen','Data Structures'],['algo','Algorithmen','Algorithms'],['rec','Rekursion','Recursion'],['err','Fehlerbehandlung','Error Handling'],['debug','Debugging','Debugging'],
  ['para','Programmierparadigmen','Programming Paradigms'],['comp','Compiler und Interpreter','Compilers and Interpreters'],['syn','Syntax und Semantik','Syntax and Semantics']]),
 C('cs','#8fc2ff','01',['Informatik','Computer Science'],[
  ['fund','Grundlagen der Informatik','Computer Science Fundamentals'],['ct','Computational Thinking','Computational Thinking'],['bool','Boolesche Logik','Boolean Logic'],
  ['num','Binär- und Zahlensysteme','Binary and Number Systems'],['repr','Datendarstellung','Data Representation'],['cplx','Algorithmen und Komplexität','Algorithms and Complexity'],
  ['bigo','O-Notation','Big O Notation'],['auto','Automatentheorie','Automata Theory'],['os','Betriebssysteme','Operating Systems'],['mem','Speicherverwaltung','Memory Management'],
  ['proc','Prozesse und Threads','Processes and Threads'],['arch','Rechnerarchitektur','Computer Architecture']]),
 C('hw','#ff9a4d','▣',['Hardware','Hardware'],[
  ['cpu','CPU und GPU','CPU and GPU'],['ram','RAM und ROM','RAM and ROM'],['board','Mainboards','Motherboards'],['store','Speichermedien','Storage Devices'],
  ['io','Ein- und Ausgabegeräte','Input and Output Devices'],['bus','Busse und Schnittstellen','Buses and Interfaces'],['cache','Register und Cache','Registers and Cache'],
  ['circ','Digitale Schaltungen','Digital Circuits'],['gate','Logikgatter','Logic Gates'],['emb','Eingebettete Systeme','Embedded Systems']]),
 C('sw','#5ef2c1','</>',['Software','Software'],[
  ['sys','Systemsoftware','System Software'],['appsw','Anwendungssoftware','Application Software'],['os','Betriebssysteme','Operating Systems'],['sdlc','Softwareentwicklungszyklus','Software Development Lifecycle'],
  ['vcs','Versionsverwaltung','Version Control'],['git','Git und GitHub','Git and GitHub'],['api','APIs','APIs'],['lib','Bibliotheken und Frameworks','Libraries and Frameworks'],
  ['arch','Softwarearchitektur','Software Architecture'],['test','Testen','Testing']]),
 C('db','#e8a15d','⛁',['Datenbanken','Databases'],[
  ['fund','Grundlagen','Database Fundamentals'],['rel','Relationale Datenbanken','Relational Databases'],['tab','Tabellen und Beziehungen','Tables and Relations'],
  ['keys','Primär- und Fremdschlüssel','Primary Keys and Foreign Keys'],['sql','SQL','SQL'],['crud','CRUD-Operationen','CRUD Operations'],['join','Joins','Joins'],
  ['norm','Normalisierung','Database Normalization'],['idx','Indizes','Indexes'],['tx','Transaktionen','Transactions'],['nosql','NoSQL','NoSQL'],['dbms','Datenbankmanagementsysteme','Database Management Systems']]),
 C('net','#4fd1c5','⇄',['Netzwerke','Networks'],[
  ['fund','Grundlagen','Network Fundamentals'],['ip','IP-Adressen','IP Addresses'],['v46','IPv4 und IPv6','IPv4 and IPv6'],['dns','DNS','DNS'],['dhcp','DHCP','DHCP'],
  ['tcp','TCP und UDP','TCP and UDP'],['http','HTTP und HTTPS','HTTP and HTTPS'],['route','Router und Switches','Routers and Switches'],['lan','LAN und WAN','LAN and WAN'],
  ['proto','Netzwerkprotokolle','Network Protocols'],['cs','Client-Server-Architektur','Client-Server Architecture']]),
 C('sec','#ff5c8a','⛨',['Cybersecurity','Cybersecurity'],[
  ['fund','Grundlagen','Security Fundamentals'],['auth','Authentifizierung und Autorisierung','Authentication and Authorization'],['enc','Ver- und Entschlüsselung','Encryption and Decryption'],
  ['hash','Hashing','Hashing'],['sig','Digitale Signaturen','Digital Signatures'],['fw','Firewalls','Firewalls'],['mal','Malware','Malware'],['phish','Phishing','Phishing'],
  ['vuln','Schwachstellen','Vulnerabilities'],['code','Sicheres Programmieren','Secure Coding'],['netsec','Netzwerksicherheit','Network Security'],['priv','Datenschutz','Privacy and Data Protection']]),
 C('ai','#c3a6ff','◈',['Künstliche Intelligenz','Artificial Intelligence'],[
  ['fund','Grundlagen','AI Fundamentals'],['ml','Maschinelles Lernen','Machine Learning'],['dl','Deep Learning','Deep Learning'],['nn','Neuronale Netze','Neural Networks'],
  ['train','Training und Inferenz','Training and Inference'],['sup','Überwachtes Lernen','Supervised Learning'],['unsup','Unüberwachtes Lernen','Unsupervised Learning'],
  ['rl','Bestärkendes Lernen','Reinforcement Learning'],['nlp','Sprachverarbeitung','Natural Language Processing'],['llm','Große Sprachmodelle','Large Language Models'],
  ['cv','Computer Vision','Computer Vision'],['eval','Modellbewertung','Model Evaluation']]),
 C('math','#a3e635','∑',['Mathematik','Mathematics'],[
  ['alg','Algebra','Algebra'],['func','Funktionen','Functions'],['sets','Mengen','Sets'],['logic','Logik','Logic'],['prob','Wahrscheinlichkeit','Probability'],
  ['stat','Statistik','Statistics'],['lin','Lineare Algebra','Linear Algebra'],['vec','Vektoren und Matrizen','Vectors and Matrices'],['disc','Diskrete Mathematik','Discrete Mathematics'],
  ['comb','Kombinatorik','Combinatorics'],['graph','Graphentheorie','Graph Theory']])
],terms:[],byId:Object.create(null),dupes:[]};
LIB.add=function(cat,list){for(const x of list){if(LIB.byId[x.id]){LIB.dupes.push(x.id);continue}x.cat=cat;LIB.terms.push(x);LIB.byId[x.id]=x}};
LIB.cat=id=>LIB.cats.find(c=>c.id===id);
})();
