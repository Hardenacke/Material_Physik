window.LESSON = {
  "id": 18,
  "slug": "LC_Schwingkreis",
  "short": "Elektromagnetischer Schwingkreis – LC-Kreis",
  "subtitle": "Energie pendelt zwischen zwei Feldern",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Die Vorgänge im Schwingkreis während einer Periode qualitativ erklären und Periodenänderungen im angegebenen Modell untersuchen.",
  "hook": "Gleiche Periode, anderer Energieaustausch",
  "impulse": "Finde zwei erlaubte LC-Kombinationen mit gleicher Periodendauer. Was könnte sich trotzdem unterscheiden?",
  "history": "Der Schwingkreis gehört zur Entwicklung der elektromagnetischen Schwingungs- und Funktechnik im neunzehnten Jahrhundert. Er erweitert die Betrachtung vom Speichern elektrischer Energie zum Austausch zwischen elektrischem und magnetischem Feld. Historischer Überblick",
  "setup": "Kondensator, Spule mit Induktivität $L$, Umschalter und Oszilloskop. Für freie Schwingungen wird der vorgeladene Kondensator von der Quelle getrennt mit der Spule verbunden.",
  "procedure": "Den Kondensator laden, umschalten und die Spannung aufzeichnen. Mit anderen Kapazitäten wiederholen. Die Dämpfung bei veränderter Schaltungsbelastung vergleichen.",
  "explanation": "Im idealisierten ungedämpften Modell gilt\n\n$$E_\\mathrm{el}=\\frac12CU_C^2,\\qquad E_\\mathrm{mag}=\\frac12LI^2,\\qquad T=2\\pi\\sqrt{LC}.$$\n\nElektrische und magnetische Feldenergie wechseln einander ab. **GK:** qualitative Prozesse und Energiebetrachtung; **LK:** Thomson-Gleichung, Differentialgleichung und Dämpfung vertiefen. Für einen einfach modellierten Serienschwingkreis lautet die Spannungshülle $\\hat U(t)=\\hat U_0e^{-Rt/(2L)}$.",
  "observation": "Die Spannung wechselt ihr Vorzeichen. Im realen Aufbau nehmen die Amplituden ab. Eine größere Kapazität verlängert bei gleicher Spule die Periodendauer.",
  "diagnose": [
    "Welches Bauteil speichert bei vorhandener Ladung elektrische Feldenergie?",
    "Welches Bauteil speichert bei fließendem Strom magnetische Feldenergie?"
  ],
  "recap": "Im idealen LC-Kreis wechseln elektrische und magnetische Energie. Spannung und Strom erreichen ihre Extremwerte nicht gleichzeitig. $E_C=CU_C^2/2$ und $E_L=LI^2/2$.",
  "mini": "Ein geladener Kondensator wird mit einer Spule verbunden. Wo liegt die Energie im ersten Moment vor der einsetzenden Stromänderung?",
  "diagAnswers": [
    "Der Kondensator.",
    "Die Spule."
  ],
  "miniAnswer": "Im elektrischen Feld des Kondensators; der Anfangsstrom ist null.",
  "openQuestion": "Finde zwei erlaubte LC-Kombinationen mit gleicher Periodendauer. Was könnte sich trotzdem unterscheiden?",
  "experiment": "Starte mit dem idealen verlustfreien Kreis und vergleiche die beiden Feldenergien. Schalte erst danach den Widerstand hinzu. Vergleiche Periodendauer und Energieabnahme bei geeigneten unveränderten Größen.",
  "analysis": "Zwei begründete Modellfälle und eine zeitlich konsistente Zuordnung von Strom, Spannung und Energieformen.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Zwei begründete Modellfälle und eine zeitlich konsistente Zuordnung von Strom, Spannung und Energieformen.",
  "peer": "Zeigt gleiche Periodendauer bereits denselben Schwingkreis? Welche weitere Größe würdest du vergleichen?",
  "boundary": "Keine beliebigen neuen Anfangsströme als vorhanden voraussetzen. Dämpfung wird getrennt aktiviert und bleibt im vereinbarten unterkritischen Bereich.",
  "hints": [
    "Soll größter Strom gleichzeitig mit größter Kondensatorspannung auftreten? Vergleiche den geladenen Anfangszustand mit dem Zustand nach einer Viertelperiode.",
    "Ein verändertes L und eine veränderte Dämpfung wurden vermischt. Vergleiche zuerst zwei ideale Durchläufe und aktiviere den Widerstand anschließend getrennt."
  ],
  "limit": "Keine Sinuslösung im aperiodischen Grenzfall behaupten. Für die vorgesehene Zusatzdämpfung sind die angegebenen Differentialgleichungen zu lösen; keine frei erfundene Abklinghülle auf beide Größen legen.",
  "modelRule": "Orientierung: $I=-\\dot Q$. Es gelten $\\dot Q=-I$ und $L\\dot I+RI=Q/C$, also $\\dot E_{ges}=-RI^2$. Für $R=0$: $Q=CU_0\\cos(\\omega_0t)$, $I=CU_0\\omega_0\\sin(\\omega_0t)$, $\\omega_0=1/\\sqrt{LC}$.",
  "reference": "$T=6{,}28319\\,\\mathrm{ms}$, $I_{max}=0{,}050\\,\\mathrm{A}$, Gesamtenergie $0{,}125\\,\\mathrm{mJ}$. Nach einer Viertelperiode ist die Energie rein magnetisch.",
  "exit": "Die Kondensatorspannung ist im idealen LC-Kreis maximal. Beschreibe Strom und gespeicherte Energie zu diesem Zeitpunkt.",
  "criteria": [
    "$I=0$ beim maximalen Betrag der Kondensatorspannung.",
    "Gespeicherte Energie rein elektrisch; magnetische Energie zu diesem Zeitpunkt null im idealen Modell."
  ],
  "exitSolution": "Bei maximalem Betrag der Kondensatorspannung ist im idealen LC-Kreis $I=0$; die Energie ist elektrisch gespeichert und die magnetische Energie ist null.",
  "product": [
    "Zu Beginn sowie nach einer Viertel-, halben und ganzen Periode Q, I und Energieverteilung zuordnen.",
    "Die Wirkung größerer L- und C-Werte getrennt untersuchen; im Idealmodell konstante Gesamtenergie und im gedämpften Modell Energieabnahme begründen."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme die anfängliche Gesamtenergie des aktuellen Schwingkreises bei $U_0=5\\,\\mathrm{V}$.",
  "analysisUnit": "mJ",
  "analysisHint": "$E_0=CU_0^2/2$.",
  "calcFeedback": "Setze die Kapazität in Farad ein.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Blitzdetektor",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026ENSWmg3_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Einübung der Thomson-Formel",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-schwingungen/aufgabe/einuebung-der-thomson-formel",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Überblick",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-wellen/geschichte/von-faraday-zu-marconi",
      "note": ""
    },
    {
      "label": "Blitzdetektor – IQB-Pool 2026, erhöhtes Niveau",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-schwingungen/aufgabe/blitzdetektor-iqb-abiturpruefungsaufgaben-physik-2026-ea",
      "note": ""
    }
  ],
  "exam": {
    "title": "Energie pendelt zwischen zwei Speichern",
    "context": "Ein idealer LC-Kreis enthält $L=0{,}100\\,\\mathrm{H}$ und $C=10{,}0\\,\\mathrm{\\mu F}$. Anfangs ist der Kondensator auf $U_0=5{,}0\\,\\mathrm{V}$ geladen; der Spulenstrom ist null.",
    "parts": [
      {
        "title": "Periodendauer",
        "task": "Berechne $T$.",
        "solution": "$T=2\\pi\\sqrt{LC}=6{,}28\\,\\mathrm{ms}$."
      },
      {
        "title": "Energie und maximaler Strom",
        "task": "Berechne die Gesamtenergie und den maximalen Strom.",
        "solution": "$E_0=CU_0^2/2=0{,}125\\,\\mathrm{mJ}$. Bei leerem Kondensator gilt $LI_\\mathrm{max}^2/2=E_0$, daher $I_\\mathrm{max}=0{,}050\\,\\mathrm{A}$."
      },
      {
        "title": "Dämpfung",
        "task": "Erkläre die Wirkung eines zusätzlichen Serienwiderstands auf die Energie und die Interpretation der idealen Rechnung.",
        "solution": "Die Summe aus Feldenergien nimmt durch Wärmeabgabe ab. Die ideale Energieerhaltung gilt für den verlustfreien Kreis; im realen gedämpften Kreis bleibt nur die Gesamtenergie unter Einschluss der Wärme erhalten. Im unterkritisch gedämpften Fall ändert sich auch die Schwingungsfrequenz geringfügig."
      }
    ],
    "extension": "Gib die gedämpfte Kreisfrequenz und die Voraussetzung für eine Schwingung an.",
    "extensionHint": "$\\omega_d=\\sqrt{1/(LC)-(R/(2L))^2}$; unterkritische Dämpfung bei $R<2\\sqrt{L/C}$.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
