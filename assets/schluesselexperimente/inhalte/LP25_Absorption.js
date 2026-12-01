window.LESSON = {
  "id": 25,
  "slug": "Absorption",
  "short": "Absorptionsexperimente mit ionisierender Strahlung",
  "subtitle": "Was kommt noch am Detektor an?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Atome, Strahlung und Materie",
  "goal": "Eine Abschirmungsmessung kontrolliert auswerten und Halbwertsdicke von zeitlicher Halbwertszeit unterscheiden.",
  "hook": "Messzeit sinnvoll einsetzen",
  "impulse": "Wie verteilst du begrenzte virtuelle Messzeit so, dass du die Abschwächung überzeugend beschreiben kannst? Wähle zunächst Dicken und Messzeiten.",
  "history": "Unterschiedliche Durchdringungsfähigkeit war ein wichtiges experimentelles Merkmal bei der Unterscheidung radioaktiver Strahlungsarten. Absorptionsmessungen verbinden Strahlungsnachweis mit der Untersuchung von Wechselwirkungen in Materie. Experimentelle Datenauswertung",
  "setup": "Geeignete Quelle, Detektor, Halter und Absorber unterschiedlicher Materialien beziehungsweise Dicken; Geometrie und Messdauer bleiben kontrolliert.",
  "procedure": "Hintergrund und Referenz ohne Absorber messen. Danach verschiedene Materialien beziehungsweise Schichtdicken einsetzen. Für kleine Zählraten längere Messzeiten wählen.",
  "explanation": "Für näherungsweise monoenergetische Gammastrahlung in geeigneter enger Strahlgeometrie gilt\n\n$$z_\\mathrm{netto}(x)=z_0e^{-\\mu x},\\qquad x_{1/2}=\\frac{\\ln2}{\\mu}.$$\n\nEine logarithmische Auftragung liefert $-\\mu$ als Steigung. Das einfache Exponentialgesetz darf nicht pauschal auf alle Strahlungsarten übertragen werden. Streustrahlung und Bremsstrahlung können die Deutung beeinflussen. Halbwertsdicke und zeitliche Halbwertszeit unterscheiden.",
  "observation": "Die Zählrate nimmt abhängig von Strahlung, Material und Dicke ab. Alpha-, Beta- und Gammastrahlung zeigen deutlich unterschiedliches Verhalten; bei Gamma bleibt ein durchdringender Anteil.",
  "diagnose": [
    "Warum sind $20$ Impulse in $10\\,\\mathrm{s}$ nicht automatisch weniger Strahlung als $100$ Impulse in $100\\,\\mathrm{s}$?",
    "Welche unabhängige Variable gehört zur Halbwertsdicke und welche zur Halbwertszeit?"
  ],
  "recap": "Rohzählungen, Messzeiten und Hintergrund bleiben erhalten. Für die Abschwächung wird die Nettozählrate gegen die Dicke aufgetragen; Nullzählung bei kurzer Messung beweist keine vollständige Abschirmung.",
  "mini": "Eine Rohzählrate beträgt $2{,}0\\,\\mathrm{s^{-1}}$, der Hintergrund $0{,}30\\,\\mathrm{s^{-1}}$. Bestimme die Nettozählrate.",
  "diagAnswers": [
    "Die Raten sind $2$ beziehungsweise $1\\,\\mathrm{s^{-1}}$; Messzeiten berücksichtigen.",
    "Materialdicke gegenüber verstrichener Zeit."
  ],
  "miniAnswer": "$1{,}70\\,\\mathrm{s^{-1}}$.",
  "openQuestion": "Wie verteilst du begrenzte virtuelle Messzeit so, dass du die Abschwächung überzeugend beschreiben kannst? Wähle zunächst Dicken und Messzeiten.",
  "experiment": "Sichere mehrere Dicken bei gleicher Geometrie und Messzeit. Berechne Roh- und Nettozählrate und prüfe den Einfluss einer längeren Messdauer. Die Linie ist die vorgegebene Modell-Erwartung; deine Zählungen streuen darum.",
  "analysis": "Mindestens fünf auswertbare Dickenwerte, nachvollziehbare Hintergrundkorrektur und begründete Halbwertsdicke.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Mindestens fünf auswertbare Dickenwerte, nachvollziehbare Hintergrundkorrektur und begründete Halbwertsdicke.",
  "peer": "Für welchen Datenpunkt würdest du zusätzliche Messzeit einsetzen, und welches konkrete Auswertungsproblem soll dadurch kleiner werden?",
  "boundary": "Negative Nettozählraten bleiben erhalten; nichtpositive Werte werden nicht stillschweigend logarithmiert. Exponentialmodell nur in der deklarierten Gamma-Geometrie.",
  "hints": [
    "Eine Nullzählung ist bei kleiner Ereigniszahl möglich. Überlege, wie eine längere Messung die Aussage verbessern kann.",
    "Die Halbierung bezieht sich auf die korrigierte Rate. Ziehe zuerst den Hintergrund ab und suche dann zwei passende Punkte des Dickenverlaufs."
  ],
  "limit": "Schmalstrahl-Gammamodell mit vorgegebenem Schwächungskoeffizienten $0{,}35\\,\\mathrm{cm^{-1}}$ und Anfangsnettorate $10\\,\\mathrm{s^{-1}}$. Rohzählung und Untergrund streuen poissonverteilt.",
  "modelRule": "$N_i\\sim\\operatorname{Pois}[(R_0e^{-\\mu x_i}+b)t_i]$; $R_{net}=N_i/t_i-N_B/t_B$; $\\sigma_R\\approx\\sqrt{N_i/t_i^2+N_B/t_B^2}$ als schulische Poisson-Näherung. $d_{1/2}=\\ln2/\\mu$.",
  "reference": "Der Zufallsstartwert reproduziert denselben Browserlauf. Die browserseitige Mulberry32-Folge unterscheidet sich von früheren Python-Referenzfolgen; verglichen werden physikalische Modelle und statistische Größen.",
  "exit": "Die gemessene Zählrate nähert sich bei dicker werdendem Absorber einem positiven Wert. Erkläre die Rolle des Hintergrunds bei der Auswertung.",
  "criteria": [
    "Positive Rohzählgrenze als möglicher Hintergrundbeitrag gedeutet.",
    "Hintergrund auf Messzeiten bezogen als Rate korrigiert und erst danach die Quellenabschwächung ausgewertet."
  ],
  "exitSolution": "Der Hintergrund kann eine positive Untergrenze der Rohzählrate verursachen. Vor der Abschwächungsauswertung müssen passend auf Messzeiten bezogene Raten korrigiert werden; der positive Rest beweist allein keine unabsorbierte Quellenstrahlung.",
  "product": [
    "Mindestens fünf Dickenwerte bei konstanter Geometrie mit Rohzählungen, Zeiten und gesondertem Hintergrund sichern.",
    "Nettozählraten und Halbwertsdicke auswerten; kleine Zählzahlen, negative Nettowerte und Grenzen der Exponentialbeschreibung erklären."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Die angezeigte Kurve ist ein Modell-Erwartungswert, keine gemessene Datenreihe.",
  "analysisQuestion": "Berechne die Nettozählrate aus aktueller Rohzählung und Hintergrundmessung.",
  "analysisUnit": "s^{-1}",
  "analysisHint": "$R_\\mathrm{net}=N/\\Delta t-N_B/600\\,\\mathrm{s}$.",
  "calcFeedback": "Ziehe Raten voneinander ab; die Messdauern sind verschieden.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 1995: Gammaabsorption",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-fortfuehrung/aufgabe/absorption-von-gammastrahlung-abitur-1995-lk-a5-1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Abitur BY 2026: Vermisste Kapsel",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-fortfuehrung/aufgabe/vermisste-radioaktive-kapsel-abitur-2026-ga-a3",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    }
  ],
  "exam": {
    "title": "Abschirmung messen",
    "context": "Eine schmale Gammastrahlungsanordnung liefert nach Untergrundabzug $R_0=10{,}0\\,\\mathrm{s^{-1}}$. Hinter $x=2{,}00\\,\\mathrm{cm}$ Material erhält man $R=4{,}97\\,\\mathrm{s^{-1}}$. In dieser Übung gilt $R(x)=R_0e^{-\\mu x}$.",
    "parts": [
      {
        "title": "Schwächung bestimmen",
        "task": "Berechne $\\mu$ und die Halbwertsdicke.",
        "solution": "$\\mu=\\ln(R_0/R)/x\\approx0{,}350\\,\\mathrm{cm^{-1}}$. $d_{1/2}=\\ln2/\\mu\\approx1{,}98\\,\\mathrm{cm}$."
      },
      {
        "title": "Vorhersage",
        "task": "Berechne die erwartete Nettozählrate hinter $6{,}0\\,\\mathrm{cm}$ und die erwartete Rohzählung in $60\\,\\mathrm{s}$ bei Untergrund $0{,}30\\,\\mathrm{s^{-1}}$.",
        "solution": "$R(6)\\approx1{,}22\\,\\mathrm{s^{-1}}$. Der Erwartungswert der Rohzählung beträgt $(R+0{,}30)\\cdot60\\approx91{,}5$. Eine tatsächliche Zählung ist ganzzahlig und streut."
      },
      {
        "title": "Gültigkeit",
        "task": "Beurteile, weshalb die Kurve nicht ungeprüft für jedes radioaktive Präparat und jede Geometrie gilt.",
        "solution": "Das einfache Gesetz setzt unter anderem geeignet eingegrenzte Geometrie und ein passendes Strahlungsmodell voraus. Streubeiträge, Energieverteilung und Detektorantwort beeinflussen reale Daten. Alpha- und Betastrahlung besitzen andere Reichweiten- und Schwächungsverläufe."
      }
    ],
    "extension": "Gib eine geeignete Linearisierung und den Umgang mit nichtpositiven Nettozählraten an.",
    "extensionHint": "$\\ln(R/R_\\mathrm{ref})=-\\mu x+\\ln(R_0/R_\\mathrm{ref})$. Nichtpositive Nettowerte können nicht logarithmiert werden; sie sind mit Zählstatistik und Nachweisgrenze zu behandeln, nicht künstlich positiv zu setzen.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
