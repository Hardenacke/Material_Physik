window.LESSON = {
  "id": 26,
  "slug": "Halbwertszeit",
  "short": "Halbwertszeitmessung eines radioaktiven Zerfalls",
  "subtitle": "Eine Halbwertszeit aus zufälligen Ereignissen",
  "course": "GK · mit LK-Vertiefung",
  "category": "Atome, Strahlung und Materie",
  "goal": "Aus einer korrigierten Messkurve eine Halbwertszeit bestimmen und Streuungen einzelner Messungen erklären.",
  "hook": "Wie zufällig darf eine Zerfallskurve aussehen?",
  "impulse": "Welche Unterschiede zweier Messreihen sind noch mit demselben Zerfallsmodell vereinbar? Lege vorab fest, was du vergleichen möchtest.",
  "history": "Zeitabhängige Aktivitätsmessungen führten von der Entdeckung der Radioaktivität zur Beschreibung charakteristischer Zerfallsgesetze. Der schulische Barium-Versuch ist eine spätere Messanordnung für diese grundlegende Gesetzmäßigkeit. Versuchsmaterial",
  "setup": "Beim Beispielversuch eine abgetrennte Probe mit metastabilem ${}^{137\\mathrm m}\\mathrm{Ba}$, Zählrohr und zeitaufgelöste Zählelektronik. Alternativ das IBE der FU Berlin/QUA-LiS verwenden.",
  "procedure": "Nach Bereitstellung der Probe unverzüglich in gleich langen Zeitintervallen zählen. Hintergrund bestimmen und die Messgeometrie beibehalten. Im IBE ist die Darstellung zeitgerafft.",
  "explanation": "Für einen einstufigen Zerfall mit konstantem Nachweisfaktor gilt\n\n$$z_\\mathrm{netto}(t)=z_0e^{-\\kappa t},\\qquad T_{1/2}=\\frac{\\ln2}{\\kappa}.$$\n\nDas IBE liefert ungefähr $155\\,\\mathrm{s}$; der dort angegebene Literaturwert ist $153{,}6\\,\\mathrm{s}$. Gemessen wird der Übergang des metastabilen Bariumzustands, nicht eine Radioaktivität des stabilen Bariumgrundzustands. Bei langen Zählintervallen sind Intervallmittelwerte statt momentaner Raten zu beachten.",
  "observation": "Die Zählrate fällt im zeitlichen Mittel ab, während einzelne Messwerte streuen. Bei längerer Messung nähert sie sich dem Hintergrund.",
  "diagnose": [
    "Was unterscheidet eine Aussage über einen einzelnen Zerfall von einer Aussage über viele gleichartige Kerne?",
    "Eine Rate halbiert sich in gleichen Zeitabständen. Wie verändert sie sich nach zwei solchen Abständen?"
  ],
  "recap": "Halbwertszeit beschreibt eine Eigenschaft des Zerfallsmodells, nicht den Zeitpunkt jedes einzelnen Kerns. Aktivität, registrierte Zählrate und Anzahl verbleibender Kerne sind unterschiedliche Größen.",
  "mini": "Ein Modell hat $T_{1/2}=150\\,\\mathrm{s}$. Welcher Anteil bleibt im Erwartungswert nach $300\\,\\mathrm{s}$ übrig?",
  "diagAnswers": [
    "Der Einzelzeitpunkt ist zufällig; für viele Kerne sind Wahrscheinlichkeits- und Erwartungsaussagen möglich.",
    "Sie sinkt auf ein Viertel des Ausgangswerts."
  ],
  "miniAnswer": "Ein Viertel.",
  "openQuestion": "Welche Unterschiede zweier Messreihen sind noch mit demselben Zerfallsmodell vereinbar? Lege vorab fest, was du vergleichen möchtest.",
  "experiment": "Übernimm eine vollständige Intervallreihe und werte sie nach Untergrundabzug aus. Vergleiche kleine und große Anfangsmengen sowie verschiedene Intervallbreiten. Benutze eine neue Stichprobe für die Streuung, nicht als Ersatz für eine begründete Auswertung.",
  "analysis": "Eine Halbwertszeit mit erläutertem Messweg und eine Erklärung von Einzelzufall gegenüber Erwartungswert.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine Halbwertszeit mit erläutertem Messweg und eine Erklärung von Einzelzufall gegenüber Erwartungswert.",
  "peer": "Würde eine zweite Anfangsaktivität die Halbwertszeit ändern? Nennt gemeinsam eine Messung, die eure Antwort stützen könnte.",
  "boundary": "Zählungen sind Intervallwerte, keine punktgenauen Aktivitäten. Die Übung mit 150 Sekunden bleibt vom realen Barium-Versuch getrennt.",
  "hints": [
    "Sehr kurze Intervalle liefern wenige Ereignisse, sehr lange verwischen den Verlauf. Begründe deinen Kompromiss aus Zeitauflösung und Zählzahl.",
    "Suche die Halbierung der korrigierten Rate und nicht der Rohzählrate. Vergleiche mehrere Zeitabschnitte statt nur einen Punkt."
  ],
  "limit": "Endliche Population mit Binomialzerfall, gewählter Übungs-Halbwertszeit 150 s, Nachweiswahrscheinlichkeit 0,5 und Poisson-Untergrund $0{,}3\\,\\mathrm{s^{-1}}$. Kein Isotop wird dadurch identifiziert.",
  "modelRule": "$\\kappa=\\ln2/T_{1/2}$; $D_j\\sim\\operatorname{Bin}(N_j,1-e^{-\\kappa\\Delta t})$, $N_{j+1}=N_j-D_j$; Nachweise $M_j\\sim\\operatorname{Bin}(D_j,\\varepsilon)$ plus $B_j\\sim\\operatorname{Pois}(b\\Delta t)$. Erwartete Intervallzählung: $\\varepsilon N_0(e^{-\\kappa t_j}-e^{-\\kappa(t_j+\\Delta t)})+b\\Delta t$.",
  "reference": "Der Zufallsstartwert reproduziert denselben Browserlauf. Die browserseitige Mulberry32-Folge unterscheidet sich von früheren Python-Referenzfolgen; verglichen werden physikalische Modelle und statistische Größen.",
  "exit": "Eine zweite Probe desselben Isotops startet mit $2A_0$ statt $A_0$. Vergleiche die Halbwertszeiten und beide erwarteten Aktivitäten nach zwei Halbwertszeiten.",
  "criteria": [
    "Gleiche Halbwertszeit für dasselbe Isotop trotz anderer Anfangsaktivität.",
    "Nach zwei Halbwertszeiten $A_1=A_0/4$ und $A_2=A_0/2$; die zweite bleibt doppelt so aktiv."
  ],
  "exitSolution": "Die Halbwertszeit bleibt gleich. Für eine verdoppelte Anfangsaktivität $2A_0$ gilt nach zwei Halbwertszeiten $A=A_0/2$, gegenüber $A_0/4$ der ursprünglichen Probe zur selben Zeit.",
  "product": [
    "Eine Zeitreihe mit mindestens zehn Messintervallen und eigener Hintergrundmessung dokumentieren; korrigierte Raten aus Rohdaten rekonstruieren.",
    "Halbwertszeit aus mehreren Abschnitten beziehungsweise einer passenden Anpassung erschließen und Anfangsaktivität von Halbwertszeit sowie Einzelzufall unterscheiden."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Schätze aus deiner großen Anfangspopulation die Halbwertszeit. Diese grobe Selbstkontrolle akzeptiert einen Bereich um den Modellwert; begründe zusätzlich deine Auswertung.",
  "analysisUnit": "s",
  "analysisHint": "Untergrund abziehen, zeitliche Halbierung vergleichen oder $\\ln(R_\\mathrm{net}/R_\\mathrm{ref})$ gegen $t$ auftragen. Nichtpositive Werte nicht logarithmieren.",
  "calcFeedback": "Verwende mehrere Intervalle; ein einzelnes schwankendes Verhältnis ist kein belastbarer Fit.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Barium-Halbwertszeit als IBE",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-einfuehrung/versuche/bestimmung-der-halbwertszeit-von-137rmmrmba-ibe-der-fu-berlinqua-lis-nrw",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Abitur BY 2026: Vermisste Kapsel",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-fortfuehrung/aufgabe/vermisste-radioaktive-kapsel-abitur-2026-ga-a3",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Auswerten von Zerfallskurven",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-fortfuehrung/grundwissen/auswerten-von-zerfallskurven",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine Halbwertszeit aus Zähldaten",
    "context": "In gleichen kurzen Intervallen werden näherungsweise konstante Raten erfasst. Für die Intervallmitten $t=0$, $150$ und $300\\,\\mathrm{s}$ betragen die Rohzählraten $20{,}3$, $10{,}3$ und $5{,}3\\,\\mathrm{s^{-1}}$. Der konstante Untergrund ist $0{,}30\\,\\mathrm{s^{-1}}$.",
    "parts": [
      {
        "title": "Netto und Halbwertszeit",
        "task": "Bestimme die Nettozählraten und $T_{1/2}$.",
        "solution": "Netto: $20{,}0$, $10{,}0$, $5{,}0\\,\\mathrm{s^{-1}}$. Die Rate halbiert sich alle $150\\,\\mathrm{s}$; daher $T_{1/2}=150\\,\\mathrm{s}$."
      },
      {
        "title": "Zerfallskonstante und Vorhersage",
        "task": "Berechne $\\lambda$ und die erwartete Rohzählrate bei $600\\,\\mathrm{s}$.",
        "solution": "$\\lambda=\\ln2/T_{1/2}\\approx4{,}62\\cdot10^{-3}\\,\\mathrm{s^{-1}}$. Nach vier Halbwertszeiten ist die Nettozählrate $1{,}25\\,\\mathrm{s^{-1}}$, die Rohzählrate $1{,}55\\,\\mathrm{s^{-1}}$."
      },
      {
        "title": "Zufall und Messung",
        "task": "Erläutere, warum die Halbwertszeit keine exakte Vorhersage des nächsten einzelnen Zerfalls erlaubt und welche Messbedingungen konstant bleiben müssen.",
        "solution": "Die Halbwertszeit beschreibt die statistische Entwicklung vieler Kerne. Einzelne Zerfallszeitpunkte sind zufällig. Geometrie, Nachweiswahrscheinlichkeit und Untergrundmodell müssen vergleichbar sein; bei langen Intervallen ist die zeitliche Mittelung zu berücksichtigen."
      }
    ],
    "extension": "Leite die mittlere Nettozählrate eines endlichen Intervalls $[t,t+\\Delta t]$ aus $A(t)=A_0e^{-\\lambda t}$ her.",
    "extensionHint": "$\\bar R=\\varepsilon A_0e^{-\\lambda t}(1-e^{-\\lambda\\Delta t})/(\\lambda\\Delta t)$. Der Mittelpunktswert ist nur eine Näherung.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
