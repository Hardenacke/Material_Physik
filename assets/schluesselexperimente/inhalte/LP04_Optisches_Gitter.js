window.LESSON = {
  "id": 4,
  "slug": "Optisches_Gitter",
  "short": "Optisches Gitter",
  "subtitle": "Warum werden Spektrallinien schärfer?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Schwingungen und Wellen",
  "goal": "Gitterkonstante und Strichdichte verknüpfen, Wellenlängen bestimmen und den Nutzen vieler beleuchteter Spalte erklären.",
  "hook": "Ist ein dichteres Gitter immer günstiger?",
  "impulse": "Was möchtest du verbessern: die Trennung naher Linien, ihre Winkelposition oder die eindeutige Ordnung? Wähle ein Ziel und plane den passenden Vergleich.",
  "history": "Optische Gitter wurden im neunzehnten Jahrhundert zu wichtigen Werkzeugen der Spektroskopie. Sie verbinden Interferenz mit der präzisen Untersuchung von Lichtquellen. Zur historischen Entwicklung der Spektralanalyse siehe Universität Heidelberg.",
  "setup": "Lichtquelle, Gitter mit bekannter Strichdichte, Schirm oder Winkelskala. Für Spektrallampen wird eine geeignete Spalt- und Abbildungsoptik verwendet.",
  "procedure": "Zunächst monochromatisches Licht verwenden und Beugungswinkel messen. Danach eine mehrfarbige Lichtquelle untersuchen.",
  "explanation": "Bei senkrechtem Einfall gilt\n\n$$g\\sin\\alpha_k=k\\lambda,\\qquad g=\\frac{1}{n_\\mathrm{Linien}}.$$\n\n$g$ bezeichnet den Abstand benachbarter Gitterspalte; die Strichdichte muss zur verwendeten Längeneinheit passen. Bei größeren Winkeln nicht unbesehen die Kleinwinkelnäherung verwenden. Überlappende Ordnungen können die Zuordnung erschweren.",
  "observation": "Es entstehen schmale helle Hauptmaxima. Mehrfarbiges Licht wird außerhalb der zentralen Ordnung in verschiedene Farben beziehungsweise Linien aufgespalten.",
  "diagnose": [
    "Ein Gitter hat $500$ Striche pro Millimeter. Bestimme den Mittenabstand.",
    "Welche Größe bleibt bei einer anderen Anzahl beleuchteter Spalte gleich, wenn dasselbe Gitter benutzt wird?"
  ],
  "recap": "Strichdichte $n_L$ und Gitterkonstante hängen über $g=1/n_L$ zusammen. Die Zahl beleuchteter Spalte $N$ ist davon unabhängig anzugeben. Für die Richtung eines Hauptmaximums gilt analog zum Doppelspalt $g\\sin\\alpha_k=k\\lambda$.",
  "mini": "Bestimme $\\sin\\alpha_1$ für $g=2{,}0\\,\\mathrm{\\mu m}$ und $\\lambda=600\\,\\mathrm{nm}$.",
  "diagAnswers": [
    "$g=0{,}002\\,\\mathrm{mm}=2{,}0\\,\\mathrm{\\mu m}$.",
    "Der Abstand $g$ benachbarter Spalte; nicht notwendig die beleuchtete Gesamtbreite."
  ],
  "miniAnswer": "$\\sin\\alpha_1=0{,}30$, also $\\alpha_1\\approx17{,}46^\\circ$.",
  "openQuestion": "Was möchtest du verbessern: die Trennung naher Linien, ihre Winkelposition oder die eindeutige Ordnung? Wähle ein Ziel und plane den passenden Vergleich.",
  "experiment": "Untersuche zunächst die Wirkung der beleuchteten Spaltzahl bei fester Strichdichte. Ändere danach nur die Strichdichte. Vergleiche mit der Zweifarbenquelle und markiere mögliche Ordnungsüberlagerungen.",
  "analysis": "Ein passender Vergleich zum gewählten Ziel sowie ein nachvollziehbares Gegenbeispiel gegen eine pauschale Aussage.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Ein passender Vergleich zum gewählten Ziel sowie ein nachvollziehbares Gegenbeispiel gegen eine pauschale Aussage.",
  "peer": "Welche Aussage deiner Gruppe gilt nur für feste Gitterkonstante, und welche nur für feste Spaltzahl?",
  "boundary": "Normierung ist keine Messung gleicher absoluter Leistung. Nur existierende Ordnungen und die vorgegebenen Lichtwellenlängen nutzen.",
  "hints": [
    "Ist die Kurve anders normiert? Vergleiche die Breite bei gleicher relativer Höhe und prüfe danach separat die Lage des Hauptmaximums.",
    "Ein schmaleres Maximum ist nicht in jeder Ordnung eindeutig. Suche einen Fall überlappender Linien und benenne die daraus folgende Zuordnungsgrenze."
  ],
  "limit": "Die Profile sind jeweils normiert; mehr beleuchtete Spalte bedeutet in der Grafik keine gemessene Zunahme der absoluten Leistung.",
  "modelRule": "$I_{rel}=\\operatorname{sinc}^2(\\pi b\\sin\\theta/\\lambda)\\left[\\sin(N\\delta/2)/(N\\sin(\\delta/2))\\right]^2$, $\\delta=2\\pi g\\sin\\theta/\\lambda$; hebbare Singularitäten stetig auswerten. Nur Ordnungen mit $|k\\lambda/g|\\le1$ darstellen; exakt $90^\\circ$ nicht als messbare Schirmposition anbieten.",
  "reference": "Bei $g=2\\,\\mathrm{\\mu m}$, $\\lambda=600\\,\\mathrm{nm}$ liegt die erste Ordnung bei etwa $17{,}46^\\circ$; nach Verdopplung der Strichdichte bei etwa $36{,}87^\\circ$. Überlappungsbeispiel: $g=4\\,\\mathrm{\\mu m}$, $\\lambda=600\\,\\mathrm{nm}$ in Ordnung 3 und $450\\,\\mathrm{nm}$ in Ordnung 4 ergeben beide $\\sin\\alpha=0{,}45$.",
  "exit": "Die Strichdichte wird bei gleicher Lichtwellenlänge verdoppelt. Vergleiche den Winkel des ersten Hauptmaximums. Prüfe, ob diese Ordnung unter den neuen Bedingungen überhaupt existiert.",
  "criteria": [
    "$g'=g/2$ und damit $\\sin\\alpha'=2\\sin\\alpha$ hergeleitet.",
    "Größerer Winkel nur für eine existierende Ordnung; $\\sin\\alpha'\\le1$ prüfen und den Winkel nicht pauschal verdoppeln."
  ],
  "exitSolution": "Doppelte Strichdichte ergibt $g'=g/2$ und $\\sin\\alpha'=2\\sin\\alpha$. Der Winkel wird größer, sofern die Ordnung noch existiert. Den Winkel nicht pauschal verdoppeln.",
  "product": [
    "Strichdichte in $g$ umrechnen und zwei Wellenlängen aus klar bezeichneten Ordnungen bestimmen.",
    "Bei festem $g$ die Wirkung größerer Spaltzahl auf die relative Hauptmaximabreite untersuchen; Normierung und überlappende Ordnungen beachten."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme den Winkel der ersten Ordnung für die am Regler eingestellte einzelne Wellenlänge.",
  "analysisUnit": "{}^\\circ",
  "analysisHint": "$\\alpha=\\arcsin(\\lambda/d)$; $d=1/\\text{Strichdichte}$.",
  "calcFeedback": "Verwechsle Strichdichte und Spaltzahl nicht; prüfe die Winkeleinheit.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2010: Gekreuzte Gitter",
      "url": "https://www.leifiphysik.de/optik/beugung-und-interferenz/aufgabe/gekreuzte-gitter-abitur-2010-gk-a2-2",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "IQB-Abitur: Eigenschaften von Licht",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2025gNSWfp2_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Universität Heidelberg",
      "url": "https://www.kip.uni-heidelberg.de/200jahrekirchhoff/ausstellung",
      "note": ""
    }
  ],
  "exam": {
    "title": "Zwei Spektrallinien am Gitter",
    "context": "Ein Gitter besitzt $500$ Striche pro Millimeter. Es wird mit zwei Wellenlängen $450\\,\\mathrm{nm}$ und $600\\,\\mathrm{nm}$ beleuchtet. Die beleuchtete Spaltzahl kann unabhängig von der Strichdichte verändert werden.",
    "parts": [
      {
        "title": "Gitterkonstante",
        "task": "Bestimme den Abstand benachbarter Spaltmitten.",
        "solution": "$d=1/(500\\,\\mathrm{mm^{-1}})=2{,}00\\,\\mathrm{\\mu m}$."
      },
      {
        "title": "Ordnungen zuordnen",
        "task": "Berechne die Winkel der ersten Ordnung und untersuche, ob die vierte Ordnung von $450\\,\\mathrm{nm}$ mit einer Ordnung von $600\\,\\mathrm{nm}$ zusammenfällt.",
        "solution": "$\\alpha_{450}=\\arcsin(0{,}225)\\approx13{,}00^\\circ$; $\\alpha_{600}=\\arcsin(0{,}300)\\approx17{,}46^\\circ$. Es gilt $4\\cdot450=3\\cdot600\\,\\mathrm{nm}$; beide Ordnungen liegen bei $\\arcsin(0{,}9)\\approx64{,}16^\\circ$."
      },
      {
        "title": "Optimierung bewerten",
        "task": "Beurteile: „Mehr beleuchtete Spalte verschieben die Hauptmaxima und verhindern jede Ordnungsüberlagerung.“",
        "solution": "Bei fester Gitterkonstante bleiben die Hauptmaximalagen erhalten. Mehr Spalte verengen die Hauptmaxima, beheben aber die beschriebene exakte Ordnungsüberlagerung nicht. Normierte Profile machen keine Aussage über gleiche absolute Leistung."
      }
    ],
    "extension": "Leite aus $d\\sin\\alpha=k\\lambda$ die Winkeldispersion ab.",
    "extensionHint": "$\\mathrm d\\alpha/\\mathrm d\\lambda=k/(d\\cos\\alpha)$.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
