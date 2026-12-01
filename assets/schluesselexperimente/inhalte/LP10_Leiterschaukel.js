window.LESSON = {
  "id": 10,
  "slug": "Leiterschaukel",
  "short": "Leiterschaukel – Bewegungsinduktion",
  "subtitle": "Bewegung erzeugt Spannung",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Das Vorzeichen und den Betrag einer Bewegungsinduktion aus Bewegung und Feld erklären.",
  "hook": "Eine Polung für den Partner entwerfen",
  "impulse": "Welche Richtungsänderung verändert die Polung, welche nicht? Entwirf selbst einen unterscheidbaren Vergleich.",
  "history": "Die Leiterschaukel veranschaulicht den Zusammenhang zwischen magnetischer Kraftwirkung und Induktion. Die historische Grundlage liefern Faradays Induktionsuntersuchungen aus $1831$. Historischer Hintergrund",
  "setup": "Beweglich aufgehängtes Leiterstück im Magnetfeld eines Hufeisenmagneten, flexible Zuleitungen und empfindlicher Spannungsmesser. Eine zusätzliche Spannungsquelle wird für diese Messung nicht angeschlossen.",
  "procedure": "Das wirksame Leiterstück quer zum Magnetfeld bewegen. Bewegungsrichtung, Geschwindigkeit und Magnetpolung einzeln verändern. Zum Vergleich den Leiter in Ruhe lassen.",
  "explanation": "Die Lorentzkraft verschiebt Ladungsträger. Für die zueinander senkrechten Richtungen von Leiterstück, Bewegung und Feld gilt betragsmäßig\n\n$$U_\\mathrm{ind}=B\\ell v.$$\n\nDie Polung folgt aus der Kraft auf positive beziehungsweise negative Ladungen. Der umgekehrte Versuch mit angelegter Spannung und bewegtem stromdurchflossenem Leiter zeigt das Motorprinzip. Beide Versuchszwecke unterscheiden.",
  "observation": "Während geeigneter Bewegung tritt eine Spannung auf. Bewegungsumkehr oder Umpolung kehrt ihr Vorzeichen um. Bei schnellerer Bewegung wächst ihr Betrag; beim ruhenden Aufbau verschwindet sie.",
  "diagnose": [
    "Welche Kraft erfährt eine bewegte Ladung, wenn ihre Geschwindigkeit parallel zum Magnetfeld liegt?",
    "Wie ändert sich die magnetische Kraft beim Wechsel des Ladungsvorzeichens bei unveränderten Vektoren?"
  ],
  "recap": "Das Kreuzprodukt $q\\vec v\\times\\vec B$ verbindet Geschwindigkeit, Magnetfeld und Kraft. Die Anzeige einer Spannung braucht außerdem eine feste Bezeichnung der beiden Messanschlüsse.",
  "mini": "Wird nur die Bewegungsrichtung eines Leiters im festen Feld umgekehrt, was erwartest du für die Polung?",
  "diagAnswers": [
    "Der magnetische Lorentzkraftanteil ist null.",
    "Die Kraftrichtung kehrt sich um."
  ],
  "miniAnswer": "Sie kehrt sich bei derselben Leiterorientierung und Messkonvention um.",
  "openQuestion": "Welche Richtungsänderung verändert die Polung, welche nicht? Entwirf selbst einen unterscheidbaren Vergleich.",
  "experiment": "Wähle eine Anschluss- und Feldrichtung und sage die Polung voraus. Vergleiche Bewegungsumkehr, Feldumkehr und parallele Bewegung. Die räumliche Ansicht dient der Vektorerklärung; die Spannung folgt dem Rechenmodell.",
  "analysis": "Begründung von Polung und Betrag für dieselbe Messkonvention sowie ein erklärter Grenzfall.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Begründung von Polung und Betrag für dieselbe Messkonvention sowie ein erklärter Grenzfall.",
  "peer": "Tauscht zwei Parameterkarten: Welche Umkehr wurde vorgenommen, und weshalb kann eine doppelte Umkehr dieselbe Polung ergeben?",
  "boundary": "Kameradrehung ändert keine Laborrichtung. Der Kern enthält nur offene Spannungsmessung ohne berechnete Lastdynamik.",
  "hints": [
    "Bestimme die Kraft zuerst auf eine positive Ladung und dann auf Elektronen. Halte dabei die Messanschlüsse und Laborachsen unverändert.",
    "Welche Leiterlänge ist vom Feld durchsetzt? Setze die wirksame Länge und nicht die gesamte Zuleitung in den Ansatz ein."
  ],
  "limit": "Bei späterer Last sind Strom, magnetische Rückwirkung und mechanische Arbeit neu zu modellieren. Kameradrehung ist keine physikalische Richtungsumkehr.",
  "modelRule": "Hier ausdrücklich $U_{ab}=\\varphi_b-\\varphi_a$ mit b als positivem Messanschluss: $U_{ab}=\\int_a^b(\\vec v\\times\\vec B)\\cdot\\mathrm d\\vec\\ell$ im offenen Gleichgewicht. Betrag im senkrechten Fall $B\\ell v$. Eine andere Definition von $U_{ab}$ verlangt entsprechend das umgekehrte Vorzeichen.",
  "reference": "Die Standardwerte ergeben $2{,}0\\,\\mathrm{mV}$ als Betrag. Eine einzelne passende Umkehr kehrt die Polung um; parallele Bewegung ergibt den Bewegungsinduktionsbeitrag null.",
  "exit": "Ein gerader Leiter bewegt sich parallel zum homogenen Magnetfeld. Begründe, ob eine Bewegungsinduktion zwischen seinen Enden entsteht.",
  "criteria": [
    "$\\vec v\\times\\vec B=0$ für parallele Vektoren begründet.",
    "Daraus den Bewegungsinduktionsbeitrag null gefolgert; keine Kameraänderung als Feldänderung gewertet."
  ],
  "exitSolution": "Bei $\\vec v\\parallel\\vec B$ gilt $q\\vec v\\times\\vec B=0$. Der entsprechende Bewegungsinduktionsbeitrag zwischen den Leiterenden verschwindet.",
  "product": [
    "Eine Tabelle mit Geschwindigkeit, Feld- und Bewegungsrichtung sowie Spannungspolung unter fester Messkonvention erstellen.",
    "Den Betrag $U=B\\ell v$ für die senkrechte Geometrie und den Nullfall paralleler Bewegung begründen."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne $U_{ab}=\\varphi_b-\\varphi_a$ im aktuell eingestellten Fall einschließlich Vorzeichen.",
  "analysisUnit": "mV",
  "analysisHint": "$U_{ab}=Blv$ mit dem durch Bewegungs- und Feldrichtung bestimmten Vorzeichen; bei paralleler Bewegung null.",
  "calcFeedback": "Prüfe die Anschlussdefinition und die Richtung der Lorentzkraft auf positive Probeladung.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 1999: Induktion im Drahtrahmen",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/aufgabe/induktion-im-drahtrahmen-abitur-1999-gk-a1-2",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/geschichte/faradays-versuche-zur-induktion",
      "note": ""
    },
    {
      "label": "LEIFI: Induktion in der Leiterschaukel",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/induktion-und-transformator/versuche/induktion-der-leiterschaukel",
      "note": ""
    }
  ],
  "exam": {
    "title": "Ein Leiter wird bewegt",
    "context": "Ein Leiter der wirksamen Länge $l=5{,}0\\,\\mathrm{cm}$ wird mit $v=0{,}20\\,\\mathrm{m/s}$ senkrecht zu einem homogenen Feld $B=0{,}20\\,\\mathrm{T}$ bewegt. Leiter, Geschwindigkeit und Feld stehen paarweise senkrecht.",
    "parts": [
      {
        "title": "Spannungsbetrag",
        "task": "Berechne die induzierte Spannung.",
        "solution": "$|U|=Blv=0{,}0020\\,\\mathrm{V}=2{,}0\\,\\mathrm{mV}$."
      },
      {
        "title": "Polung",
        "task": "Im Labor gilt: Leiter von a nach b in Richtung $-y$, $\\vec v$ in $+x$, $\\vec B$ in $+z$. Bestimme die Polung von $U_{ab}=\\varphi_b-\\varphi_a$.",
        "solution": "$\\vec v\\times\\vec B$ zeigt in $-y$. Positive Ladungsträger werden in Richtung b gedrückt; daher ist b positiv gegenüber a und $U_{ab}>0$."
      },
      {
        "title": "Gegenversuch",
        "task": "Sage voraus, was bei einer Feldumkehr und was bei Bewegung parallel zum Feld geschieht.",
        "solution": "Die Feldumkehr kehrt die Spannungspolung um. Bei paralleler Bewegung gilt $\\vec v\\times\\vec B=0$ und die Bewegungsinduktion verschwindet im idealisierten Modell."
      }
    ],
    "extension": "Leite die Spannung aus dem Gleichgewicht elektrischer und magnetischer Kraft ab.",
    "extensionHint": "Im stationären offenen Leiter gilt im Betrag $qE=qvB$ und damit $U=El=Blv$; vor dem Gleichgewicht entsteht eine Ladungstrennung.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
