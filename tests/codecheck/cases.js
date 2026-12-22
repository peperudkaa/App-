module.exports=[
// 0:5 countdown: any way, quotes, loop
['0:5',"for n in [3,2,1]:\n    print(n)\nprint('Start!')",'ok'],
['0:5',"print('3\\n2\\n1\\nStart!')",'ok'],
['0:5',"print( 3 )\nprint(2)\nprint(1)\nprint(  'Start!'  )   # fertig",'ok'],
['0:5',"print(3,2,1)\nprint('Start!')",'out'],
// 1:4 variable name
['1:4',"name = 'Nova'\nprint(name)",'ok'],
['1:4',"name='Nova';print(name)",'ok'],
['1:4',"print('Nova')",'miss'],
['1:4',"name = 'Nova'\nprint('Nova')",'miss'],
['1:4',"x = 'Nova'\nprint(x)",'miss'],
// 2:4 speed*stunden
['2:4',"speed = 250\nstunden = 3\nstrecke = speed * stunden\nprint(strecke)",'ok'],
['2:4',"speed = 250\nstunden = 3\nprint(stunden*speed)",'ok'],
['2:4',"speed = 250\nstunden = 3\nprint(750)",'miss'],
// 2:5 // and %
['2:5',"teile = 45\nk, r = divmod(teile, 6)\nprint(k)\nprint(r)",'ok'],
['2:5',"teile=45\nprint(teile//6, teile%6, sep='\\n')",'ok'],
['2:5',"print(7)\nprint(3)",'miss'],
// 3:4 input
['3:4',"name = input('Name: ')\nprint('Hallo, ' + name + '!')",'ok'],
['3:4',"n = input(\"Name: \")\nprint(\"Hallo,\", n + \"!\")",'ok'],
['3:4',"print('Name: Ada')\nprint('Hallo, Ada!')",'miss'],
// 3:5 int
['3:5',"z = int(input('Zahl: '))\nprint(z + z)",'ok'],
['3:5',"zahl = input('Zahl: ')\nprint(int(zahl) * 2)",'ok'],
['3:5',"zahl = float(input('Zahl: '))\nprint(zahl * 2)",'ok'],
['3:5',"zahl = input('Zahl: ')\nprint(zahl * 2)",'out'],
// 4:4
['4:4',"alter = 14\nok = 12 <= alter\nprint(ok)",'ok'],
['4:4',"alter = 14\nok = not alter < 12\nprint(ok)",'ok'],
['4:4',"alter = 14\nok = True\nprint(ok)",'miss'],
// 5:4
['5:4',"zahl = 42\nif zahl % 2:\n    print('ungerade')\nelse:\n    print('gerade')",'ok'],
['5:4',"zahl = 42\nprint('gerade' if zahl % 2 == 0 else 'ungerade')",'ok'],
['5:4',"zahl=42\nprint('gerade')",'miss'],
['5:4',"zahl = 42\nif zahl % 2 == 0:\n    print('gerade')",'miss:else'],
// 6:3
['6:3',"note = 3\nif note < 3:\n    print('super')\nelif note < 5:\n    print('ok')\nelse:\n    print('üben')",'ok'],
['6:3',"note = 3\nmatch note:\n    case 1 | 2:\n        print('super')\n    case 3 | 4:\n        print('ok')\n    case _:\n        print('üben')",'ok'],
['6:3',"note = 3\nprint('ok')",'miss'],
// 7:3
['7:3',"treibstoff = 70\ncrew = 3\nif treibstoff > 50:\n    if crew >= 2:\n        print('Start!')\n    else:\n        print('Warten')\nelse:\n    print('Warten')",'ok'],
['7:3',"treibstoff = 70\ncrew = 3\nprint('Start!' if treibstoff>50 and crew>=2 else 'Warten')",'ok'],
['7:3',"treibstoff = 70\ncrew = 3\nprint('Start!')",'miss'],
// 8:3
['8:3',"n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint('Zündung!')",'ok'],
['8:3',"for n in range(5,0,-1):\n    print(n)\nprint('Zündung!')",'miss:while'],
['8:3',"n=5\nwhile n>=1:\n    print(n)\nprint('Zündung!')",'timeout'],
// 9:3
['9:3',"for zahl in [1,2,3,4,5]:\n    print(zahl)",'ok'],
['9:3',"i = 1\nwhile i <= 5:\n    print(i)\n    i += 1",'miss:for'],
['9:3',"print(1)\nprint(2)\nprint(3)\nprint(4)\nprint(5)",'miss'],
// 9:4
['9:4',"i = 7\nwhile i <= 70:\n    print(i)\n    i += 7",'ok'],
['9:4',"for x in range(7, 71, 7): print(x)",'ok'],
['9:4',"print(*[7*i for i in range(1,11)], sep='\\n')",'ok'],
['9:4',"print('7\\n14\\n21\\n28\\n35\\n42\\n49\\n56\\n63\\n70')",'miss'],
// 10:3
['10:3',"summe = 0\ni = 1\nwhile i <= 100:\n    summe += i\n    i += 1\nprint(summe)",'ok'],
['10:3',"print(sum(i for i in range(1,101)))",'ok'],
['10:3',"print(5050)",'miss'],
// 10:4
['10:4',"print(len([n for n in range(1,51) if n % 7 == 0]))",'ok'],
['10:4',"z = 0\nfor n in range(7, 51, 7):\n    z += 1\nprint(z)",'miss'],
// 11:3
['11:3',"n = 1\nwhile True:\n    if n ** 2 > 200:\n        break\n    n += 1\nprint(n)",'ok'],
['11:3',"for n in range(1, 100):\n    if n*n > 200:\n        print(n)\n        break",'ok'],
['11:3',"print(15)",'miss'],
// 12:3
['12:3',"planeten = ['Merkur', 'Venus', 'Erde']\nprint(planeten[0])\nprint(planeten[2])",'ok'],
['12:3',"planeten = list(('Merkur','Venus','Erde'))\nprint(planeten[0]); print(planeten[len(planeten)-1])",'ok'],
['12:3',"print('Merkur')\nprint('Erde')",'miss'],
// 13:3
['13:3',"zahlen = []\ni = 1\nwhile i <= 5:\n    zahlen.append(i)\n    i += 1\nprint(zahlen)",'ok'],
['13:3',"zahlen = []\nfor i in range(5):\n    zahlen += [i+1]\nprint(zahlen)",'ok'],
['13:3',"zahlen = [1,2,3,4,5]\nprint(zahlen)",'miss'],
['13:3',"print([1, 2, 3, 4, 5])",'miss'],
// 14:3
['14:3',"planeten = ['merkur', 'venus', 'erde']\nfor name in planeten:\n    print(name.upper())",'ok'],
['14:3',"planeten = ['merkur','venus','erde']\nprint('MERKUR\\nVENUS\\nERDE')",'miss'],
// 14:4 average: free
['14:4',"werte = [12, 18, 9, 21]\nprint(sum(werte) / len(werte))",'ok'],
['14:4',"import statistics\nwerte = [12, 18, 9, 21]\nprint(statistics.mean(werte))",'ok'],
['14:4',"werte = [12, 18, 9, 21]\nprint(sum(werte)//len(werte))",'ok'],
// 15:4
['15:4',"monde = ['Europa', 'Titan', 'Io']\nprint('gefunden' if 'Titan' in monde else 'fehlt')",'ok'],
['15:4',"monde = ['Europa', 'Titan', 'Io']\nprint('gefunden')",'miss'],
// 16:3
['16:3',"befehl = '   STARTEN  '\nb = befehl.lower()\nb = b.strip()\nprint(b)",'ok'],
['16:3',"befehl = '   STARTEN  '\nprint(befehl.lstrip().rstrip().casefold())",'ok'],
['16:3',"print('starten')",'miss'],
['16:3',"befehl = '   STARTEN  '\nprint(befehl.strip().replace('STARTEN','starten'))",'miss'],
// 17:3
['17:3',"satz = 'Das Weltall ist unendlich groß'\nw = satz.split(' ')\nprint(len(w))",'ok'],
['17:3',"satz = 'Das Weltall ist unendlich groß'\nprint(satz.count(' ') + 1)",'miss'],
// 17:4
['17:4',"satz = 'eins zwei drei'\nprint(' '.join(satz.split()[::-1]))",'ok'],
['17:4',"satz = 'eins zwei drei'\nprint(*reversed(satz.split()))",'ok'],
['17:4',"print('drei zwei eins')",'miss'],
// 18:3
['18:3',"wort = 'radar'\nprint(wort == ''.join(reversed(wort)))",'ok'],
['18:3',"wort = 'radar'\nr = ''\nfor z in wort:\n    r = z + r\nprint(r == wort)",'ok'],
['18:3',"wort='radar'\nprint(True)",'miss'],
// 18:4
['18:4',"text = 'Andromeda ist eine Galaxie'\nprint(sum(1 for z in text if z == 'a'))",'ok'],
['18:4',"text = 'Andromeda ist eine Galaxie'\nprint(text.count('a'))",'miss'],
// 19:3
['19:3',"planeten = ['Erde', 'Mars', 'Jupiter']\nmonde = [1, 2, 95]\nfor p, m in zip(planeten, monde):\n    print(p + ': ' + str(m) + ' Monde')",'ok'],
['19:3',"planeten = ['Erde', 'Mars', 'Jupiter']\nmonde = [1, 2, 95]\nfor i, p in enumerate(planeten):\n    print(f'{p}: {monde[i]} Monde')",'ok'],
// 20:3
['20:3',"def trennlinie():\n    print('--------------------')\n\nfor _ in range(2):\n    trennlinie()",'ok'],
['20:3',"def trennlinie():\n    print('-'*20)\ntrennlinie()\ntrennlinie()",'ok'],
['20:3',"print('-'*20)\nprint('-'*20)",'miss'],
['20:3',"def linie():\n    print('-'*20)\nlinie()\nlinie()",'miss:func:trennlinie'],
// 21:3
['21:3',"def flaeche(b, h):\n    ergebnis = b * h\n    return ergebnis\n\nprint(flaeche(3, 4))",'ok'],
['21:3',"flaeche = lambda breite, hoehe: breite * hoehe\nprint(flaeche(3, 4))",'miss'],
['21:3',"def flaeche(breite, hoehe):\n    print(breite * hoehe)\n\nflaeche(3, 4)",'err'],
['21:3',"def flaeche(breite, hoehe):\n    return 12\n\nprint(flaeche(3, 4))",'err'],
// 21:4
['21:4',"def ist_gerade(zahl):\n    if zahl % 2 == 0:\n        return True\n    return False\n\nprint(ist_gerade(4))\nprint(ist_gerade(7))",'ok'],
// 22:3
['22:3',"def begruessung(name, gruss='Hallo'):\n    return gruss + ', ' + name + '!'\n\nprint(begruessung('Ada'))\nprint(begruessung('Linus', 'Moin'))",'ok'],
// 23:2
['23:2',"def maximum(liste):\n    groesste = liste[0]\n    i = 1\n    while i < len(liste):\n        if liste[i] > groesste:\n            groesste = liste[i]\n        i += 1\n    return groesste\n\nprint(maximum([3, 17, 8, 12]))",'ok'],
['23:2',"def maximum(liste):\n    return max(liste)\n\nprint(maximum([3, 17, 8, 12]))",'miss'],
['23:2',"def maximum(liste):\n    for x in liste: pass\n    return max(liste)\n\nprint(maximum([3, 17, 8, 12]))",'miss:!call:max'],
['23:2',"def maximum(liste):\n    return sorted(liste)[-1]\n\nprint(maximum([3, 17, 8, 12]))",'miss:loop'],
// 23:3
['23:3',"def zaehle_vokale(text):\n    return sum(text.count(v) for v in 'aeiou')\n\nprint(zaehle_vokale('raumschiff'))",'ok'],
['23:3',"def zaehle_vokale(text):\n    return len([c for c in text if c in 'aeiou'])\n\nprint(zaehle_vokale('raumschiff'))",'ok'],
// 24:3
['24:3',"planet = dict(name='Saturn', ringe=True)\nprint(planet['name'])",'ok'],
['24:3',"planet = {'name': 'Saturn', 'ringe': True}\nprint(planet.get('name'))",'ok'],
['24:3',"planet = {'name': 'Saturn', 'ringe': 1}\nprint(planet['name'])",'err'],
// 25:3
['25:3',"from collections import Counter\nwoerter = ['mars', 'erde', 'mars', 'venus', 'mars']\nprint(dict(Counter(woerter)))",'ok'],
['25:3',"woerter = ['mars', 'erde', 'mars', 'venus', 'mars']\nzaehler = {}\nfor w in woerter:\n    if w in zaehler:\n        zaehler[w] += 1\n    else:\n        zaehler[w] = 1\nprint(zaehler)",'ok'],
['25:3',"print({'mars': 3, 'erde': 1, 'venus': 1})",'miss'],
// 25:4
['25:4',"lager = {'Wasser': 40, 'Erz': 12, 'Eis': 5, 'Gas': 33}\nfor ware in lager:\n    if lager[ware] < 20:\n        print(ware + ': ' + str(lager[ware]))",'ok'],
['25:4',"print('Erz: 12')\nprint('Eis: 5')",'miss'],
// 26:3
['26:3',"besuche = ['Mars', 'Venus', 'Mars', 'Erde', 'Venus']\nu = list(set(besuche))\nu.sort()\nprint(u)",'ok'],
['26:3',"besuche = ['Mars', 'Venus', 'Mars', 'Erde', 'Venus']\nprint(sorted({b for b in besuche}))",'ok'],
['26:3',"print(['Erde', 'Mars', 'Venus'])",'miss'],
// 27:3
['27:3',"woerter = ['mars', 'saturn', 'io', 'jupiter', 'venus']\ngross = [x.upper() for x in woerter if len(x) >= 5]\nprint(gross)",'ok'],
['27:3',"woerter = ['mars', 'saturn', 'io', 'jupiter', 'venus']\nr=[]\nfor w in woerter:\n    if len(w)>4: r.append(w.upper())\nprint(r)",'miss:comp_if'],
// 28:3
['28:3',"def sicher_teilen(a, b):\n    try:\n        return a / b\n    except Exception:\n        return None\n\nprint(sicher_teilen(10, 4))\nprint(sicher_teilen(1, 0))",'ok'],
['28:3',"def sicher_teilen(a, b):\n    if b == 0:\n        return None\n    return a / b\n\nprint(sicher_teilen(10, 4))\nprint(sicher_teilen(1, 0))",'miss:try'],
// 29:3 class
['29:3',"class Planet:\n    def __init__(self, n, m):\n        self.name = n\n        self.monde = m\n\nmars = Planet('Mars', 2)\nprint(mars.name, 'hat', mars.monde, 'Monde')",'ok'],
// 30:2
['30:2',"class Konto:\n    def __init__(self):\n        self.stand = 0\n    def einzahlen(self, b):\n        self.stand = self.stand + b\n    def abheben(self, b):\n        if self.stand - b >= 0:\n            self.stand = self.stand - b\n\nk = Konto()\nk.einzahlen(50)\nk.abheben(20)\nk.abheben(100)\nprint(k.stand)",'ok'],
['30:2',"class Konto:\n    def __init__(self):\n        self.stand = 0\n    def einzahlen(self, b):\n        self.stand += b\n    def abheben(self, b):\n        self.stand -= b\n\nk = Konto()\nk.einzahlen(50)\nk.abheben(20)\nk.abheben(100)\nprint(k.stand)",'err'],
// 31:2
['31:2',"def suche(woerter, buchstabe):\n    erg = []\n    for w in woerter:\n        if w[0].lower() == buchstabe.lower():\n            erg.append(w)\n    return erg\n\nprint(suche(['Mars', 'Merkur', 'Venus', 'mond'], 'm'))",'ok'],
// Randfälle: Schlüsselwörter nur in Kommentaren/Strings zählen nicht
['9:4',"# for i in range\nprint('7\\n14\\n21\\n28\\n35\\n42\\n49\\n56\\n63\\n70')",'miss'],
['13:3',"zahlen = []  # zahlen.append(i) for i\nprint([1, 2, 3, 4, 5])",'miss'],
['15:4',"monde = ['Europa', 'Titan', 'Io']\ns = 'Titan in monde'\nprint('gefunden')",'miss'],
['5:4',"zahl = 42\nprint('gerade')  # if else",'miss'],
['8:3',"n = 5\nwhile n >= 1\n    print(n)",'err'],
['1:4',"",'out'],
['6:3',"note = 3\nif note <= 2:\n    print('super')\nelse:\n    if note <= 4:\n        print('ok')\n    else:\n        print('üben')",'ok'],
['10:4',"anzahl = 0\nfor n in range(1, 51):\n    anzahl += n % 7 == 0\nprint(anzahl)",'miss:if'],
['14:4',"werte = [12, 18, 9, 21]\nprint( 15.0 )",'ok'],
// Kapitel 9–12 (py2.js)
['32:3',"radius = 3\nprint(round(3.14159 * radius ** 2, 2))",'miss:import:math'],
['32:3',"from math import pi\nradius = 3\nprint(round(pi * radius * radius, 2))",'ok'],
['33:3',"import random\ndef wuerfel():\n    return random.choice([1, 2, 3, 4, 5, 6])\nprint(1 <= wuerfel() <= 6)",'ok'],
['33:3',"import random\ndef wuerfel():\n    return 3\nprint(1 <= wuerfel() <= 6)",'err'],
['34:3',"print(59)",'miss'],
['36:3',"datei = open('ziele.txt', 'w')\ndatei.write('Mars\\nVenus\\n')\ndatei.close()\nprint(open('ziele.txt').read())",'miss:with'],
['37:3',"with open('punkte.txt', 'w') as datei:\n    datei.write('12\\n30\\n8\\n')\nwith open('punkte.txt') as datei:\n    print(sum(int(z) for z in datei))",'ok'],
['40:3',"def maximum(*zahlen):\n    return max(zahlen)\nprint(maximum(4, 19, 7))",'miss'],
['40:3',"def maximum(*zahlen):\n    return sorted(zahlen)[-1]\nprint(maximum(4, 19, 7))",'miss:loop'],
['41:3',"planeten = [('Mars', 2), ('Jupiter', 95), ('Erde', 1), ('Saturn', 146)]\nprint(['Saturn', 'Jupiter', 'Mars', 'Erde'])",'miss'],
['42:3',"def potenz(basis, exponent):\n    return basis ** exponent\nprint(potenz(2, 10))",'miss'],
['42:3',"def potenz(b, e):\n    return 1 if e == 0 else b * potenz(b, e - 1)\nprint(potenz(2, 10))",'ok'],
['43:3',"def setze_tempo(t):\n    if not 0 <= t <= 10:\n        raise ValueError()\n    return t\nprint(setze_tempo(7))",'ok'],
['43:3',"def setze_tempo(t):\n    return t\nprint(setze_tempo(7))",'err'],
['44:3',"class Schiff:\n    def __init__(self, name):\n        self.name = name\n\nclass Frachter(Schiff):\n    def __init__(self, name, ladung):\n        Schiff.__init__(self, name)\n        self.ladung = ladung\n\nf = Frachter('Atlas', 500)\nprint(f.name, f.ladung)",'miss:call:super'],
['46:3',"class Crewmitglied:\n    def __init__(self, name, alter):\n        self.name = name\n        self.alter = alter\n    def __repr__(self):\n        return f\"Crewmitglied(name='{self.name}', alter={self.alter})\"\n    def __eq__(self, o):\n        return (self.name, self.alter) == (o.name, o.alter)\nprint(Crewmitglied('Ada', 36))",'miss:deco:dataclass'],
];
