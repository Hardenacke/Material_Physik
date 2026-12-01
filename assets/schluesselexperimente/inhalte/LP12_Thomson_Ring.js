window.LESSON = {
  "id": 12,
  "slug": "Thomson_Ring",
  "short": "Thomson’scher Ringversuch",
  "subtitle": "Warum springt der geschlossene Ring?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Die Ringstromrichtung bei Flusszunahme und -abnahme mit der Lenz’schen Regel begründen.",
  "hook": "Was kann das Ringmodell erklären?",
  "impulse": "Welche Ringvariation hilft dir, Stromschluss und Induktionsursache voneinander zu unterscheiden? Wähle zuerst einen Vergleich und begründe.",
  "history": "Der Ringversuch gehört zur Demonstrationstradition der elektromagnetischen Induktion und der Lenz’schen Regel im neunzehnten Jahrhundert. Er macht eine Induktionswirkung unmittelbar als mechanische Bewegung sichtbar. Versuch und Variationen",
  "setup": "Spule mit senkrechtem Eisenkern, geschlossener Aluminiumring und passender Spannungsversorgung; zum Vergleich ein geschlitzter Ring.",
  "procedure": "Einen kurzen Einschaltvorgang untersuchen, danach die Polung umkehren und den Ring austauschen. Den Betrieb mit Wechselspannung als eigene Variation betrachten.",
  "explanation": "Die Flussänderung induziert einen Ringstrom. Beim Einschalten wirkt dessen Magnetfeld der Flusszunahme entgegen. Beim Abbau des Felds wirkt er dem Abbau entgegen. Ein geschlossener Stromweg ist entscheidend. Für den Wechselstromfall sind außerdem Ringinduktivität und Phasenlage wichtig; die Aussage „stets in jedem Augenblick Abstoßung“ ist zu pauschal. Die mechanische Energie stammt aus der elektrischen Versorgung.",
  "observation": "Der geschlossene Ring wird beim Einschalten angehoben; auch bei umgekehrter Polung. Der geschlitzte Ring zeigt kaum eine entsprechende Bewegung. Bei geeignetem Wechselstrombetrieb kann der geschlossene Ring dauerhaft angehoben werden.",
  "diagnose": [
    "Kann in einem geschlitzten Metallring ein umlaufender leitender Strom wie in einem geschlossenen Ring fließen?",
    "Wogegen richtet sich die Lenzsche Wirkung: gegen jeden vorhandenen Fluss oder gegen dessen verursachende Änderung?"
  ],
  "recap": "Ein geschlossener Ring kann einen eigenen Sekundärstromkreis bilden. Zur Richtungsbestimmung braucht man eine Flussänderung und eine festgelegte Ringnormale.",
  "mini": "Das nach oben gerichtete Primärfeld wird stärker. Welche Richtung muss das zusätzliche Ringfeld im vereinfachten Einschaltvergleich haben?",
  "diagAnswers": [
    "Im einfachen niederfrequenten Modell ist der entsprechende geschlossene leitende Stromweg unterbrochen.",
    "Gegen die verursachende Änderung; kein pauschales Gegenfeld für jeden Zustand."
  ],
  "miniAnswer": "Nach unten, um der Zunahme des nach oben gerichteten Flusses entgegenzuwirken.",
  "openQuestion": "Welche Ringvariation hilft dir, Stromschluss und Induktionsursache voneinander zu unterscheiden? Wähle zuerst einen Vergleich und begründe.",
  "experiment": "Vergleiche geschlossenen und geschlitzten Ring. Ändere danach die Richtung und Dauer einer Feldrampe. Dieses elektrische Modell hält den Ring fest; die mechanische Sprunghöhe wird nicht berechnet.",
  "analysis": "Eine begründete Stromkreis- und Richtungsdeutung sowie eine präzise Grenze der Sprungvorhersage.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine begründete Stromkreis- und Richtungsdeutung sowie eine präzise Grenze der Sprungvorhersage.",
  "peer": "Welche Aussage zur Ringbewegung kannst du mit dem Modell noch nicht belegen, obwohl seine Strompfeile plausibel aussehen?",
  "boundary": "Das festgehaltene Richtungsmodell berechnet keine freie Sprunghöhe. Die qualitative Kraft des realen Versuchs gehört zum inhomogenen Randfeld.",
  "hints": [
    "Du hast für Anstieg und Abfall dieselbe Begründung verwendet. Bestimme zuerst das Vorzeichen der Flussänderung; benenne die verwendete Näherung für die Ringinduktivität.",
    "Die Bewegungsenergie stammt nicht aus einem unveränderten Magnetfeldvorrat. Verfolge die Energie von der Versorgung über die Kopplung zur Bewegung."
  ],
  "limit": "Ringfläche $10^{-3}\\,\\mathrm{m^2}$ und Widerstand $0{,}010\\,\\Omega$; quasistationäre Ohm-Näherung während der Rampe. Schalttransienten, Selbstinduktion und mechanische Bewegung fehlen.",
  "modelRule": "$\\mathcal E=-A\\,\\mathrm dB/\\mathrm dt$. Bei langsamem Verlauf gegenüber $L/R=1\\,\\mathrm{ms}$ gilt näherungsweise $I=\\mathcal E/R$ außerhalb kurzer Einschalttransienten. Geschlitzter Ring: kein umlaufender leitender Ringstrom in dieser Näherung.",
  "reference": "Die Standardrampe ergibt $|\\mathcal E|=0{,}10\\,\\mathrm{mV}$ und näherungsweise $|I|=10\\,\\mathrm{mA}$. Das sind ausdrücklich Modellwerte für die Richtungsuntersuchung, keine Messung eines springenden Schulrings.",
  "exit": "Vergleiche geschlossenen und geschlitzten Ring an derselben Position beim selben langsamen Einschaltverlauf. Begründe den Unterschied des Ringstroms im vereinfachten Modell; eine Sprunghöhe wird nicht verlangt.",
  "criteria": [
    "Induktionsursache als Flussänderung benannt.",
    "Geschlossenen leitenden Ringweg und unterbrochenen Vergleichsweg unterschieden.",
    "Unterschied im Stromfluss ohne unmodellierte quantitative Sprungbehauptung erklärt."
  ],
  "exitSolution": "Die Flussänderung erzeugt eine Induktionswirkung. Im geschlossenen Ring kann ein Ringstrom fließen; der Schlitz unterbricht den maßgeblichen Stromweg im vereinfachten Modell. Keine quantitative Sprunghöhe verlangen.",
  "product": [
    "Geschlossenen und geschlitzten Ring bei gleichem Einschaltverlauf vergleichen; Stromweg und Flussänderung benennen.",
    "Ringstromrichtung für Anstieg und Abfall im deklarierten Näherungsmodell begründen; Energiequelle und Grenze einer Sprungvorhersage erläutern."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne den quasistationären Ringstrom während der gewählten Rampe, positiv für die festgelegte Umlaufrichtung.",
  "analysisUnit": "mA",
  "analysisHint": "$I=-A\\Delta B/(R\\Delta t)$ mit $A=10^{-3}\\,\\mathrm{m^2}$ und $R=0{,}010\\,\\Omega$; beim geschlitzten Ring null.",
  "calcFeedback": "Lenz-Regel bestimmt das Vorzeichen; ein Schlitz unterbricht den Kreisstrom.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Versuch zum Thomson-Ring",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/versuche/thomsonscher-ringversuch",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Ringversuchsaufgabe mit Lösung",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/aufgabe/thomsonscher-ringversuch",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    }
  ],
  "exam": {
    "title": "Ein Ring reagiert auf Flussänderung",
    "context": "Ein festgehaltener geschlossener Ring hat $A=1{,}0\\cdot10^{-3}\\,\\mathrm{m^2}$ und $R=0{,}010\\,\\Omega$. Das zur Ringfläche senkrechte Feld wächst in $0{,}10\\,\\mathrm{s}$ um $0{,}010\\,\\mathrm{T}$. Im ersten Modell wird die Selbstinduktion vernachlässigt.",
    "parts": [
      {
        "title": "Induzierte Wirkung",
        "task": "Berechne den Betrag von Spannung und quasistationärem Ringstrom während der Rampe.",
        "solution": "$|U|=A\\Delta B/\\Delta t=1{,}0\\cdot10^{-4}\\,\\mathrm{V}$; $|I|=|U|/R=0{,}010\\,\\mathrm{A}$."
      },
      {
        "title": "Lenz-Regel",
        "task": "Vergleiche die Stromrichtung bei wachsendem und bei sinkendem Primärfluss. Erkläre den Unterschied zu einem geschlitzten Ring.",
        "solution": "Bei wachsendem Primärfluss erzeugt der Strom einen entgegenwirkenden Flussbeitrag; beim Abnehmen unterstützt er den bisherigen Fluss. Der Schlitz unterbricht den makroskopischen Kreisstrom, obwohl eine induzierte elektrische Wirkung bestehen kann."
      },
      {
        "title": "Sprunghöhe beurteilen",
        "task": "Eine Gruppe will allein aus den obigen Werten die Sprunghöhe eines frei beweglichen Rings bestimmen. Beurteile den Ansatz.",
        "solution": "Das ist damit nicht möglich. Erforderlich sind unter anderem ein räumlich inhomogenes Feld, die Kraftkopplung, Ringmasse, Selbstinduktion, zeitliche Dynamik und Energieverluste. Das feste Ringmodell liefert keine quantitative Sprunghöhe."
      }
    ],
    "extension": "Ergänze die elektrische Gleichung mit Selbstinduktivität $L_R$.",
    "extensionHint": "$L_R\\dot I+RI=-\\mathrm d\\Phi_\\mathrm{ext}/\\mathrm dt$. Der Strom springt dann nicht instantan an die quasistationäre Grenze.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
