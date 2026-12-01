window.LESSON = {
  "id": 28,
  "slug": "Michelson",
  "short": "Michelson-Interferometer",
  "subtitle": "Kleine Wege mit Licht vermessen",
  "course": "LK",
  "category": "Atome, Strahlung und Materie",
  "goal": "Aus der Änderung eines Interferenzsignals eine Spiegelverschiebung bestimmen und den doppelten Lichtweg erklären.",
  "hook": "Ein Signal als Lineal nutzen",
  "impulse": "Wie könntest du einen kleinen Spiegelweg aus einem Signal erschließen? Wähle selbst eine sinnvolle Startphase und Zählstrategie.",
  "history": "Michelsons Interferometer wurde unter anderem im Michelson-Morley-Experiment von $1887$ zur Prüfung einer erwarteten Ätherdrift eingesetzt. Das schulische Messen einer Spiegelverschiebung ist davon als anderer Versuchszweck zu unterscheiden. Historischer Hintergrund",
  "setup": "Kohärente Lichtquelle, Strahlteiler, zwei annähernd senkrechte Arme mit Spiegeln und gemeinsamer Schirm beziehungsweise Detektor; ein Spiegel ist fein verstellbar.",
  "procedure": "Teilstrahlen überlagern und einen Spiegel kontrolliert verschieben. Die Zahl vorbeiziehender Interferenzperioden zählen.",
  "explanation": "Eine Spiegelverschiebung $\\Delta x$ verändert den Hin- und Rückweg zusammen um $2\\Delta x$. Werden $m$ vollständige Interferenzperioden gezählt, gilt\n\n$$2\\Delta x=m\\lambda.$$\n\nEin Wechsel vom Maximum zum benachbarten Minimum entspricht einer halben Interferenzperiode. Brechungsindexänderungen und mechanische Schwingungen beeinflussen die Messung.",
  "observation": "Helle und dunkle Bereiche wandern beziehungsweise die Detektorintensität schwankt periodisch. Bereits kleine Spiegelverschiebungen ändern das Muster.",
  "diagnose": [
    "Wie groß ist die Änderung des Hin- und Rückwegs zusammen, wenn ein Endspiegel um $\\Delta x$ verschoben wird?",
    "Was ist eine volle Interferenzperiode im Unterschied zu einem Maximum-Minimum-Wechsel?"
  ],
  "recap": "Ein Spiegel wird auf Hin- und Rückweg erreicht. Die Intensität an einem festgelegten Ausgang hängt vom relativen optischen Weg und einer Grundphase ab.",
  "mini": "Bei $\\lambda=600\\,\\mathrm{nm}$ wird ein Spiegel um $300\\,\\mathrm{nm}$ verschoben. Wie viele vollständige Signalperioden entsprechen dem?",
  "diagAnswers": [
    "$2\\Delta x$ im passenden geraden Arm.",
    "Eine volle Periode führt zur gleichen Signalphase zurück; Maximum zu Minimum ist eine halbe Periode."
  ],
  "miniAnswer": "Einer vollständigen Periode.",
  "openQuestion": "Wie könntest du einen kleinen Spiegelweg aus einem Signal erschließen? Wähle selbst eine sinnvolle Startphase und Zählstrategie.",
  "experiment": "Variiere den Spiegelweg und vergleiche die vollständigen Intensitätsperioden mit der optischen Wegänderung. Im verdeckten Modus kann dein Partner eine Einstellung wählen; bestimme den Weg aus der Periodenzahl.",
  "analysis": "Eine aus Weg und Periodenzahl konsistente Begründung mit dem Faktor zwei.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine aus Weg und Periodenzahl konsistente Begründung mit dem Faktor zwei.",
  "peer": "Welche Zählverwechslung könnte einen um den Faktor zwei falschen Weg erzeugen, obwohl dein Signalbild richtig aussieht?",
  "boundary": "Gleiche Signalphase und Maximum-Minimum-Wechsel unterscheiden. Das feste Ausgangssignal berechnet keine zusätzlichen räumlichen Schirmringe.",
  "hints": [
    "Du zählst Maximum zu Minimum als ganze Periode. Markiere zwei aufeinanderfolgende gleiche Signalphasen.",
    "Der mechanische Weg wurde direkt als Gangunterschied eingesetzt. Zeichne die zusätzliche Strecke auf Hinweg und Rückweg getrennt."
  ],
  "limit": "Kohärente gleich starke Teilstrahlen; konstante Wellenlänge 600 nm, ideale Intensitätsform. Der verdeckte Weg ist eine didaktische Ansicht, kein Zugriffsschutz.",
  "modelRule": "$I/I_{max}=[1+V\\cos(4\\pi\\Delta x/\\lambda+\\varphi_0)]/2$; Periodenzahl aus der Phasenänderung am festgelegten Ausgang. Keine zusätzliche Schirmringgeometrie ohne ein weiteres Wellenfrontmodell.",
  "reference": "$300\\,\\mathrm{nm}$ Spiegelweg entsprechen einer, $3\\,\\mathrm{\\mu m}$ zehn vollständigen Intensitätsperioden.",
  "exit": "Eine Spiegelverschiebung um eine halbe Wellenlänge erzeugt eine volle Interferenzperiode. Begründe den Faktor zwei mit dem Strahlengang.",
  "criteria": [
    "Optische Wegänderung $2\\Delta x=\\lambda$ gezeigt.",
    "Eine volle Signalperiode und nicht nur einen Maximum-Minimum-Wechsel zugeordnet."
  ],
  "exitSolution": "Eine Spiegelverschiebung $\\Delta x=\\lambda/2$ ändert Hin- und Rückweg zusammen um $\\lambda$; dies entspricht einer vollständigen Signalperiode am festgelegten Ausgang.",
  "product": [
    "Beide Interferometerarme mit Hin- und Rückweg beschriften und vollständige Perioden bei definierten Spiegelwegen zählen.",
    "Aus $2\\Delta x=N\\lambda$ eine Verschiebung beziehungsweise Wellenlänge bestimmen und die feste Ausgangsphase angeben."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme aus der gezählten Periodenzahl die Änderung des optischen Wegunterschieds der aktuellen Einstellung.",
  "analysisUnit": "nm",
  "analysisHint": "$\\Delta s=N\\lambda=2\\Delta x$ mit $\\lambda=600\\,\\mathrm{nm}$.",
  "calcFeedback": "Hin- und Rückweg verursachen den Faktor zwei.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2022: Interferometer",
      "url": "https://www.leifiphysik.de/optik/beugung-und-interferenz/aufgabe/interferometer-abitur-2022-ph11-1-a2",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/relativitaetstheorie/spezielle-relativitaetstheorie/geschichte/albert-abraham-michelson-1852-1931-und-edward-williams-morley-1838-1923",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine winzige Spiegelbewegung",
    "context": "Ein Michelson-Interferometer verwendet Licht mit $\\lambda=600\\,\\mathrm{nm}$. Beim gleichförmigen Verschieben eines Endspiegels durchlaufen $N=10$ vollständige Helligkeitsperioden den Messpunkt. Anfangs- und Endzustand haben dieselbe Phase.",
    "parts": [
      {
        "title": "Geometrie",
        "task": "Begründe den Faktor zwei zwischen Spiegelweg und Änderung des optischen Wegunterschieds.",
        "solution": "Das Licht legt den veränderten Arm hin und zurück zurück. Bei Spiegelverschiebung $\\Delta x$ ändert sich der optische Wegunterschied um $2\\Delta x$."
      },
      {
        "title": "Weg bestimmen",
        "task": "Berechne die Spiegelverschiebung und die Änderung des optischen Wegunterschieds.",
        "solution": "$N\\lambda=2\\Delta x$; also $\\Delta x=3{,}00\\,\\mathrm{\\mu m}$ und $\\Delta s=6{,}00\\,\\mathrm{\\mu m}$. Gezählt werden vollständige Intensitätsperioden, keine einzelnen Hell-Dunkel-Wechsel."
      },
      {
        "title": "Messung beurteilen",
        "task": "Eine einzelne Intensitätsmessung soll die Bewegungsrichtung und die absolute Spiegelposition liefern. Beurteile dies.",
        "solution": "$I\\propto1+\\cos\\Delta\\varphi$ ist periodisch und gerade. Eine einzelne Intensität ist für Richtung und absolute Position mehrdeutig. Zeitlicher Verlauf, Referenz oder zusätzliche phasenversetzte Detektion sind nötig."
      }
    ],
    "extension": "Leite $I(\\Delta x)$ für gleich starke kohärente Teilstrahlen bei anfänglichem Maximum her.",
    "extensionHint": "$I/I_\\mathrm{max}=[1+\\cos(4\\pi\\Delta x/\\lambda)]/2$. Die Wegperiode beträgt $\\lambda/2$.",
    "level": "LK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
