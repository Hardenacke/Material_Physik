window.LESSON = {
  "id": 6,
  "slug": "Fadenstrahlrohr",
  "short": "Fadenstrahlrohr",
  "subtitle": "Wie lässt sich die Elektronenmasse bestimmen?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Ladungen und Quantenobjekte",
  "goal": "Aus Spannung, magnetischer Flussdichte und Bahnradius das Verhältnis von Ladung und Masse ermitteln und Richtungsänderungen erklären.",
  "hook": "Eine Kreisbahn als Messinstrument",
  "impulse": "Welche Variation eignet sich, um das Ladungs-Masse-Verhältnis zuverlässig zu erschließen? Wähle einen kontrollierten Vergleich und begründe.",
  "history": "Der Versuch steht in der Tradition der Kathodenstrahlforschung und der Bestimmung des Ladungs-Masse-Verhältnisses durch J. J. Thomson. Die schulische Röhre ist eine spätere, besonders anschauliche Ausführung. Historische Übersicht",
  "setup": "Elektronenstrahlröhre mit Elektronenkanone, verdünntem Gas, Helmholtzspulen, Strom- und Spannungsmessung sowie Skala für den Bahnradius.",
  "procedure": "Beschleunigungsspannung $U$ einstellen. Das Magnetfeld senkrecht zur Anfangsgeschwindigkeit ausrichten. Bahnradius $r$ bei verschiedenen Spannungen und Spulenströmen messen; die Flussdichte $B$ muss bekannt oder kalibriert sein.",
  "explanation": "Für nichtrelativistische Elektronen gilt\n\n$$eU=\\frac12m_ev^2,\\qquad evB=\\frac{m_ev^2}{r},\\qquad \\frac{e}{m_e}=\\frac{2U}{B^2r^2}.$$\n\nMit bekanntem $e$ folgt $m_e$. Die magnetische Kraft ändert die Bewegungsrichtung, verrichtet dabei aber keine Arbeit. Parallaxe und Radiusablesung sind wichtige Unsicherheitsquellen.",
  "observation": "Ohne ausreichendes Magnetfeld verläuft der Strahl annähernd gerade, mit Querfeld kreisförmig. Bei gleicher Spannung wird der Radius mit stärkerem Feld kleiner. Die Gasfüllung macht den Strahlweg durch Leuchterscheinungen sichtbar.",
  "diagnose": [
    "Wie hängt die kinetische Energie eines anfangs langsamen Elektrons vom Betrag der Beschleunigungsspannung ab?",
    "Kann eine Kraft senkrecht zur Geschwindigkeit unmittelbar den Geschwindigkeitsbetrag vergrößern? Begründe."
  ],
  "recap": "Elektrische Beschleunigung und magnetische Ablenkung sind getrennte Vorgänge. Für eine Kreisbahn im homogenen Querfeld wird $|q|vB=mv^2/r$ benutzt.",
  "mini": "Bei unveränderter Geschwindigkeit wird das senkrechte Magnetfeld verdoppelt. Sage den Radiusfaktor voraus.",
  "diagAnswers": [
    "$E_{kin}=eU$ bei vernachlässigbarer Anfangsenergie.",
    "Nein; die Leistung der Kraft ist dann null, obwohl die Richtung verändert werden kann."
  ],
  "miniAnswer": "Der Radius halbiert sich.",
  "openQuestion": "Welche Variation eignet sich, um das Ladungs-Masse-Verhältnis zuverlässig zu erschließen? Wähle einen kontrollierten Vergleich und begründe.",
  "experiment": "Untersuche die Radiusabhängigkeit von Spannung und Feld zunächst bei senkrechtem Eintritt. Erkläre danach im drehbaren Raumbild den schrägen Eintritt. Kamera und physikalische Parameter bleiben getrennt.",
  "analysis": "Berechnung des Ladungs-Masse-Verhältnisses und eine begründete Richtungs- beziehungsweise Radiusvorhersage.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Berechnung des Ladungs-Masse-Verhältnisses und eine begründete Richtungs- beziehungsweise Radiusvorhersage.",
  "peer": "Kannst du eine Einstellung nennen, bei der die einfache Kreisbahnformel nicht zu deiner gemessenen Darstellung passt? Begründe mit den Vektoren.",
  "boundary": "Die Kreisbahnauswertung bleibt auf senkrechten Einschuss begrenzt. Für schräge Bahnen gilt das festgelegte Komponentenmodell.",
  "hints": [
    "Wird aus dem Spulenstrom ohne Kalibrierung direkt eine Flussdichte? Lege vor dem Messen fest, wie der Strom in einen Feldwert übersetzt wird.",
    "Du hast magnetische Arbeit zur Energie addiert. Trenne zuerst die elektrische Energiebilanz von der magnetischen Richtungsänderung."
  ],
  "limit": "Bei parallelem Eintritt entsteht keine Kreisbahn. Die Verhältnisbestimmung mit Radius ist dort nicht möglich. Die Modelluhr ist stark verlangsamt; die räumliche Skizze ist keine Längenskala.",
  "modelRule": "$v=\\sqrt{2eU/m_e}$; $r=m_ev_\\perp/(eB)$; Kreisbahnauswertung nur für $v_\\parallel=0$. Bei schrägem Einschuss bleibt $v_\\parallel$ konstant; negative Ladung im Kreuzprodukt beachten.",
  "reference": "Bei den Standardwerten $r\\approx4{,}769\\,\\mathrm{cm}$ und $e/m_e\\approx1{,}75882\\cdot10^{11}\\,\\mathrm{C/kg}$. Vierfache Spannung verdoppelt den Radius im angegebenen Modell.",
  "exit": "Ein Elektron tritt senkrecht in dasselbe homogene Magnetfeld ein. Seine nichtrelativistische Beschleunigungsspannung wird vervierfacht. Sage den Radiusfaktor voraus und begründe.",
  "criteria": [
    "$r'=2r$ bei unverändertem B benannt.",
    "Begründung $v\\propto\\sqrt U$ und $r\\propto v$; senkrechten Eintritt und klassische Beschleunigung berücksichtigt."
  ],
  "exitSolution": "Bei senkrechtem Einschuss und nichtrelativistischer Beschleunigung gilt $r\\propto\\sqrt U/B$, daher bei vierfacher Spannung $r'=2r$.",
  "product": [
    "Bei bekannter Feldkalibrierung mindestens drei Radiusmessungen mit Spannung und Feldwert sichern.",
    "$e/m_e$ aus Energie und Querfeldkreisbahn herleiten; relative Unsicherheit aus Spannungs-, Feld- und Radiusablesung begründen."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme aus dem aktuellen Radius und Eintrittswinkel $e/m_e$ als Zahlenwert in Vielfachen von $10^{11}\\,\\mathrm{C/kg}$. Wähle einen Winkel größer null.",
  "analysisUnit": "10^{11}\\,\\mathrm{C/kg}",
  "analysisHint": "$e/m_e=2U\\sin^2\\alpha/(B^2r^2)$. Für $90^\\circ$ ist der Sinusfaktor eins.",
  "calcFeedback": "Setze die magnetische Flussdichte in Tesla und den Radius in Meter ein.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Versuchsauswertung zum Fadenstrahlrohr",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/bewegte-ladungen-feldern/aufgabe/versuchsauswertung-zum-fadenstrahlrohr",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "IQB-Abitur: Härtung von Lacken",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026GNFEmg3_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historische Übersicht",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/bewegte-ladungen-feldern/geschichte",
      "note": ""
    }
  ],
  "exam": {
    "title": "Das Elektron auf einer Kreisbahn",
    "context": "Elektronen werden durch $U=200\\,\\mathrm{V}$ beschleunigt und treten senkrecht in $B=1{,}00\\,\\mathrm{mT}$ ein. Der gemessene Bahnradius beträgt $r=4{,}77\\,\\mathrm{cm}$. Nichtrelativistische Bewegung wird vorausgesetzt.",
    "parts": [
      {
        "title": "Wirkung des Felds",
        "task": "Erkläre die Kreisbewegung und begründe, weshalb das Magnetfeld den Geschwindigkeitsbetrag nicht vergrößert.",
        "solution": "$\\vec F_L=q\\vec v\\times\\vec B$ steht senkrecht zur Geschwindigkeit. Sie ändert die Bewegungsrichtung und verrichtet keine Arbeit."
      },
      {
        "title": "Verhältnis bestimmen",
        "task": "Leite $e/m_e=2U/(B^2r^2)$ her und berechne den Wert.",
        "solution": "Aus $eU=m_ev^2/2$ und $evB=m_ev^2/r$ folgt die Formel. Eingesetzt ergibt sich $e/m_e\\approx1{,}758\\cdot10^{11}\\,\\mathrm{C/kg}$."
      },
      {
        "title": "Schräger Eintritt",
        "task": "Beschreibe die Bahn bei Eintrittswinkel $30^\\circ$ zum Feld und vergleiche den Radius mit dem senkrechten Eintritt.",
        "solution": "Es entsteht eine Schraubenbahn aus gleichförmiger Bewegung parallel zum Feld und Kreisbewegung senkrecht dazu. $r\\propto v_\\perp=v\\sin30^\\circ$; der Radius halbiert sich."
      }
    ],
    "extension": "Bestimme die Ganghöhe bei $30^\\circ$.",
    "extensionHint": "$s=v\\cos30^\\circ\\cdot2\\pi m_e/(eB)\\approx0{,}260\\,\\mathrm{m}$.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
