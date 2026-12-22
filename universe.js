/* Orbitcode – Universum: 8 Galaxien → Sonnensysteme → Planeten → Kurse.
   Texte als [de,en,es,fr,pt,it,tr] (Reihenfolge von UI_LANGS), reine Eigennamen als String.
   Planet: {id, n, c: Kurs-ID (wenn es Lerninhalt gibt), link: Kurs-ID aus einer anderen Galaxie, t: Stufe 1–4, s: Bauplan fürs Bild}.
   Planeten ohne c/link sind geplant und werden als „in Planung“ gezeigt, nie als leere Kurse.
   Zugang für spätere Abos: access(planet) → 'explorer' | 'pro' | 'professional' (nur vorbereitet, nichts ist gesperrt). */
(function(){
const G=[
{id:'prog',ic:'⌁',n:['Programmieren','Programming','Programación','Programmation','Programação','Programmazione','Programlama'],
 d:['Programmiersprachen und Softwareentwicklung','Programming languages and software development','Lenguajes de programación y desarrollo de software','Langages de programmation et développement logiciel','Linguagens de programação e desenvolvimento de software','Linguaggi di programmazione e sviluppo software','Programlama dilleri ve yazılım geliştirme'],
 pal:{c:['#ffd166','#e0a040','#ff9a4d','#fff1b8','#c97a2a','#ffb347'],glow:'#ffc857'},style:'dunes',arms:2,tw:5.2,
 sys:[
  {n:['Einstieg & Skripte','Getting started & scripting','Primeros pasos y scripts','Débuter et scripts','Primeiros passos e scripts','Primi passi e script','Başlangıç ve betikler'],p:[
   {id:'py',n:'Python',c:'py',t:1,s:{b:0,a:2,a2:3,size:'l',atmo:1,cr:3}},
   {id:'js',n:'JavaScript',c:'js',t:2,s:{b:5,a:0,a2:3,size:'m',ring:'thin',k:2}},
   {id:'ruby',n:'Ruby',t:2,s:{b:2,a:4,a2:3,size:'s',lava:1,k:.5}},
   {id:'php',n:'PHP',t:2,s:{b:1,a:5,a2:3,size:'m',flat:1,k:1.5}},
   {id:'r',n:'R',t:2,s:{b:3,a:4,a2:2,size:'s',moon:1,cr:4}}]},
  {n:['Systemnah','Close to the machine','Cerca de la máquina','Proche de la machine','Perto da máquina','Vicino alla macchina','Makineye yakın'],p:[
   {id:'c',n:'C',c:'c',t:4,s:{b:4,a:0,a2:3,size:'m',cr:5,k:.6}},
   {id:'cpp',n:'C++',c:'cpp',t:4,s:{b:4,a:2,a2:3,size:'l',ring:'double',k:1.2}},
   {id:'rs',n:'Rust',c:'rs',t:4,s:{b:2,a:4,a2:0,size:'m',lava:1,cr:2,k:.8}},
   {id:'go',n:'Go',c:'go',t:2,s:{b:0,a:5,a2:3,size:'s',ring:'thin',k:2.4}}]},
  {n:['JVM & .NET','JVM & .NET','JVM y .NET','JVM et .NET','JVM e .NET','JVM e .NET','JVM ve .NET'],p:[
   {id:'java',n:'Java',c:'java',t:3,s:{b:2,a:0,a2:3,size:'l',atmo:2,k:1}},
   {id:'kotlin',n:'Kotlin',t:3,s:{b:5,a:2,a2:3,size:'m',ring:'tilt',k:1.8}},
   {id:'scala',n:'Scala',c:'scala',t:3,s:{b:2,a:3,a2:0,size:'m',lava:1,flat:1,k:2}},
   {id:'cs',n:'C#',c:'cs',t:3,s:{b:1,a:3,a2:0,size:'m',ring:'wide',k:1}}]},
  {n:['Typen & Apps','Types & apps','Tipos y apps','Types et applis','Tipos e apps','Tipi e app','Tipler ve uygulamalar'],p:[
   {id:'ts',n:'TypeScript',c:'ts',t:3,s:{b:1,a:0,a2:3,size:'m',atmo:1,moon:1,k:1.4}},
   {id:'swift',n:'Swift',t:3,s:{b:2,a:3,a2:5,size:'s',ring:'tilt',k:3}}]}]},
{id:'web',n:['Webentwicklung','Web development','Desarrollo web','Développement web','Desenvolvimento web','Sviluppo web','Web geliştirme'],
 d:['Webseiten und Webanwendungen','Websites and web applications','Sitios y aplicaciones web','Sites et applications web','Sites e aplicações web','Siti e applicazioni web','Web siteleri ve web uygulamaları'],
 pal:{c:['#22d3ee','#1a8fb8','#3ef0e0','#c9fbff','#2b7fff','#5ef2c1'],glow:'#3ef0e0'},style:'grid',arms:3,tw:3.6,
 sys:[
  {n:['Frontend','Frontend','Frontend','Frontend','Frontend','Frontend','Ön yüz'],p:[
   {id:'html',n:'HTML',c:'html',t:1,s:{b:0,a:3,size:'l',g:6,atmo:1}},
   {id:'css',n:'CSS',c:'css',t:1,s:{b:4,a:2,size:'m',g:4,dots:1,ring:'thin'}},
   {id:'jsweb',n:['JavaScript im Browser','JavaScript for the web','JavaScript para la web','JavaScript pour le web','JavaScript para a web','JavaScript per il web','Web için JavaScript'],t:2,s:{b:5,a:4,size:'m',g:5,moon:1}},
   {id:'tsweb',n:'TypeScript',link:'ts',t:3,s:{b:4,a:3,size:'s',g:3,dots:1}},
   {id:'react',n:'React',t:3,s:{b:2,a:3,size:'m',g:7,ring:'double'}}]},
  {n:['Backend','Backend','Backend','Backend','Backend','Backend','Arka uç'],p:[
   {id:'backend',n:['Backend-Entwicklung','Backend development','Desarrollo backend','Développement backend','Desenvolvimento backend','Sviluppo backend','Arka uç geliştirme'],t:3,s:{b:1,a:2,size:'l',g:8,flat:1}},
   {id:'node',n:'Node.js',t:3,s:{b:5,a:1,size:'m',g:5,ring:'tilt'}},
   {id:'webapi',n:['Web-APIs','Web APIs','APIs web','API web','APIs web','API web','Web API’leri'],t:3,s:{b:0,a:4,size:'s',g:4,atmo:2}}]},
  {n:['Full-Stack','Full stack','Full stack','Full stack','Full stack','Full stack','Full stack'],p:[
   {id:'fullstack',n:['Full-Stack-Entwicklung','Full-stack development','Desarrollo full stack','Développement full stack','Desenvolvimento full stack','Sviluppo full stack','Full stack geliştirme'],t:4,s:{b:4,a:5,size:'l',g:6,ring:'wide',moon:1}}]}]},
{id:'data',n:['Daten & KI','Data & AI','Datos e IA','Données et IA','Dados e IA','Dati e IA','Veri ve YZ'],
 d:['Data Science, Machine Learning und künstliche Intelligenz','Data science, machine learning and artificial intelligence','Ciencia de datos, aprendizaje automático e inteligencia artificial','Science des données, apprentissage automatique et intelligence artificielle','Ciência de dados, aprendizado de máquina e inteligência artificial','Data science, machine learning e intelligenza artificiale','Veri bilimi, makine öğrenmesi ve yapay zekâ'],
 pal:{c:['#8f5bff','#5a2fb0','#e25bff','#f3d6ff','#c3a6ff','#ff6fd8'],glow:'#d07cff'},style:'neural',arms:4,tw:4.4,
 sys:[
  {n:['Daten verstehen','Understanding data','Entender los datos','Comprendre les données','Entender os dados','Capire i dati','Veriyi anlamak'],p:[
   {id:'dsf',n:['Data-Science-Grundlagen','Data science fundamentals','Fundamentos de ciencia de datos','Bases de la data science','Fundamentos de ciência de dados','Fondamenti di data science','Veri bilimi temelleri'],t:1,s:{b:0,a:2,a2:3,size:'l',atmo:1,n:2}},
   {id:'stats',n:['Statistik','Statistics','Estadística','Statistiques','Estatística','Statistica','İstatistik'],t:1,s:{b:4,a:5,a2:3,size:'m',ring:'thin',n:5}},
   {id:'numpy',n:'NumPy',t:2,s:{b:1,a:2,a2:3,size:'s',n:1,moon:1}},
   {id:'pandas',n:'pandas',t:2,s:{b:0,a:5,a2:3,size:'m',flat:1,n:4}},
   {id:'viz',n:['Datenvisualisierung','Data visualization','Visualización de datos','Visualisation de données','Visualização de dados','Visualizzazione dei dati','Veri görselleştirme'],t:2,s:{b:5,a:4,a2:3,size:'m',ring:'tilt',n:3}},
   {id:'analysis',n:['Datenanalyse','Data analysis','Análisis de datos','Analyse de données','Análise de dados','Analisi dei dati','Veri analizi'],t:2,s:{b:2,a:0,a2:3,size:'l',n:6}}]},
  {n:['Lernende Maschinen','Learning machines','Máquinas que aprenden','Machines qui apprennent','Máquinas que aprendem','Macchine che imparano','Öğrenen makineler'],p:[
   {id:'ml',n:['Machine Learning','Machine learning','Aprendizaje automático','Apprentissage automatique','Aprendizado de máquina','Machine learning','Makine öğrenmesi'],t:3,s:{b:1,a:5,a2:3,size:'l',ring:'wide',n:5}},
   {id:'dl',n:['Deep Learning','Deep learning','Aprendizaje profundo','Apprentissage profond','Aprendizado profundo','Deep learning','Derin öğrenme'],t:4,s:{b:1,a:2,a2:3,size:'m',atmo:2,n:8}},
   {id:'nn',n:['Neuronale Netze','Neural networks','Redes neuronales','Réseaux de neurones','Redes neurais','Reti neurali','Yapay sinir ağları'],t:4,s:{b:4,a:2,a2:3,size:'m',n:9,moon:1}},
   {id:'ai',n:['Künstliche Intelligenz','Artificial intelligence','Inteligencia artificial','Intelligence artificielle','Inteligência artificial','Intelligenza artificiale','Yapay zekâ'],t:3,s:{b:5,a:3,a2:2,size:'l',ring:'double',atmo:1,n:4}},
   {id:'nlp',n:['Sprachverarbeitung (NLP)','Natural language processing','Procesamiento del lenguaje natural','Traitement du langage naturel','Processamento de linguagem natural','Elaborazione del linguaggio naturale','Doğal dil işleme'],t:4,s:{b:2,a:4,a2:3,size:'s',flat:1,n:3}}]}]},
{id:'cyber',n:['Cybersecurity','Cybersecurity','Ciberseguridad','Cybersécurité','Cibersegurança','Cybersicurezza','Siber güvenlik'],
 d:['Informationssicherheit und digitaler Schutz, nur defensiv und in sicheren Übungsumgebungen','Information security and digital protection, defensive only and in safe practice environments','Seguridad de la información y protección digital, solo defensiva y en entornos de práctica seguros','Sécurité de l’information et protection numérique, uniquement défensive et dans des environnements d’exercice sûrs','Segurança da informação e proteção digital, apenas defensiva e em ambientes de prática seguros','Sicurezza delle informazioni e protezione digitale, solo difensiva e in ambienti di esercizio sicuri','Bilgi güvenliği ve dijital koruma; yalnızca savunma amaçlı ve güvenli alıştırma ortamlarında'],
 pal:{c:['#a11a2b','#6a0f1c','#d7263d','#ffb08a','#ff8a4d','#c0c4cc'],glow:'#ff4d5e'},style:'shield',arms:2,tw:6.2,
 sys:[
  {n:['Grundlagen','Foundations','Fundamentos','Fondements','Fundamentos','Fondamenti','Temeller'],p:[
   {id:'secfund',c:'secfund',n:['Cybersecurity-Grundlagen','Cybersecurity fundamentals','Fundamentos de ciberseguridad','Bases de la cybersécurité','Fundamentos de cibersegurança','Fondamenti di cybersicurezza','Siber güvenlik temelleri'],t:1,s:{b:0,a:2,size:'l',core:1,atmo:1}},
   {id:'netsec',n:['Netzwerksicherheit','Network security','Seguridad de redes','Sécurité réseau','Segurança de redes','Sicurezza di rete','Ağ güvenliği'],t:2,s:{b:1,a:4,size:'m',hx:.26,ring:'thin'}},
   {id:'crypto',n:['Kryptografie','Cryptography','Criptografía','Cryptographie','Criptografia','Crittografia','Kriptografi'],t:2,s:{b:0,a:5,size:'m',hx:.4,core:1,moon:1}},
   {id:'auth',n:['Authentifizierung & Zugriff','Authentication & access control','Autenticación y control de acceso','Authentification et contrôle d’accès','Autenticação e controle de acesso','Autenticazione e controllo accessi','Kimlik doğrulama ve erişim'],t:2,s:{b:2,a:5,size:'s',hx:.3,flat:1}}]},
  {n:['Sicher entwickeln','Building securely','Desarrollar de forma segura','Développer en sécurité','Desenvolver com segurança','Sviluppare in sicurezza','Güvenli geliştirme'],p:[
   {id:'seccode',n:['Sicheres Programmieren','Secure coding','Programación segura','Code sécurisé','Programação segura','Programmazione sicura','Güvenli kodlama'],t:3,s:{b:1,a:2,size:'m',hx:.22,ring:'tilt'}},
   {id:'vuln',n:['Schwachstellenmanagement','Vulnerability management','Gestión de vulnerabilidades','Gestion des vulnérabilités','Gestão de vulnerabilidades','Gestione delle vulnerabilità','Zafiyet yönetimi'],t:3,s:{b:0,a:4,size:'l',hx:.36,atmo:2}}]},
  {n:['Verteidigung','Defence','Defensa','Défense','Defesa','Difesa','Savunma'],p:[
   {id:'defsec',n:['Defensive Sicherheit','Defensive security','Seguridad defensiva','Sécurité défensive','Segurança defensiva','Sicurezza difensiva','Savunma güvenliği'],t:3,s:{b:2,a:5,size:'l',hx:.44,core:1,ring:'wide'}},
   {id:'ir',n:['Incident Response','Incident response','Respuesta a incidentes','Réponse aux incidents','Resposta a incidentes','Risposta agli incidenti','Olay müdahalesi'],t:4,s:{b:1,a:2,size:'m',hx:.28,moon:1}},
   {id:'secops',n:['Security Operations','Security operations','Operaciones de seguridad','Opérations de sécurité','Operações de segurança','Operazioni di sicurezza','Güvenlik operasyonları'],t:4,s:{b:0,a:5,size:'s',hx:.34,ring:'double'}}]}]},
{id:'cs',n:['Informatik','Computer science','Ciencias de la computación','Informatique théorique','Ciência da computação','Informatica teorica','Bilgisayar bilimi'],
 d:['Theoretische und mathematische Grundlagen','Theoretical and mathematical foundations','Fundamentos teóricos y matemáticos','Fondements théoriques et mathématiques','Fundamentos teóricos e matemáticos','Fondamenti teorici e matematici','Kuramsal ve matematiksel temeller'],
 pal:{c:['#3b3fb8','#22266e','#9fb0ff','#eef2ff','#6a5cff','#cfd8ff'],glow:'#8fa8ff'},style:'crystal',arms:3,tw:2.8,
 sys:[
  {n:['Algorithmen','Algorithms','Algoritmos','Algorithmes','Algoritmos','Algoritmi','Algoritmalar'],p:[
   {id:'algo',c:'algo',n:['Algorithmen','Algorithms','Algoritmos','Algorithmes','Algoritmos','Algoritmi','Algoritmalar'],t:2,s:{b:0,a:2,size:'l',atmo:1,n:2}},
   {id:'dstruct',link:'algo',n:['Datenstrukturen','Data structures','Estructuras de datos','Structures de données','Estruturas de dados','Strutture dati','Veri yapıları'],t:2,s:{b:4,a:3,size:'m',ring:'thin',n:6}},
   {id:'complex',n:['Komplexität','Computational complexity','Complejidad computacional','Complexité','Complexidade computacional','Complessità computazionale','Hesaplama karmaşıklığı'],t:3,s:{b:1,a:2,size:'m',n:10,moon:1}},
   {id:'ct',n:['Computational Thinking','Computational thinking','Pensamiento computacional','Pensée informatique','Pensamento computacional','Pensiero computazionale','Bilgi işlemsel düşünme'],t:1,s:{b:4,a:5,size:'s',n:1}}]},
  {n:['Mathematik','Mathematics','Matemáticas','Mathématiques','Matemática','Matematica','Matematik'],p:[
   {id:'discrete',n:['Diskrete Mathematik','Discrete mathematics','Matemática discreta','Mathématiques discrètes','Matemática discreta','Matematica discreta','Ayrık matematik'],t:2,s:{b:0,a:5,size:'l',ring:'tilt',n:4}},
   {id:'boolean',n:['Boolesche Logik','Boolean logic','Lógica booleana','Logique booléenne','Lógica booleana','Logica booleana','Boole mantığı'],t:1,s:{b:2,a:4,size:'m',n:3,flat:1}},
   {id:'graphs',n:['Graphentheorie','Graph theory','Teoría de grafos','Théorie des graphes','Teoria dos grafos','Teoria dei grafi','Çizge kuramı'],t:3,s:{b:4,a:3,size:'m',ring:'double',n:5}}]},
  {n:['Theorie','Theory','Teoría','Théorie','Teoria','Teoria','Kuram'],p:[
   {id:'automata',n:['Automatentheorie','Automata theory','Teoría de autómatas','Théorie des automates','Teoria dos autômatos','Teoria degli automi','Otomata kuramı'],t:4,s:{b:1,a:5,size:'m',atmo:2,n:7}},
   {id:'computability',n:['Berechenbarkeit','Computability','Computabilidad','Calculabilité','Computabilidade','Calcolabilità','Hesaplanabilirlik'],t:4,s:{b:0,a:3,size:'s',n:12,moon:1}}]}]},
{id:'devops',n:['Engineering & DevOps','Engineering & DevOps','Ingeniería y DevOps','Ingénierie et DevOps','Engenharia e DevOps','Ingegneria e DevOps','Mühendislik ve DevOps'],
 d:['Werkzeuge und Infrastruktur für professionelle Softwareentwicklung','Tools and infrastructure for professional software development','Herramientas e infraestructura para el desarrollo profesional','Outils et infrastructure pour le développement professionnel','Ferramentas e infraestrutura para desenvolvimento profissional','Strumenti e infrastruttura per lo sviluppo professionale','Profesyonel yazılım geliştirme için araçlar ve altyapı'],
 pal:{c:['#1f9d63','#11583a','#2ecc71','#d8f5e4','#9ad1b0','#b8c4c0'],glow:'#4dff9a'},style:'industrial',arms:2,tw:4,
 sys:[
  {n:['Versionskontrolle','Version control','Control de versiones','Gestion de versions','Controle de versão','Controllo di versione','Sürüm kontrolü'],p:[
   {id:'git',c:'git',n:'Git',t:1,s:{b:0,a:5,size:'l',bands:5,rivets:1,ring:'thin'}},
   {id:'github',link:'git',n:'GitHub',t:1,s:{b:1,a:2,size:'m',bands:7,moon:1}}]},
  {n:['System','System','Sistema','Système','Sistema','Sistema','Sistem'],p:[
   {id:'linux',n:'Linux',t:2,s:{b:0,a:4,size:'m',bands:4,rivets:1,atmo:1}},
   {id:'cli',n:['Kommandozeile','Command line','Línea de comandos','Ligne de commande','Linha de comando','Riga di comando','Komut satırı'],t:1,s:{b:1,a:5,size:'s',bands:9}}]},
  {n:['Auslieferung','Delivery','Entrega','Livraison','Entrega','Rilascio','Teslimat'],p:[
   {id:'docker',n:'Docker',t:3,s:{b:2,a:5,size:'l',bands:6,rivets:1,ring:'wide'}},
   {id:'cicd',n:'CI/CD',t:3,s:{b:0,a:2,size:'m',bands:8,ring:'tilt'}},
   {id:'cloud',n:['Cloud Computing','Cloud computing','Computación en la nube','Cloud computing','Computação em nuvem','Cloud computing','Bulut bilişim'],t:3,s:{b:4,a:1,size:'l',bands:3,atmo:2,flat:1}},
   {id:'deploy',n:['Deployment','Deployment','Despliegue','Déploiement','Implantação','Deployment','Dağıtım'],t:3,s:{b:1,a:5,size:'s',bands:5,ring:'double'}}]},
  {n:['Qualität','Quality','Calidad','Qualité','Qualidade','Qualità','Kalite'],p:[
   {id:'testing',n:['Softwaretests','Software testing','Pruebas de software','Tests logiciels','Testes de software','Test del software','Yazılım testi'],t:2,s:{b:2,a:4,size:'m',bands:7,rivets:1,moon:1}},
   {id:'arch',n:['Softwarearchitektur','Software architecture','Arquitectura de software','Architecture logicielle','Arquitetura de software','Architettura software','Yazılım mimarisi'],t:4,s:{b:0,a:5,size:'l',bands:4,ring:'double',rivets:1}},
   {id:'monitor',n:['Monitoring','Monitoring','Monitorización','Supervision','Monitoramento','Monitoraggio','İzleme'],t:4,s:{b:1,a:2,size:'m',bands:10,atmo:1}}]}]},
{id:'digital',n:['Digitaltechnik','Digital technology','Tecnología digital','Technologie numérique','Tecnologia digital','Tecnologia digitale','Dijital teknoloji'],
 d:['Digitale Elektronik, Hardware und Physical Computing','Digital electronics, hardware and physical computing','Electrónica digital, hardware y computación física','Électronique numérique, matériel et informatique physique','Eletrônica digital, hardware e computação física','Elettronica digitale, hardware e physical computing','Dijital elektronik, donanım ve fiziksel hesaplama'],
 pal:{c:['#8a93a6','#3c4250','#5ddcff','#f2f6ff','#4f7dff','#c0c8d8'],glow:'#5ddcff'},style:'circuit',arms:4,tw:3.2,
 sys:[
  {n:['Digitale Grundlagen','Digital basics','Bases digitales','Bases du numérique','Bases digitais','Basi digitali','Dijital temeller'],p:[
   {id:'digfund',c:'digfund',n:['Digitale Grundlagen','Digital fundamentals','Fundamentos digitales','Fondamentaux du numérique','Fundamentos digitais','Fondamenti digitali','Dijital temeller'],t:1,s:{b:0,a:2,a2:3,size:'l',tr:6,atmo:1}},
   {id:'numsys',n:['Zahlensysteme','Number systems','Sistemas numéricos','Systèmes de numération','Sistemas numéricos','Sistemi numerici','Sayı sistemleri'],t:1,s:{b:5,a:4,a2:3,size:'m',tr:9,ring:'thin'}},
   {id:'binhex',n:['Binär & Hexadezimal','Binary & hexadecimal','Binario y hexadecimal','Binaire et hexadécimal','Binário e hexadecimal','Binario ed esadecimale','İkilik ve onaltılık'],t:1,s:{b:1,a:2,a2:3,size:'s',tr:5,moon:1}},
   {id:'datarep',n:['Digitale Datendarstellung','Digital data representation','Representación digital de datos','Représentation numérique des données','Representação digital de dados','Rappresentazione digitale dei dati','Dijital veri gösterimi'],t:2,s:{b:0,a:4,a2:3,size:'m',tr:12,flat:1}}]},
  {n:['Logik','Logic','Lógica','Logique','Lógica','Logica','Mantık'],p:[
   {id:'boolalg',n:['Boolesche Algebra','Boolean algebra','Álgebra de Boole','Algèbre de Boole','Álgebra booleana','Algebra booleana','Boole cebiri'],t:2,s:{b:5,a:2,a2:3,size:'m',tr:7,ring:'tilt'}},
   {id:'gates',n:['Logikgatter','Logic gates','Puertas lógicas','Portes logiques','Portas lógicas','Porte logiche','Mantık kapıları'],t:2,s:{b:1,a:2,a2:3,size:'l',tr:10,atmo:2}},
   {id:'circuits',n:['Digitale Schaltungen','Digital circuits','Circuitos digitales','Circuits numériques','Circuitos digitais','Circuiti digitali','Dijital devreler'],t:3,s:{b:0,a:4,a2:3,size:'l',tr:14,ring:'wide'}},
   {id:'seqlogic',n:['Sequenzielle Logik','Sequential logic','Lógica secuencial','Logique séquentielle','Lógica sequencial','Logica sequenziale','Ardışıl mantık'],t:3,s:{b:5,a:2,a2:4,size:'s',tr:8,ring:'double'}}]},
  {n:['Rechnerarchitektur','Computer architecture','Arquitectura de computadores','Architecture des ordinateurs','Arquitetura de computadores','Architettura dei calcolatori','Bilgisayar mimarisi'],p:[
   {id:'comparch',n:['Rechnerarchitektur','Computer architecture','Arquitectura de computadores','Architecture des ordinateurs','Arquitetura de computadores','Architettura dei calcolatori','Bilgisayar mimarisi'],t:3,s:{b:4,a:3,a2:2,size:'l',tr:11,moon:1}},
   {id:'cpualu',n:['CPU & ALU','CPU & ALU','CPU y ALU','CPU et UAL','CPU e ULA','CPU e ALU','CPU ve ALU'],t:3,s:{b:1,a:4,a2:2,size:'m',tr:16}},
   {id:'memsys',n:['Speichersysteme','Memory systems','Sistemas de memoria','Systèmes de mémoire','Sistemas de memória','Sistemi di memoria','Bellek sistemleri'],t:3,s:{b:5,a:1,a2:2,size:'m',tr:6,ring:'thin',flat:1}}]},
  {n:['Hardware & Elektronik','Hardware & electronics','Hardware y electrónica','Matériel et électronique','Hardware e eletrônica','Hardware ed elettronica','Donanım ve elektronik'],p:[
   {id:'electro',n:['Elektronik-Grundlagen','Electronics fundamentals','Fundamentos de electrónica','Bases de l’électronique','Fundamentos de eletrônica','Fondamenti di elettronica','Elektronik temelleri'],t:2,s:{b:0,a:2,a2:3,size:'m',tr:5,atmo:1}},
   {id:'mcu',n:['Mikrocontroller','Microcontrollers','Microcontroladores','Microcontrôleurs','Microcontroladores','Microcontrollori','Mikrodenetleyiciler'],t:3,s:{b:1,a:2,a2:3,size:'s',tr:9,ring:'tilt'}},
   {id:'embedded',n:['Eingebettete Systeme','Embedded systems','Sistemas embebidos','Systèmes embarqués','Sistemas embarcados','Sistemi embedded','Gömülü sistemler'],t:4,s:{b:4,a:2,a2:3,size:'l',tr:13,moon:1}},
   {id:'digcomm',n:['Digitale Kommunikation','Digital communication','Comunicación digital','Communication numérique','Comunicação digital','Comunicazione digitale','Dijital iletişim'],t:4,s:{b:0,a:4,a2:3,size:'m',tr:7,ring:'double',atmo:1}}]}]},
{id:'db',n:['Datenbanken','Databases','Bases de datos','Bases de données','Bancos de dados','Database','Veritabanları'],
 d:['Daten speichern, verwalten und abfragen','Storing, managing and querying data','Guardar, gestionar y consultar datos','Stocker, gérer et interroger des données','Guardar, gerenciar e consultar dados','Salvare, gestire e interrogare dati','Veriyi saklamak, yönetmek ve sorgulamak'],
 pal:{c:['#c8693a','#7a3a1c','#ffb067','#ffe3c2','#d9954a','#5a8fb0'],glow:'#ff9f5a'},style:'strata',arms:3,tw:5.6,
 sys:[
  {n:['Grundlagen','Foundations','Fundamentos','Fondements','Fundamentos','Fondamenti','Temeller'],p:[
   {id:'dbfund',n:['Datenbank-Grundlagen','Database fundamentals','Fundamentos de bases de datos','Bases des bases de données','Fundamentos de bancos de dados','Fondamenti di database','Veritabanı temelleri'],t:1,s:{b:0,b2:4,a:2,a2:3,size:'l',layers:6,atmo:1}},
   {id:'sql',n:'SQL',c:'sql',t:2,s:{b:0,b2:2,a:4,a2:3,size:'l',layers:8,nodes:1,ring:'thin'}},
   {id:'dbdesign',n:['Datenbankdesign','Database design','Diseño de bases de datos','Conception de bases de données','Projeto de banco de dados','Progettazione di database','Veritabanı tasarımı'],t:2,s:{b:4,b2:1,a:2,a2:3,size:'m',layers:5,moon:1}},
   {id:'modeling',n:['Datenmodellierung','Data modeling','Modelado de datos','Modélisation des données','Modelagem de dados','Modellazione dei dati','Veri modelleme'],t:2,s:{b:1,b2:4,a:2,a2:3,size:'s',layers:9,nodes:1}}]},
  {n:['Datenbanksysteme','Database systems','Sistemas de bases de datos','Systèmes de bases de données','Sistemas de banco de dados','Sistemi di database','Veritabanı sistemleri'],p:[
   {id:'postgres',n:'PostgreSQL',t:3,s:{b:0,b2:5,a:3,a2:2,size:'l',layers:7,ring:'double'}},
   {id:'mysql',n:'MySQL',t:3,s:{b:4,b2:5,a:2,a2:3,size:'m',layers:6,nodes:1,flat:1}},
   {id:'sqlite',n:'SQLite',t:2,s:{b:2,b2:4,a:0,a2:3,size:'s',layers:4}},
   {id:'mongo',n:'MongoDB',t:3,s:{b:4,b2:0,a:5,a2:3,size:'m',layers:10,ring:'tilt',atmo:1}}]},
  {n:['Betrieb','Operations','Operación','Exploitation','Operação','Gestione','İşletim'],p:[
   {id:'dbopt',n:['Datenbankoptimierung','Database optimization','Optimización de bases de datos','Optimisation de bases de données','Otimização de banco de dados','Ottimizzazione dei database','Veritabanı optimizasyonu'],t:4,s:{b:1,b2:0,a:2,a2:3,size:'m',layers:8,nodes:1,moon:1}},
   {id:'dba',n:['Datenbankadministration','Database administration','Administración de bases de datos','Administration de bases de données','Administração de banco de dados','Amministrazione di database','Veritabanı yönetimi'],t:4,s:{b:0,b2:1,a:4,a2:3,size:'l',layers:5,ring:'wide'}}]}]}
];
/* Bauplan bekommt den Stil seiner Galaxie */
G.forEach(g=>g.sys.forEach(s=>s.p.forEach(p=>{p.s.style=g.style;p.g=g.id})));
const all=()=>G.flatMap(g=>g.sys.flatMap(s=>s.p));
const access=p=>p.t<=1?'explorer':p.t>=4?'professional':'pro';
window.UNIVERSE={G,all,access,byCourse:id=>all().find(p=>p.c===id),gal:id=>G.find(g=>g.id===id)};
})();
