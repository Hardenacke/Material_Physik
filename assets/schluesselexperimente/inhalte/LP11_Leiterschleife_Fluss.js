window.LESSON = {
  "id": 11,
  "slug": "Leiterschleife_Fluss",
  "short": "Leiterschleife – Induktion durch Flussänderung",
  "subtitle": "Wann wird eine Spannung induziert?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Unterschiedliche Ursachen einer Flussänderung untersuchen und den Spannungsverlauf aus der Änderungsrate erschließen.",
  "hook": "Verschiedene Wege zum gleichen Spannungssignal",
  "impulse": "Kannst du mit zwei unterschiedlichen Eingriffen eine vergleichbare Induktionswirkung erzeugen? Wähle eine prüfbare Form dieses Vergleichs.",
  "history": "Faraday beobachtete $1831$, dass ein zweiter Stromkreis insbesondere beim Ein- und Ausschalten des ersten reagiert. Die Leiterschleife führt zur verallgemeinerten Beschreibung über den magnetischen Fluss. Historischer Hintergrund",
  "setup": "Leiterschleife oder Spule, Magnet beziehungsweise Elektromagnet, empfindliche Spannungsmessung; optional veränderbare Schleifenfläche.",
  "procedure": "Bei ruhender Schleife die magnetische Flussdichte verändern. In einer weiteren Reihe bei konstantem Feld die vom Feld durchsetzte Fläche oder die Orientierung verändern. Ruhende Vergleichszustände aufnehmen.",
  "explanation": "Für ein homogenes Feld und eine ebene Schleife gilt\n\n$$\\Phi=BA\\cos\\alpha,\\qquad U_\\mathrm{ind}=-N\\frac{\\mathrm d\\Phi}{\\mathrm dt}.$$\n\n$\\alpha$ ist der Winkel zwischen Feld und Flächennormale. Bei konstantem $A$ und senkrechtem Feld folgt $U_\\mathrm{ind}=-NA\\,\\mathrm dB/\\mathrm dt$. Die Orientierung der Fläche und die Spannungspolung müssen festgelegt werden.",
  "observation": "Spannungssignale entstehen während der Änderungen. Ihr Vorzeichen wechselt bei umgekehrtem Änderungsverlauf. Ein zeitlich konstantes Magnetfeld erzeugt im unveränderten ruhenden Aufbau keine Induktionsspannung.",
  "diagnose": [
    "Was unterscheidet einen konstanten großen Wert von einer großen zeitlichen Änderungsrate?",
    "Welche Richtung beschreibt die Normale einer ebenen Schleife?"
  ],
  "recap": "Für ein homogenes Feld gilt pro Windung $\\Phi=BA\\cos\\theta$, wobei $\\theta$ zwischen Feld und Normale liegt. Die Induktionsspannung hängt von der zeitlichen Änderung ab.",
  "mini": "Ein Fluss steigt in $0{,}5\\,\\mathrm{s}$ von $0$ auf $1{,}0\\,\\mathrm{mWb}$. Bestimme die mittlere Änderungsrate pro Windung.",
  "diagAnswers": [
    "Wert und Änderungsrate sind verschiedene Größen; ein konstanter Wert hat die Änderungsrate null.",
    "Sie steht senkrecht auf der Schleifenfläche; eine der zwei möglichen Orientierungen ist festzulegen."
  ],
  "miniAnswer": "$2{,}0\\,\\mathrm{mWb/s}$.",
  "openQuestion": "Kannst du mit zwei unterschiedlichen Eingriffen eine vergleichbare Induktionswirkung erzeugen? Wähle eine prüfbare Form dieses Vergleichs.",
  "experiment": "Vergleiche Feldrampe, Flächenänderung und Drehung. Starte jeden Vorgang neu und ordne den Flussverlauf der Spannung zu. Sichere Zustände während und nach einer Änderung.",
  "analysis": "Ein kausaler Vergleich mit dokumentiertem Zeitverlauf und einer Erklärung über Änderungsraten statt nur über Flusswerte.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Ein kausaler Vergleich mit dokumentiertem Zeitverlauf und einer Erklärung über Änderungsraten statt nur über Flusswerte.",
  "peer": "Zeige nur dein Spannungssignal. Kann dein Partner mehrere mögliche Flussänderungen nennen, die dazu passen könnten?",
  "boundary": "Keine unendlich schnellen Sprünge als endliche Messspannung behandeln. Fluss pro Windung und Windungszahl nicht doppelt zählen.",
  "hints": [
    "Feld, Fläche und Orientierung gleichzeitig zu verändern verhindert einen eindeutigen Vergleich. Wähle je Reihe eine Änderung und zwei feste Größen.",
    "Eine positive Steigung ergibt bei derselben Orientierung ein negatives Spannungszeichen. Lege die Polung fest, bevor du Abschnitte zusammenfügst."
  ],
  "limit": "Nicht den Fluss bereits mit der Windungszahl multiplizieren und anschließend erneut mit ihr ableiten. Verschiedene lokale Induktionsursachen bleiben erkennbar.",
  "modelRule": "$\\Phi=BA\\cos\\theta$ pro Windung und $U=-N\\,\\mathrm d\\Phi/\\mathrm dt$ mit rechtshändig zur Normalen festgelegtem Umlaufsinn. Sprungstellen werden über endliche Rampen ersetzt; Spannung nicht numerisch aus verrauschten Bildschirmdaten ableiten.",
  "reference": "Der Fluss steigt pro Windung auf $1{,}0\\,\\mathrm{mWb}$; die gewählte Rampe ergibt $U=-40\\,\\mathrm{mV}$. Im anschließenden konstanten Abschnitt ist $U=0$.",
  "exit": "Eine Schleife ruht vollständig in einem zeitlich konstanten Magnetfeld. Begründe die Induktionsspannung und nenne eine Änderung, die sie ungleich null macht.",
  "criteria": [
    "Konstanter orientierter Fluss und $U=-N\\dot\\Phi=0$ verbunden.",
    "Eine passende Änderung von B, Fläche oder Orientierung mit tatsächlicher zeitlicher Flussänderung genannt."
  ],
  "exitSolution": "Bei festem Feld und ruhender, unveränderter Schleife gilt $\\mathrm d\\Phi/\\mathrm dt=0$, also $U_\\mathrm{ind}=0$. Eine Änderung von Feld, Fläche oder Orientierung geeignet begründen.",
  "product": [
    "Drei getrennte Untersuchungen zu $B$, Fläche und Orientierung mit benannten Konstanten dokumentieren.",
    "Eine stückweise lineare Flusskurve in eine vorzeichenrichtige Spannungskurve übersetzen und Flussbetrag von Änderungsrate unterscheiden."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne die momentane Induktionsspannung der aktuellen Einstellung zur aktuellen Modellzeit.",
  "analysisUnit": "V",
  "analysisHint": "$U=-N\\,\\mathrm d\\Phi/\\mathrm dt$. Beachte den gewählten Modus und ob die Änderung bereits beendet ist.",
  "calcFeedback": "Windungszahl einmal verwenden; beim Drehen tritt zusätzlich die Winkelgeschwindigkeit auf.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Elektrobus",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026GNFEmg1_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Übung zur Änderung der Flussdichte",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/aufgabe/standardaufgabe-zur-induktion-durch-aenderung-der-magnetischen-flussdichte",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/geschichte/faradays-versuche-zur-induktion",
      "note": ""
    }
  ],
  "exam": {
    "title": "Drei Wege zur Induktion",
    "context": "Eine Spule mit $N=20$ Windungen und Fläche $A=0{,}010\\,\\mathrm{m^2}$ steht mit ihrer Flächennormale parallel zum Feld. Das Feld wächst in $0{,}50\\,\\mathrm{s}$ linear von null auf $0{,}10\\,\\mathrm{T}$.",
    "parts": [
      {
        "title": "Fluss",
        "task": "Berechne den Fluss je Windung vor und nach dem Vorgang.",
        "solution": "$\\Phi=BA\\cos\\theta$; anfangs null, am Ende $1{,}0\\cdot10^{-3}\\,\\mathrm{Wb}$. Die Flussverkettung beträgt dann $N\\Phi=0{,}020\\,\\mathrm{Wb}$."
      },
      {
        "title": "Spannung",
        "task": "Berechne die Spannung während und nach der Rampe bei festgelegter positiver Flächennormale in Feldrichtung.",
        "solution": "$U=-N\\Delta\\Phi/\\Delta t=-0{,}040\\,\\mathrm{V}$ während der Rampe. Danach ist der Fluss konstant und $U=0$. Die Windungszahl tritt nur einmal auf."
      },
      {
        "title": "Vergleich beurteilen",
        "task": "Kann in einem zeitlich konstanten Magnetfeld eine Induktionsspannung entstehen? Nenne zwei Möglichkeiten und begründe.",
        "solution": "Ja: Eine Flächenänderung oder eine Drehung verändert $\\Phi=BA\\cos\\theta$. Die Kamera um eine unveränderte Darstellung zu drehen ändert hingegen keinen physikalischen Fluss."
      }
    ],
    "extension": "Leite $U(t)$ für eine gleichförmige Drehung aus der parallelen Stellung mit $\\theta=\\omega t$ ab.",
    "extensionHint": "$\\Phi(t)=BA\\cos(\\omega t)$, also $U(t)=NBA\\omega\\sin(\\omega t)$.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
