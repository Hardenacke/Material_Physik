window.LESSON = {
  "id": 3,
  "slug": "Doppelspalt_Licht",
  "short": "Doppelspalt mit Licht",
  "subtitle": "Wie misst man eine Lichtwellenlänge?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Schwingungen und Wellen",
  "goal": "Die Lichtwellenlänge aus einem vermessenen Interferenzbild bestimmen und Näherung sowie Messunsicherheit beurteilen.",
  "hook": "Eine unbekannte Lichtwellenlänge messen",
  "impulse": "Welche Messstellen und welcher Schirmabstand liefern dir eine besonders belastbare Wellenlänge? Entscheide selbst, wie du das untersuchst.",
  "history": "Youngs Interferenzuntersuchungen zu Beginn des neunzehnten Jahrhunderts stärkten das Wellenmodell des Lichts. Der heutige Laseraufbau ist eine moderne Unterrichtsvariante. Historischer Hintergrund",
  "setup": "Kohärente Lichtquelle, Doppelspalt mit bekanntem Spaltmittenabstand $d$, Schirm im Abstand $l$ und Maßstab. Für weißes Licht ist eine geeignete zusätzliche Beleuchtungsoptik erforderlich.",
  "procedure": "Licht durch beide Spalte schicken. Die Positionen mehrerer heller Streifen messen; möglichst symmetrische Maxima auswerten. Anschließend Spaltabstand oder Lichtfarbe verändern.",
  "explanation": "Im Fernfeld gilt für Maxima $d\\sin\\alpha_k=k\\lambda$. Mit $x_k$ als Abstand vom Zentralmaximum folgt\n\n$$\\lambda=\\frac{d\\,x_k}{k\\sqrt{l^2+x_k^2}}\\approx\\frac{d\\,x_k}{kl}.$$\n\nDie zweite Form verlangt kleine Winkel. Die Einzelspaltbeugung beeinflusst die Intensität der Streifen; sie ist von deren Interferenzabstand zu unterscheiden.",
  "observation": "Ein heller Zentralstreifen und seitliche helle und dunkle Streifen erscheinen. Die Streifenabstände ändern sich mit Spaltabstand und Lichtfarbe.",
  "diagnose": [
    "Bestimme bei einem rechtwinkligen Dreieck $\\tan\\alpha$ aus Gegenkathete $x$ und Ankathete $l$.",
    "Markiere in einer eigenen Skizze den Unterschied zwischen Spaltbreite und Spaltmittenabstand."
  ],
  "recap": "Der Winkel eines Maximums wird von der optischen Achse gemessen. Ordnung $k$ zählt vom Zentralmaximum. Für kleine Winkel ist $\\sin\\alpha\\approx\\tan\\alpha$; die Genauigkeit ist zu prüfen.",
  "mini": "Zwei symmetrische Maxima erster Ordnung liegen $9{,}6\\,\\mathrm{mm}$ auseinander. Bestimme $x_1$ vom Zentrum.",
  "diagAnswers": [
    "$\\tan\\alpha=x/l$.",
    "Breite: innerhalb einer Öffnung; Mittenabstand: von einer Spaltmitte zur anderen."
  ],
  "miniAnswer": "$x_1=4{,}8\\,\\mathrm{mm}$.",
  "openQuestion": "Welche Messstellen und welcher Schirmabstand liefern dir eine besonders belastbare Wellenlänge? Entscheide selbst, wie du das untersuchst.",
  "experiment": "Wähle eine unbekannte Quelle und den Messmodus ohne Hülle. Setze Diagrammmarken an symmetrischen Maxima und vergleiche zwei Schirmabstände. Die gespeicherte Modellkarte liefert zusätzlich die exakte Position der ersten Ordnung zur Gegenkontrolle.",
  "analysis": "Wellenlängenbestimmung aus gespeicherten eigenen Messmarken und begründete Aussage zur Unsicherheit.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Wellenlängenbestimmung aus gespeicherten eigenen Messmarken und begründete Aussage zur Unsicherheit.",
  "peer": "Zwei Gruppen erhalten verschiedene Ergebnisse. Welche gespeicherte Größe würdest du zuerst vergleichen, bevor du eines als falsch bezeichnest?",
  "boundary": "Im Messmodus zunächst reine Interferenz verwenden; Profil mit Einzelspalthülle und ursprüngliche Interferenzbedingung nicht als exakt dieselbe Spitzenposition behandeln.",
  "hints": [
    "Bleibt beim Schirmvergleich derselbe Doppelspalt eingebaut? Schreibe die konstant gehaltenen Größen direkt an deine Skizze.",
    "Unterscheiden sich zwei Wellenlängen stark? Prüfe Ordnung, Längeneinheiten und die Halbierung eines symmetrisch gemessenen Abstands vor der Näherung."
  ],
  "limit": "Geometrisch genaue Winkelauswertung innerhalb des Fernfeldmodells ist keine vollständige Nahfeldrechnung. Keine präzise Spitzenposition der Hüllkurve mit der reinen Interferenzbedingung gleichsetzen.",
  "modelRule": "$\\theta=\\arctan(x/l)$, $I/I_0=\\operatorname{sinc}^2(\\pi b\\sin\\theta/\\lambda)\\cos^2(\\pi d\\sin\\theta/\\lambda)$, $\\operatorname{sinc}(z)=\\sin z/z$ mit Grenzwert $1$. Im schmalen Spaltmodell liegen Interferenzmaxima bei $d\\sin\\alpha_k=k\\lambda$; die Hülle kann tatsächliche Spitzen leicht verschieben.",
  "reference": "Für die Interferenzbedingung gilt $x_1=4{,}800014\\,\\mathrm{mm}$ bei $l=2\\,\\mathrm{m}$. Die Hülle wird für die Wellenlängenmessung entweder getrennt ausgeblendet oder ihre Wirkung als Modellabweichung ausgewiesen.",
  "exit": "Der Schirmabstand wird verdoppelt. Sage die Änderung der Streifenabstände voraus und erkläre, warum sich die bestimmte Wellenlänge nicht ändern sollte.",
  "criteria": [
    "Verdopplung der gemessenen Abstände bei unveränderten übrigen Bedingungen beschrieben.",
    "Konstante Wellenlänge aus der konsistenten Geometrieauswertung begründet; Fernfeldannahme erkennbar."
  ],
  "exitSolution": "Bei unverändertem Doppelspalt und gleicher Wellenlänge verdoppeln sich im verwendeten Fernfeldmodell die Schirmabstände bei doppeltem Schirmabstand; die berechnete Wellenlänge bleibt gleich.",
  "product": [
    "Beschrifteter Aufbau sowie mindestens drei Maxima mit Ordnung und Schirmabstand; Messungen bei zwei Schirmpositionen.",
    "Wellenlänge trigonometrisch und mit Kleinwinkelnäherung berechnen; eine begründete Messunsicherheit und die Näherungsabweichung angeben."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme die Wellenlänge der aktuellen unbekannten Quelle aus dem Maximum erster Ordnung. Verwende den Messmodus ohne Hülle.",
  "analysisUnit": "nm",
  "analysisHint": "$\\lambda=d\\sin(\\arctan(x_1/L))$.",
  "calcFeedback": "Halbiere einen symmetrischen Maximaabstand und rechne alle Längen in dieselbe Einheit um.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Eigenschaften von Licht",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2025gNSWfp2_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Übung zur Wellenlängenbestimmung",
      "url": "https://www.leifiphysik.de/optik/beugung-und-interferenz/versuche/wellenlaengenbestimmung-mit-dem-doppelspalt",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/optik/wellenmodell-des-lichts/geschichte/thomas-young-1773-1829",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine unbekannte Lichtquelle",
    "context": "Ein Doppelspalt hat den Mittenabstand $d=0{,}250\\,\\mathrm{mm}$. Ein Schirm steht $L=2{,}00\\,\\mathrm{m}$ entfernt. Die beiden Maxima erster Ordnung haben ohne merkliche Einzelspalthülle den Abstand $9{,}60\\,\\mathrm{mm}$.",
    "parts": [
      {
        "title": "Geometrie erklären",
        "task": "Skizziere den Aufbau und markiere Spaltbreite, Mittenabstand und die Entfernung des ersten Maximums vom Zentrum.",
        "solution": "Der halbe Abstand der symmetrischen Maxima ergibt $x_1=4{,}80\\,\\mathrm{mm}$. Spaltbreite und Mittenabstand sind verschiedene Größen."
      },
      {
        "title": "Wellenlänge berechnen",
        "task": "Berechne $\\lambda$ mit der Winkelgeometrie und der Kleinwinkelnäherung.",
        "solution": "$\\alpha=\\arctan(x_1/L)$, $\\lambda=d\\sin\\alpha\\approx599{,}998\\,\\mathrm{nm}$. Die Näherung $\\lambda\\approx dx_1/L$ liefert $600\\,\\mathrm{nm}$."
      },
      {
        "title": "Messstrategie bewerten",
        "task": "Der gesamte Maximaabstand wird mit einer Unsicherheit $0{,}10\\,\\mathrm{mm}$ abgelesen. Schätze dessen relativen Beitrag zur Wellenlängenunsicherheit und bewerte einen größeren Schirmabstand.",
        "solution": "Der relative Beitrag beträgt ungefähr $0{,}10/9{,}60\\approx1{,}0\\,\\%$. Bei gleichem absolutem Ablesefehler sind größere Abstände günstiger; Lichtschwäche, Schirmgröße und unbekannte geometrische Fehler begrenzen den Vorteil."
      }
    ],
    "extension": "Erläutere, warum die Spitzen des vollständigen Profils mit Einzelspalthülle geringfügig von den Maxima des reinen Interferenzfaktors abweichen können.",
    "extensionHint": "Die Ableitung des Produkts enthält zusätzlich die Ableitung der Hülle. Ein Maximum des Interferenzfaktors ist deshalb im Allgemeinen kein exaktes Maximum des Gesamtprodukts.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
