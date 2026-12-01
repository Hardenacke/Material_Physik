window.LESSON = {
  "id": 5,
  "slug": "Millikan",
  "short": "Millikan-Versuch",
  "subtitle": "Gibt es eine kleinste Ladungsportion?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Ladungen und Quantenobjekte",
  "goal": "Die Ladung schwebender Tröpfchen bestimmen und aus einer Sammlung von Ladungsbeträgen eine Quantelungsstruktur erkennen.",
  "hook": "Ladungsdetektiv mit unsicheren Daten",
  "impulse": "Wie viele und welche Tröpfchen brauchst du, bevor du einen gemeinsamen Grundbetrag plausibel findest? Begründe deine Auswahl.",
  "history": "Millikan und Harvey Fletcher untersuchten etwa $1909$ bis $1911$ geladene Öltröpfchen. Ihre Arbeiten ermöglichten eine präzise Bestimmung der Elementarladung und stützten die Ladungsquantelung. Europa-Universität Flensburg",
  "setup": "Horizontaler Plattenkondensator mit regelbarer Spannung, Ölzerstäuber, seitliche Beleuchtung und Beobachtungsmikroskop; im Unterricht auch vereinfachte Daten oder Simulation.",
  "procedure": "Einzelne Tröpfchen beobachten und die Spannung bis zum Schweben einstellen. Für unterschiedliche Tröpfchen Ladungen bestimmen; bei der realen Methode wird die Tröpfchengröße aus der Bewegung ohne Feld erschlossen.",
  "explanation": "Im Schwebezustand gilt\n\n$$|q|\\frac{U}{d}=F_G-F_A.$$\n\nBei vernachlässigtem Auftrieb und bekannter Masse ergibt sich $|q|\\approx mgd/U$. Aus vielen Tröpfchen folgt $|q|=ne$ innerhalb der Messunsicherheit. Eine einzelne schwebende Kugel weist die Quantelung noch nicht nach; unbekannte Tröpfchenmassen dürfen nicht einfach gleichgesetzt werden.",
  "observation": "Tröpfchen steigen, sinken oder schweben. Die ermittelten Ladungsbeträge häufen sich nahe ganzzahligen Vielfachen eines gemeinsamen Grundbetrags.",
  "diagnose": [
    "Welche Richtung hat die elektrische Kraft auf eine negative Ladung im nach oben gerichteten Feld?",
    "Welche Bedingung erfüllt die resultierende Kraft beim Schweben?"
  ],
  "recap": "Für eine Ladung gilt $\\vec F_E=q\\vec E$. Die Richtung hängt vom Ladungsvorzeichen ab. Im annähernd homogenen Kondensatorfeld ist der Betrag $E=U/d$.",
  "mini": "Ein Tröpfchen mit bekannter Masse schwebt. Wie ändert sich der benötigte Spannungsbetrag bei doppeltem Ladungsbetrag?",
  "diagAnswers": [
    "Sie zeigt nach unten.",
    "Die resultierende Kraft ist null; Gewicht, Auftrieb und elektrische Kraft sind vektoriell zu bilanzieren."
  ],
  "miniAnswer": "Er halbiert sich bei gleicher Masse, gleichem Plattenabstand und gleicher Auftriebskorrektur.",
  "openQuestion": "Wie viele und welche Tröpfchen brauchst du, bevor du einen gemeinsamen Grundbetrag plausibel findest? Begründe deine Auswahl.",
  "experiment": "Wähle ein Tröpfchen und suche über die Spannung den Kräftegleichgewichtszustand. Übernimm genau diesen eingestellten Zustand. Wiederhole für mehrere Tröpfchen und bestimme ihre Ladungsbeträge selbst.",
  "analysis": "Mehrere berechnete Ladungen mit einer begründeten Vielfachstruktur und einer Aussage zur vorausgesetzten Quantelung der Modelldaten.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Mehrere berechnete Ladungen mit einer begründeten Vielfachstruktur und einer Aussage zur vorausgesetzten Quantelung der Modelldaten.",
  "peer": "Welche alternative Deutung wäre mit nur einem Tröpfchen ebenfalls möglich? Welchen zusätzlichen Fall würdet ihr deshalb wählen?",
  "boundary": "Die Tröpfchenmassen bleiben fallbezogen bekannt. Das Wiederfinden der programmierten Quantelung ist kein unabhängiger experimenteller Nachweis.",
  "hints": [
    "Lässt dieselbe Spannung ein anderes Tröpfchen nicht schweben? Vergleiche Masse und Ladungsbetrag getrennt.",
    "Die simulierten Werte wurden aus einem quantisierten Modell erzeugt. Trenne deshalb das Wiederfinden dieser Struktur von einer unabhängigen experimentellen Prüfung."
  ],
  "limit": "Die bekannte Tröpfchenmasse gehört zum jeweils ausgewählten Fall. Auftrieb und Viskositätsbestimmung werden in diesem Kräftevergleich nicht gerechnet.",
  "modelRule": "$|q|=mgd/U$ im Grundmodell. Auftriebsvergleich getrennt: $F_G-F_A=(\\rho_{\\text{Öl}}-\\rho_{\\mathrm{Luft}})Vg$ mit angenommenen Dichten $860$ und $1{,}2\\,\\mathrm{kg/m^3}$. Ohne Widerstandsmodell keine quantitative Bewegung berechnen.",
  "reference": "Für $m=2\\cdot10^{-15}\\,\\mathrm{kg}$, $|q|=3e$ gilt $U\\approx204{,}09\\,\\mathrm{V}$ ohne Auftrieb. Die Dichteannahme ergibt eine relative Auftriebskorrektur von etwa $0{,}14\\,\\%$.",
  "exit": "Mehrere Tröpfchen liefern verschiedene Ladungsbeträge. Beschreibe, welche gemeinsame Struktur für eine Elementarladung spricht.",
  "criteria": [
    "Mehrere unabhängig bestimmte Ladungsbeträge berücksichtigt.",
    "Gemeinsamer Grundbetrag mit ganzzahligen Vielfachen innerhalb der Messunsicherheit formuliert.",
    "Unterschiedliche Tröpfchenmassen und vorausgesetzte Datenquantelung nicht als unabhängigen Beweis verwechseln."
  ],
  "exitSolution": "Mehrere unabhängig bestimmte Ladungsbeträge liegen innerhalb der Messunsicherheit nahe ganzzahligen Vielfachen eines gemeinsamen Grundbetrags. Tröpfchenmassen und Datenherkunft berücksichtigen.",
  "product": [
    "Für mindestens fünf Tröpfchen bekannte Massen, Schwebespannungen und berechnete Ladungsbeträge dokumentieren.",
    "Eine gemeinsame Vielfachstruktur unter Berücksichtigung der Messauflösung begründen und angeben, dass die Simulation diese Struktur voraussetzt."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Stelle für das aktuelle Tröpfchen zuerst einen Schwebezustand ein. Bestimme danach $|q|/e$.",
  "analysisUnit": "",
  "analysisHint": "$|q|=mgd/U$. Die Formel verlangt Kräftegleichgewicht.",
  "calcFeedback": "Die Spannung muss zum ausgewählten Tröpfchen gehören.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2005: Millikan",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/ladungen-elektrisches-feld/aufgabe/millikan-versuch-abitur-2005-gk-a1-1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Geschichte: Millikan und Fletcher",
      "url": "https://www.uni-flensburg.de/physik/histolab/thematische-sammlung/teilchen-und-radioaktivitaet/millikans-apparat-zur-bestimmung-der-elementarladung",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "LEIFI: Millikan-Versuch",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/ladungen-elektrisches-feld/aufgabe/millikan-versuch",
      "note": ""
    }
  ],
  "exam": {
    "title": "Schwebende Öltröpfchen",
    "context": "Der Plattenabstand beträgt $d=5{,}00\\,\\mathrm{mm}$. Zwei negativ geladene Tröpfchen schweben bei folgenden Übungswerten: A mit $m_A=1{,}00\\cdot10^{-15}\\,\\mathrm{kg}$ bei $U_A=306\\,\\mathrm{V}$; B mit $m_B=2{,}00\\cdot10^{-15}\\,\\mathrm{kg}$ bei $U_B=204\\,\\mathrm{V}$. Auftrieb und Luftbewegung werden hier vernachlässigt.",
    "parts": [
      {
        "title": "Kräfte und Polung",
        "task": "Zeichne die wirkenden Kräfte und begründe die erforderliche Plattenpolung.",
        "solution": "Die Gewichtskraft wirkt nach unten; die elektrische Kraft muss nach oben wirken. Bei negativer Ladung zeigt das elektrische Feld nach unten: obere Platte positiv, untere negativ."
      },
      {
        "title": "Ladung bestimmen",
        "task": "Berechne beide Ladungsbeträge und vergleiche sie mit $e$.",
        "solution": "$|q|=mgd/U$. Daraus folgen $|q_A|\\approx1{,}603\\cdot10^{-19}\\,\\mathrm{C}\\approx e$ und $|q_B|\\approx4{,}809\\cdot10^{-19}\\,\\mathrm{C}\\approx3e$."
      },
      {
        "title": "Aussagekraft beurteilen",
        "task": "Begründe, warum diese zwei gerundeten Ladungswerte allein keine genaue unabhängige Bestimmung der Elementarladung darstellen.",
        "solution": "Die Massen sind vorausgesetzt, die Daten sind Übungswerte und ihre Unsicherheiten fehlen. Ein gemeinsamer Grundbetrag benötigt viele Fälle, Unsicherheitsbetrachtung und die Prüfung alternativer Zuordnungen. Eine Simulation setzt ihre Quantelung bereits voraus."
      }
    ],
    "extension": "Bestimme näherungsweise die relative Unsicherheit von $q$ für unabhängige relative Standardunsicherheiten von jeweils $1\\,\\%$ für $m,d,U$.",
    "extensionHint": "$\\sigma_q/q\\approx\\sqrt{(\\sigma_m/m)^2+(\\sigma_d/d)^2+(\\sigma_U/U)^2}\\approx1{,}7\\,\\%$.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
