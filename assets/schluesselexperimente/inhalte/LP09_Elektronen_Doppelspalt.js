window.LESSON = {
  "id": 9,
  "slug": "Elektronen_Doppelspalt",
  "short": "Doppelspalt mit Elektronen und Aufbau eines Interferenzbildes",
  "subtitle": "Zufall mit Struktur",
  "course": "GK · mit LK-Vertiefung",
  "category": "Ladungen und Quantenobjekte",
  "goal": "Lokale Einzelereignisse von einer statistischen Verteilung unterscheiden und die Wirkung von Wegmarkierung erklären.",
  "hook": "Wann wird aus Punkten ein Muster?",
  "impulse": "Wann würdest du sagen, dass deine Daten ein Verteilungsmuster stützen? Lege vor der Messung fest, welche Vergleiche dich überzeugen könnten.",
  "history": "Jönssons Elektroneninterferenzen am Doppelspalt wurden $1961$ veröffentlicht. Die Tübinger Sammlung dokumentiert die zugrunde liegenden Experimente aus $1960$. Der spätere Nachweis einzelner Ereignisse verdeutlicht zusätzlich den statistischen Aufbau des Musters. Universität Tübingen",
  "setup": "Elektronenquelle, Beschleunigung, sehr feine Doppelspaltstruktur und ortsauflösender Detektor im Vakuum; im Unterricht Originalaufnahmen, Film oder Simulation.",
  "procedure": "Die Verteilungen bei einzeln geöffneten und gemeinsam geöffneten Spalten vergleichen. Bei geringem Teilchenfluss die Auftrefforte schrittweise sammeln. Welcher-Weg-Markierung als gesonderte Variation behandeln.",
  "explanation": "Es gilt $\\lambda=h/p$, nichtrelativistisch $\\lambda=h/\\sqrt{2m_e eU}$. Die Ortsverteilung wird durch Wahrscheinlichkeitsamplituden beschrieben:\n\n$$P(x)\\propto|\\psi_1(x)+\\psi_2(x)|^2.$$\n\nBei unterscheidbaren Wegen entfällt der Interferenzterm in der beobachteten Verteilung. Ein sicher vorhersagbarer Einzelauftreffort folgt daraus nicht. Den Aufbau des Musters mit stark intensitätsreduziertem Licht vergleichend betrachten.",
  "observation": "Einzelne Elektronen werden lokal registriert. Viele Ereignisse ergeben bei kohärenter Beleuchtung beider Spalte ein Interferenzmuster. Die Verteilungen bei abwechselnd geöffneten Spalten ergeben dieses Muster nicht.",
  "diagnose": [
    "Was registriert ein ortsauflösender Detektor unmittelbar: Bahn oder Auftreffort?",
    "Wie ändert sich der Impuls eines nichtrelativistischen Elektrons bei vierfacher Beschleunigungsspannung?"
  ],
  "recap": "Eine Ortsverteilung beschreibt Häufigkeiten vieler Nachweise. Die De-Broglie-Wellenlänge ist $\\lambda=h/p$. Eine unbekannte klassische Bahn ist nicht dasselbe wie eine quantenmechanische Wahrscheinlichkeitsamplitude.",
  "mini": "Warum ist eine Verteilung aus zehn Treffern weniger aussagekräftig als eine aus zehntausend unter gleichen Bedingungen?",
  "diagAnswers": [
    "Einen lokalen Auftreffort, keine vollständige Bahn.",
    "Er verdoppelt sich, da $p\\propto\\sqrt U$."
  ],
  "miniAnswer": "Relative Stichprobenschwankungen sind bei kleiner Ereigniszahl größer; ein einzelner Durchlauf kann das erwartete Muster verdecken.",
  "openQuestion": "Wann würdest du sagen, dass deine Daten ein Verteilungsmuster stützen? Lege vor der Messung fest, welche Vergleiche dich überzeugen könnten.",
  "experiment": "Beginne mit wenigen Treffern und erhöhe ihre Zahl bei gleicher Spannung. Vergleiche kohärent offene, abwechselnd geöffnete und vollständig markierte Spalte. Eine neue Stichprobe verändert nur den Zufallsstartwert.",
  "analysis": "Ein Vergleich bei ähnlicher Ereigniszahl und eine Aussage, was einzelne Treffer und viele Treffer jeweils tragen.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Ein Vergleich bei ähnlicher Ereigniszahl und eine Aussage, was einzelne Treffer und viele Treffer jeweils tragen.",
  "peer": "Sind zwei unterschiedliche Punktbilder bereits ein Beleg für unterschiedliche Physik? Vereinbart gemeinsam, welchen Vergleich ihr noch braucht.",
  "boundary": "Keine klassischen Flugbahnen durch die Spalte zeichnen; Zufallseinstellung, Modellbedingung und Ereigniszahl bleiben mit jedem Durchlauf gespeichert.",
  "hints": [
    "Vergleichst du zwei gleichzeitig offene kohärente Wege mit deren zeitlicher Abwechslung? Zeichne die drei Bedingungen zunächst ausdrücklich getrennt.",
    "Die Spannung verändert zuerst den Impuls. Verfolge dann die Wellenlänge und erst danach den erwarteten Streifenabstand."
  ],
  "limit": "Deterministische Zufallsfolge Mulberry32 mit wählbarem Startwert; inverse diskrete Verteilungsfunktion und vierzig Histogrammklassen. Die Schirmvorschau zeigt höchstens 1500 Treffer; das Histogramm verwendet alle gewählten Ereignisse. Es werden keine klassischen Einzelbahnen berechnet.",
  "modelRule": "$\\lambda=h/\\sqrt{2m_eeU}$; kohärente Dichte proportional zu Einzelspalthülle mal $\\cos^2(\\pi d\\sin\\theta/\\lambda)$. Bei vollständiger Wegmarkierung oder zeitlicher Abwechslung fehlt der Interferenzterm. Jede Dichte im dargestellten Bereich eigens normieren. Referenzzufall: PCG64 mit Startwert 202609; diskrete Dichte auf 401 gleichabständigen x-Werten, Ziehung über normierte kumulierte Gewichte. Eine erneute Stichprobe erhält einen anderen Startwert.",
  "reference": "Der Zufallsstartwert reproduziert denselben Browserlauf. Die browserseitige Mulberry32-Folge unterscheidet sich von früheren Python-Referenzfolgen; verglichen werden physikalische Modelle und statistische Größen.",
  "exit": "Einzelne Treffer erscheinen lokal, viele Treffer bilden Interferenzstreifen. Erkläre, warum diese beiden Beobachtungen zusammenpassen.",
  "criteria": [
    "Lokaler Nachweis eines Einzelereignisses benannt.",
    "Einzelort nicht exakt, statistische Verteilung für gegebene Bedingungen jedoch vorhersagbar.",
    "Kein Elektron-Elektron-Zusammenstoß als notwendige Ursache der Interferenz behauptet."
  ],
  "exitSolution": "Einzelne Nachweise sind lokal und nicht exakt vorhersagbar; die Häufigkeitsverteilung vieler Ereignisse folgt dem angegebenen Interferenzmodell. Einzelereignis und Verteilung ausdrücklich verbinden.",
  "product": [
    "Drei Spaltbedingungen bei vergleichbarer Ereigniszahl mit mindestens einer Wiederholung vergleichen.",
    "Lokale Einzelereignisse, Interferenzverteilung und Wegmarkierung erklären; keine unbeobachteten klassischen Wege als Befund ausgeben."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne die De-Broglie-Wellenlänge für die aktuelle Beschleunigungsspannung.",
  "analysisUnit": "pm",
  "analysisHint": "$\\lambda=h/\\sqrt{2m_eeU}$.",
  "calcFeedback": "Rechne zunächst in SI-Einheiten und danach in Pikometer um.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Elektroneninterferenz, grundlegend",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2025gNQMmg1_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "IQB-Abitur: Elektroneninterferenz, erhöht",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2025eNQMmg1_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Universität Tübingen",
      "url": "https://www.emuseum.uni-tuebingen.de/de/objects/25306/elektroneninterferenzen-am-doppelspalt",
      "note": ""
    },
    {
      "label": "LEIFI: Intensitätsverteilung hinter dem Doppelspalt",
      "url": "https://www.leifiphysik.de/quantenphysik/quantenobjekt-elektron/aufgabe/intensitaetsverteilung-hinter-dem-doppelspalt",
      "note": ""
    },
    {
      "label": "Elektronen am Doppelspalt, BY 2017",
      "url": "https://www.leifiphysik.de/quantenphysik/quantenobjekt-elektron/aufgabe/elektronen-am-doppelspalt-abitur-2017-ph12-1-a1",
      "note": ""
    }
  ],
  "exam": {
    "title": "Ein Interferenzbild entsteht",
    "context": "Elektronen werden durch $100\\,\\mathrm{V}$ beschleunigt. Das idealisierte Modell hat Spaltmittenabstand $d=1{,}00\\,\\mathrm{\\mu m}$ und Schirmabstand $L=1{,}00\\,\\mathrm{m}$. Die Elektronen werden einzeln registriert; die Spaltwege werden zunächst nicht markiert.",
    "parts": [
      {
        "title": "De-Broglie-Wellenlänge",
        "task": "Berechne $\\lambda=h/\\sqrt{2m_eeU}$.",
        "solution": "$\\lambda\\approx1{,}226\\cdot10^{-10}\\,\\mathrm{m}=122{,}6\\,\\mathrm{pm}$."
      },
      {
        "title": "Streifenabstand",
        "task": "Berechne den Streifenabstand in Kleinwinkelnäherung. Beschreibe den Unterschied zwischen wenigen und sehr vielen registrierten Elektronen.",
        "solution": "$\\Delta x\\approx L\\lambda/d=0{,}123\\,\\mathrm{mm}$. Einzelne Treffer sind lokal; mit wachsender Zahl wird die statistische Verteilung einschließlich der Interferenzstruktur erkennbar."
      },
      {
        "title": "Bedingungen vergleichen",
        "task": "Vergleiche beide kohärent offenen Spalte, abwechselnd geöffnete Spalte und vollständig unterscheidbare Wege.",
        "solution": "Nur die kohärente Überlagerung ununterscheidbarer Alternativen enthält den Interferenzterm. Abwechselnd geöffnete Spalte und vollständig markierte Wege ergeben hier dieselbe Summe der Einzelspaltwahrscheinlichkeiten. Das Modell zeichnet keine klassischen Einzelbahnen durch beide Spalte."
      }
    ],
    "extension": "Zeige an $|\\psi_1+\\psi_2|^2$ den Interferenzterm.",
    "extensionHint": "$|\\psi_1|^2+|\\psi_2|^2+2\\operatorname{Re}(\\psi_1^*\\psi_2)$. Bei vollständiger Weginformation sind die zugehörigen Markierungszustände orthogonal; der Interferenzterm verschwindet nach Summation über diese Zustände.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
