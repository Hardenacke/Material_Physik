window.LESSON = {
  "id": 8,
  "slug": "Photoeffekt",
  "short": "Photoeffekt",
  "subtitle": "Was entscheidet über die Elektronenenergie?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Ladungen und Quantenobjekte",
  "goal": "Intensitäts- und Frequenzeinfluss trennen und eine Gegenfeldmessung mithilfe der Lichtquantenhypothese deuten.",
  "hook": "Farbe oder Helligkeit: Welche Erklärung trägt?",
  "impulse": "Welche Beobachtung könnte die Behauptung prüfen, helleres Licht mache jedes ausgelöste Elektron energiereicher? Formuliere auch eine eigene Gegenhypothese.",
  "history": "Hertz und Hallwachs untersuchten Ende des neunzehnten Jahrhunderts die lichtbedingte Freisetzung elektrischer Ladung. Einstein deutete den Effekt $1905$ mithilfe von Lichtquanten. Universität Heidelberg: historische Einordnung",
  "setup": "Für den Einstieg Zinkplatte und Elektroskop; für quantitative Messungen Vakuumphotozelle, monochromatisches Licht verschiedener Frequenzen, regelbare Gegenspannung und empfindliche Strommessung.",
  "procedure": "Zuerst den Einfluss von Lichtfarbe und Intensität vergleichen. In der Photozelle für jede Frequenz die Gegenspannung bestimmen, bei der der Photostrom verschwindet.",
  "explanation": "Im einfachen Modell gilt\n\n$$E_{\\mathrm{kin,max}}=hf-W_A=eU_g.$$\n\nDie Steigung im $f$-$U_g$-Diagramm ist $h/e$. Kontaktpotentiale können den Achsenabschnitt beeinflussen. Der Zinkplattenversuch allein ersetzt die quantitative Untersuchung nicht.",
  "observation": "Unterhalb einer materialspezifischen Grenzfrequenz werden keine Photoelektronen ausgelöst. Oberhalb davon erhöht eine größere Intensität vor allem die Zahl der ausgelösten Elektronen; eine größere Frequenz erhöht ihre maximale kinetische Energie.",
  "diagnose": [
    "Wie ändert sich die Frequenz bei kleinerer Lichtwellenlänge?",
    "Welche Energieänderung entspricht dem Durchlaufen einer elektrischen Spannung vom Betrag $1\\,\\mathrm{V}$ für ein Elektron?"
  ],
  "recap": "Farbe ist mit Frequenz verknüpft. Strom misst Ladung pro Zeit. Eine Gegenspannung verändert die Bewegung bereits ausgelöster Elektronen; sie verändert nicht die Frequenz des auftreffenden Lichts. Ein Elektronenvolt ist die Energieänderung beim passenden Durchlaufen eines Volts; allgemein $|\\Delta E|=e|U|$.",
  "mini": "Ein Elektron besitzt $0{,}8\\,\\mathrm{eV}$ kinetische Energie entlang der Gegenfeldrichtung. Welcher Spannungsbetrag kann es im idealen Fall gerade aufhalten?",
  "diagAnswers": [
    "Bei gleicher Ausbreitungsgeschwindigkeit steigt die Frequenz.",
    "Der Betrag ist $1\\,\\mathrm{eV}$; Beschleunigung oder Bremsung hängt von der Feldrichtung ab."
  ],
  "miniAnswer": "$0{,}8\\,\\mathrm{V}$.",
  "openQuestion": "Welche Beobachtung könnte die Behauptung prüfen, helleres Licht mache jedes ausgelöste Elektron energiereicher? Formuliere auch eine eigene Gegenhypothese.",
  "experiment": "Verändere zunächst die Frequenz bei gleichem Photonenfluss. Vergleiche danach verschiedene Flüsse bei gleicher Frequenz. Lies die Grenzspannung am Ende der Stromkurve ab und dokumentiere mindestens zwei Frequenzen.",
  "analysis": "Zwei getrennte Parameterwirkungen und eine Energiebilanz, die zur gewählten Kathode passt.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Zwei getrennte Parameterwirkungen und eine Energiebilanz, die zur gewählten Kathode passt.",
  "peer": "Welche deiner Messungen würde dein Partner als stärkstes Gegenargument gegen seine ursprüngliche Vermutung wählen?",
  "boundary": "Zink-Einstieg und Modellkathode K bleiben getrennt. Unterhalb der Grenzfrequenz keine negative Elektronenenergie oder fiktive Grenzspannung anzeigen.",
  "hints": [
    "Eine Farbänderung und eine Helligkeitsänderung dürfen nicht im selben Durchlauf verglichen werden. Formuliere für jede Reihe eine konstante Größe.",
    "Steigung und Austrittsarbeit sind nicht dasselbe. Beschrifte die Achsen und ordne beide Terme der Energiebilanz zu."
  ],
  "limit": "Die lineare normierte Stromkurve ist ein gewähltes Modell longitudinaler Energien, keine universelle Stromkurve realer Photokathoden.",
  "modelRule": "$eU_g=hf-W_A$ nur für $hf>W_A$; sonst keine Photoemission und keine definierte positive Grenzspannung. Erklärtes Kennlinienmodell: $I=I_s\\max(1-U_B/U_g,0)$ für $U_B\\ge0$, $I_s$ proportional zum Photonenfluss. Dies entspricht einer vereinfachten Verteilung longitudinaler Austrittsenergien und folgt nicht allein aus der Einstein-Gleichung.",
  "reference": "Für $f=6\\cdot10^{14}\\,\\mathrm{Hz}$ gilt $U_g\\approx0{,}4814\\,\\mathrm{V}$; die ideale Grenzfrequenz beträgt etwa $4{,}8360\\cdot10^{14}\\,\\mathrm{Hz}$.",
  "exit": "Unterhalb der Grenzfrequenz wird die Lichtintensität erhöht. Erkläre im idealen Einphotonenmodell, ob Elektronen austreten und ob sich ausgelösten Elektronen dann eine maximale kinetische Energie zuordnen lässt.",
  "criteria": [
    "Keine Photoelektronen unterhalb der Grenzfrequenz im idealen Einphotonenmodell.",
    "Keine negative oder künstlich zugewiesene kinetische Energie nicht ausgelöster Elektronen.",
    "Intensitätserhöhung bei fester Frequenz ändert die Energie pro Photon nicht."
  ],
  "exitSolution": "Für $hf<W_A$ treten im idealisierten Einphotonenmodell keine Photoelektronen aus. Ihnen ist daher keine maximale kinetische Energie zuzuschreiben; ein negativer Wert ist kein physikalisches Ergebnis.",
  "product": [
    "Getrennte Frequenz- und Intensitätsreihe mit Grenzspannung und Photostrom dokumentieren.",
    "Grenzfrequenz, Steigung $h/e$ und Austrittsarbeit im deklarierten Modell deuten; unterhalb der Grenze keine negative Austrittsenergie als Ergebnis angeben."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme die Austrittsarbeit der Modellkathode aus einem Punkt der Grenzspannungsgeraden oberhalb der Schwelle.",
  "analysisUnit": "eV",
  "analysisHint": "$W_A=hf-eU_g$. Die Grenzspannung liegt am Ende der Stromkurve.",
  "calcFeedback": "Verwende die Grenzspannung und nicht eine beliebige eingestellte Gegenspannung.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2021: Deutung des Photoeffekts",
      "url": "https://www.leifiphysik.de/quantenphysik/quantenobjekt-photon/aufgabe/nobelpreis-1921-fuer-die-deutung-des-photoeffekts-abitur-2021-ph-12-1-a1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Universität Heidelberg: historische Einordnung",
      "url": "https://www.thphys.uni-heidelberg.de/~huefner/EntPhy/V09-Einstein.pdf",
      "note": ""
    },
    {
      "label": "LEIFI: Rund um den Photoeffekt",
      "url": "https://www.leifiphysik.de/quantenphysik/quantenobjekt-photon/aufgabe/rund-um-den-photoeffekt",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine Photokathode vermessen",
    "context": "Bei zwei Lichtfrequenzen misst eine Gruppe folgende Grenzspannungen: $f_1=6{,}00\\cdot10^{14}\\,\\mathrm{Hz}$ mit $U_{g,1}=0{,}48\\,\\mathrm{V}$ und $f_2=8{,}00\\cdot10^{14}\\,\\mathrm{Hz}$ mit $U_{g,2}=1{,}31\\,\\mathrm{V}$. Kontaktpotentiale werden vernachlässigt.",
    "parts": [
      {
        "title": "Grenzspannung erklären",
        "task": "Beschreibe die Bedeutung der Grenzspannung und den Einfluss einer Verdopplung des Photonenflusses bei unveränderter Frequenz.",
        "solution": "$eU_g=E_{kin,max}$. Oberhalb der Grenzfrequenz erhöht ein größerer Photonenfluss den Sättigungsstrom, im idealen Einphotonenmodell aber nicht die Grenzspannung."
      },
      {
        "title": "Konstanten aus Daten",
        "task": "Bestimme $h$ aus der Steigung und danach die Austrittsarbeit.",
        "solution": "$h=e\\Delta U_g/\\Delta f\\approx6{,}65\\cdot10^{-34}\\,\\mathrm{J\\,s}$. Mit dem aus den Daten bestimmten $h$ folgt $W_A=hf_1-eU_{g,1}\\approx2{,}01\\,\\mathrm{eV}$."
      },
      {
        "title": "Unterhalb der Schwelle",
        "task": "Beurteile: „Sehr helles Licht beliebig kleiner Frequenz löst im Einphotonenmodell schließlich Elektronen aus.“",
        "solution": "Unterhalb $f_g=W_A/h$ reicht die Energie eines Photons nicht. Größerer Photonenfluss erhöht nicht dessen Einzelenergie. Mehrphotonenprozesse liegen außerhalb dieses Schulmodells."
      }
    ],
    "extension": "Warum darf aus der verwendeten linearen Modell-Stromkurve keine universelle Energieverteilung aller Photokathoden gefolgert werden?",
    "extensionHint": "Die Kurvenform beruht auf einer hier festgelegten Verteilung longitudinaler Energien. Material, Oberfläche und Geometrie können reale Stromkurven verändern; die Einstein-Gleichung betrifft die maximale kinetische Energie.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
