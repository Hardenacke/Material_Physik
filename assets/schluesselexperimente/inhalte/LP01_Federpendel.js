window.LESSON = {
  "id": 1,
  "slug": "Federpendel",
  "short": "Federpendel",
  "subtitle": "Was bestimmt die Periodendauer?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Schwingungen und Wellen",
  "goal": "Den Einfluss von Masse und Federkonstante getrennt untersuchen und dieselbe unbekannte Feder statisch sowie dynamisch bestimmen.",
  "hook": "Zwei Messwege, eine Feder",
  "impulse": "Wie kannst du die unbekannte Feder möglichst überzeugend bestimmen? Wähle einen ersten Messweg und begründe, wie du ihn anschließend unabhängig prüfen willst.",
  "history": "Das Experiment verbindet Hookes Untersuchungen zur Elastizität im siebzehnten Jahrhundert mit der klassischen Bewegungslehre. Es ist ein Grundmodell harmonischer Schwingungen, kein Nachbau eines einzigen historischen Entdeckungsversuchs. Historischer Hintergrund",
  "setup": "Schraubenfeder am Stativ, Massestück, Maßstab und Zeitmessung; optional Bewegungssensor oder Videoauswertung.",
  "procedure": "Federkonstante statisch bestimmen. Den Körper aus der Gleichgewichtslage auslenken und loslassen. Die Zeit mehrerer vollständiger Schwingungen messen; Masse und Anfangsauslenkung getrennt variieren.",
  "explanation": "Für die Auslenkung $x$ relativ zur Gleichgewichtslage gilt idealisiert\n\n$$F_\\mathrm{res}=-Dx,\\qquad T=2\\pi\\sqrt{\\frac{m}{D}}.$$\n\nIm $m$-$T^2$-Diagramm erwartet man eine Gerade mit Steigung $4\\pi^2/D$. Feder-Eigenmasse und Reibung begrenzen das Modell. Beim vertikalen Pendel ist die Gewichtskraft bereits in der Gleichgewichtslage berücksichtigt.",
  "observation": "Die Bewegung wiederholt sich annähernd periodisch. Eine größere Masse verlängert die Periodendauer. Bei nicht zu großen Auslenkungen ändert eine andere Amplitude die Periodendauer kaum; real nimmt die Amplitude allmählich ab.",
  "diagnose": [
    "Du misst für zehn vollständige Schwingungen $8{,}0\\,\\mathrm{s}$. Bestimme eine Periodendauer.",
    "Eine Last dehnt eine Feder um $2\\,\\mathrm{cm}$. Welche beiden Größen brauchst du, um die Federkonstante zu bestimmen?"
  ],
  "recap": "Dehnung $s$ wird von der unbelasteten Länge aus gemessen. Die Schwingungsauslenkung $x$ beginnt an der belasteten Ruhelage. Für mehrere vollständige Perioden gilt $T=t_n/n$.",
  "mini": "Eine zusätzliche Kraft von $0{,}60\\,\\mathrm{N}$ vergrößert die Dehnung um $2{,}0\\,\\mathrm{cm}$. Bestimme $D$.",
  "diagAnswers": [
    "$T=0{,}80\\,\\mathrm{s}$.",
    "Lastkraft und Dehnung gegenüber der unbelasteten Feder; $D=F/s$."
  ],
  "miniAnswer": "$D=30\\,\\mathrm{N/m}$.",
  "openQuestion": "Wie kannst du die unbekannte Feder möglichst überzeugend bestimmen? Wähle einen ersten Messweg und begründe, wie du ihn anschließend unabhängig prüfen willst.",
  "experiment": "Wähle zuerst eine Feder und verändere die Masse. Sichere mindestens drei Zustände. Vergleiche Dehnung und Zehnperiodenzeit; wechsle erst danach zu einer Vergleichsfeder. Für eine eigene Zeitablesung nutze Modelluhr und Phasengleichheit.",
  "analysis": "Eine begründete Federkonstante aus beiden Verfahren und ein gesonderter Vergleich der Federhärte; Abweichungen werden mit dem eigenen Messweg erklärt.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine begründete Federkonstante aus beiden Verfahren und ein gesonderter Vergleich der Federhärte; Abweichungen werden mit dem eigenen Messweg erklärt.",
  "peer": "Welche Messung deines Partners würde dich am ehesten überzeugen, und welche zusätzliche Messung würdest du noch verlangen?",
  "boundary": "Unbekannte Feder und Vergleichsfedern nicht vertauschen. Für andere Periodenzahlen bleibt dieselbe Beziehung T gleich Gesamtzeit durch Periodenzahl maßgeblich.",
  "hints": [
    "Änderst du neben der Masse auch die Feder? Wähle zunächst eine Feder und einen gleichartigen Startzustand für alle Durchläufe.",
    "Ergeben die beiden Verfahren verschiedene Werte? Prüfe zuerst die Umrechnung der statischen Dehnung und die Achsenzuordnung beim dynamischen Diagramm."
  ],
  "limit": "Die statische Dehnung wird nicht als Schwingungsamplitude benutzt. Ein gemessener Unterschied belegt zunächst Ablese- oder Modellabweichung, nicht eine neue Federkonstante.",
  "modelRule": "$s_0=mg/D$, $x(t)=A\\cos(2\\pi t/T)$ und $T=2\\pi\\sqrt{m/D}$. Standardmodell: Feder ohne Eigenmasse und ohne Dämpfung.",
  "reference": "Bei $m=0{,}10\\,\\mathrm{kg}$: $s_0=3{,}27\\,\\mathrm{cm}$ und $T=0{,}362760\\,\\mathrm{s}$; zehn Perioden dauern $3{,}62760\\,\\mathrm{s}$.",
  "exit": "Für dieselbe ideale Feder wird die Masse von $m$ auf $4m$ geändert. Sage den Faktor der Periodendauer voraus und begründe mit deinem Diagramm oder dem Modellzusammenhang.",
  "criteria": [
    "$T'/T=2$ richtig benannt.",
    "Begründung über $T^2\\propto m$ oder $T\\propto\\sqrt m$ bei derselben Feder."
  ],
  "exitSolution": "Bei gleicher Feder gilt $T(4m)=2T(m)$. Für das übergeordnete Ziel zusätzlich beide bestimmten Werte von $D$ mit Messmethode vergleichen.",
  "product": [
    "Mindestens drei Massen mit wiederholter Zeitmessung; $m$ auf der Abszisse, $T^2$ auf der Ordinate. Danach bei festem m den Einfluss zweier Federhärten vergleichen.",
    "$D$ aus $\\Delta F/\\Delta s$ und aus $4\\pi^2/\\text{Steigung}$ bestimmen; Abweichung mit Messauflösung begründen."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme für die aktuell gewählte Feder $D$ aus der statischen Dehnung oder aus der Zehnperiodenzeit deiner Messkarte.",
  "analysisUnit": "N/m",
  "analysisHint": "$D=mg/s$ oder $D=4\\pi^2m/(t_{10}/10)^2$.",
  "calcFeedback": "Prüfe den Nullpunkt der Dehnung und die Zahl vollständiger Perioden.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Erdbebenwellen",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026GNSWmg2_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/mechanik/kraft-und-das-gesetz-von-hooke/geschichte/robert-hooke",
      "note": ""
    },
    {
      "label": "LEIFI: Untersuchung eines Federpendels",
      "url": "https://www.leifiphysik.de/mechanik/mechanische-schwingungen/aufgabe/untersuchung-eines-federpendels",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine Feder auf zwei Prüfständen",
    "context": "Eine Feder wird durch eine zusätzliche Kraft $0{,}60\\,\\mathrm{N}$ um $2{,}0\\,\\mathrm{cm}$ verlängert. Mit einer Schwingungsmasse $m=0{,}150\\,\\mathrm{kg}$ dauern zehn vollständige Perioden $4{,}44\\,\\mathrm{s}$. Die Feder werde als massefrei angenommen.",
    "parts": [
      {
        "title": "Messverfahren erklären",
        "task": "Beschreibe, wie du die unbelastete Länge, die belastete Ruhelage und eine vollständige Periode unterscheidest.",
        "solution": "Die statische Dehnung bezieht sich auf die unbelastete Feder. Die Schwingungsauslenkung bezieht sich auf die belastete Ruhelage. Eine Periode endet bei gleicher Lage und gleicher Bewegungsrichtung."
      },
      {
        "title": "Zwei Werte bestimmen",
        "task": "Berechne die Federkonstante statisch und dynamisch. Vergleiche die Werte.",
        "solution": "$D_\\mathrm{stat}=0{,}60/0{,}020=30\\,\\mathrm{N/m}$. Mit $T=0{,}444\\,\\mathrm{s}$ folgt $D_\\mathrm{dyn}=4\\pi^2m/T^2\\approx30{,}0\\,\\mathrm{N/m}$. Die Werte sind innerhalb der Rundung vereinbar."
      },
      {
        "title": "Eine Behauptung beurteilen",
        "task": "Eine Gruppe behauptet: „Doppelte Anfangsauslenkung bedeutet doppelte Periodendauer.“ Beurteile diese Aussage und nenne eine Modellgrenze.",
        "solution": "Im linearen idealen Modell ist $T=2\\pi\\sqrt{m/D}$ amplitudenunabhängig. Die Aussage trifft dort nicht zu. Große Verformung, Feder-Eigenmasse oder Reibung können das Modell begrenzen."
      }
    ],
    "extension": "Leite die Differentialgleichung für die Bewegung um die Ruhelage her und erläutere, weshalb $mg$ im resultierenden Term nicht mehr gesondert erscheint.",
    "extensionHint": "$m\\ddot x=-Dx$; die konstante Gewichtskraft wird durch die statische Federvorspannung kompensiert.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
