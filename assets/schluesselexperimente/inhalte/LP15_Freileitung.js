window.LESSON = {
  "id": 15,
  "slug": "Freileitung",
  "short": "Modellversuch zur Freileitung",
  "subtitle": "Warum helfen hohe Spannungen?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Leitungsverluste bei klar festgelegten Vergleichsbedingungen bestimmen und eine technische Maßnahme begründen.",
  "hook": "Ein Übertragungsnetz mit Zielkonflikt",
  "impulse": "Wie möchtest du die Leitungsverluste senken, ohne den Vergleich zu verfälschen? Wähle zuerst eine Strategie und kennzeichne die Bezugsstelle deiner Spannung.",
  "history": "Die Entwicklung elektrischer Versorgungsnetze machte die verlustarme Übertragung über große Entfernungen zu einer technischen Schlüsselfrage. Transformatoren ermöglichten die Anpassung von Erzeugungs-, Übertragungs- und Verbraucherspannungen. Geschichte der Elektrifizierung",
  "setup": "Geeignete Wechselspannungsquelle, hochtransformierender Transformator, Leitungswiderstände, heruntertransformierender Transformator und Verbraucher mit Leistungsmessung. Für den Schulaufbau ausschließlich eine dafür ausgelegte Modellanordnung verwenden.",
  "procedure": "Übertragung mit und ohne Spannungsanpassung vergleichen. Spannungen und Ströme messen; Verbraucherleistung und Leitungsverluste berücksichtigen.",
  "explanation": "Für eine ohmsche Modellleitung gilt\n\n$$P_\\mathrm{V}=I^2R_\\mathrm{L}.$$\n\nBei vergleichbarer übertragener Wirkleistung und näherungsweise $P=UI$ sinkt der Strom mit steigender Spannung. Dann folgt näherungsweise $P_\\mathrm{V}=R_\\mathrm{L}(P/U)^2$. Die Aussage setzt fest, was beim Vergleich konstant bleibt. Hin- und Rückleiter sowie Transformatorverluste berücksichtigen.",
  "observation": "Die Leitungswiderstände verringern die beim Verbraucher verfügbare Leistung. Bei geeigneter Hoch- und Rücktransformation fällt der Anteil der Leitungsverluste geringer aus.",
  "diagnose": [
    "Zwei Leitungsabschnitte haben je $5\\,\\Omega$. Bestimme ihren Reihenwiderstand.",
    "Welche Beziehung verbindet Leistung, Spannung und Strom bei einem ohmschen Verbraucher beziehungsweise passenden Effektivwerten?"
  ],
  "recap": "Leitungsverluste sind $P_V=I^2R_L$. Für einen Vergleich muss feststehen, ob die Nutzleistung oder der Lastwiderstand konstant gehalten wird und wo die Spannung gemessen wird.",
  "mini": "Bei $I=0{,}5\\,\\mathrm{A}$ und $R_L=10\\,\\Omega$: Bestimme Verlustleistung und Spannungsabfall.",
  "diagAnswers": [
    "$R_L=10\\,\\Omega$.",
    "$P=UI$; die Größen müssen sich auf denselben Anschluss beziehungsweise dieselbe Bezugsstelle beziehen."
  ],
  "miniAnswer": "$P_V=2{,}5\\,\\mathrm{W}$, $\\Delta U=5\\,\\mathrm{V}$.",
  "openQuestion": "Wie möchtest du die Leitungsverluste senken, ohne den Vergleich zu verfälschen? Wähle zuerst eine Strategie und kennzeichne die Bezugsstelle deiner Spannung.",
  "experiment": "Vergleiche die Empfängerspannung zuerst bei gleicher Nutzleistung. Wechsle danach bewusst in den Modus mit fester ohmscher Last. Sichere und kennzeichne die beiden Vergleichsreihen getrennt.",
  "analysis": "Zwei konsistente Bilanzen und eine Empfehlung, die ihre Vergleichsbedingungen nennt.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Zwei konsistente Bilanzen und eine Empfehlung, die ihre Vergleichsbedingungen nennt.",
  "peer": "Kannst du zeigen, weshalb dieselbe Formulierung höhere Spannung in zwei verschiedenen Modi zu verschiedenen Stromaussagen führen kann?",
  "boundary": "Empfänger- und Quellenspannung nicht vertauschen; die geregelte Last von Modus A nicht als unveränderten ohmschen Verbraucher ausgeben.",
  "hints": [
    "Du hast gleiche Nutzleistung und gleichen Lastwiderstand zugleich vorausgesetzt, obwohl die Empfängerspannung verändert wird. Entscheide dich für einen eindeutig definierten Vergleich.",
    "Die Viertelung der Verluste gilt hier wegen gleicher Nutzleistung am definierten Empfängeranschluss. Schreibe diese Bedingung zusammen mit der Rechnung auf."
  ],
  "limit": "Die klare Unterscheidung der Bezugsstellen ist Teil des Lernziels. Fernleitungsnetz, Blindleistung und reale Regelung sind nicht vollständig modelliert.",
  "modelRule": "A: $I=P_N/U_R$, $U_S=U_R+IR_L$, $P_V=I^2R_L$. B: $I=U_S/(R_N+R_L)$, $P_N=I^2R_N$. Die Regelung in A entspricht keiner unverändert festen ohmschen Last.",
  "reference": "A: bei $U_R=10,20,40\\,\\mathrm{V}$ folgen $I=1;0{,}5;0{,}25\\,\\mathrm{A}$, $P_V=10;2{,}5;0{,}625\\,\\mathrm{W}$ und $U_S=20;25;42{,}5\\,\\mathrm{V}$. B: Verdopplung von $U_S$ verdoppelt $I$ und vervierfacht beide ohmschen Leistungen.",
  "exit": "Modus A: Am Empfängeranschluss bleibt $P_N=10\\,\\mathrm{W}$ konstant; die dort gemessene Spannung $U_R$ wird von $10$ auf $20\\,\\mathrm{V}$ erhöht. Der gesamte Leitungswiderstand bleibt $10\\,\\Omega$; die Quelle wird passend nachgeregelt. Bestimme Strom, Leitungsverlust und nötige Quellenspannung vor und nach der Änderung.",
  "criteria": [
    "Vorher $I=1\\,\\mathrm{A}$, $P_V=10\\,\\mathrm{W}$, $U_S=20\\,\\mathrm{V}$.",
    "Nachher $I=0{,}5\\,\\mathrm{A}$, $P_V=2{,}5\\,\\mathrm{W}$, $U_S=25\\,\\mathrm{V}$.",
    "Nutzleistung und Spannung am selben Empfängeranschluss verwendet; Eingangsleistung jeweils mit dem Verlust bilanziert."
  ],
  "exitSolution": "Empfängerseitig $I=P_N/U_R$: vorher $1\\,\\mathrm{A}$ und nachher $0{,}5\\,\\mathrm{A}$. Damit $P_V=10$ beziehungsweise $2{,}5\\,\\mathrm{W}$. Die passend geregelte Quellenspannung ist $U_S=U_R+IR_L=20$ beziehungsweise $25\\,\\mathrm{V}$. Quellleistungen $20$ beziehungsweise $12{,}5\\,\\mathrm{W}$ bilanzieren jeweils Nutzleistung plus Verlust.",
  "product": [
    "Hin- und Rückleiter sowie Empfänger- und Quellenspannung in einem vollständigen Schema beschriften.",
    "Beide Vergleichsmodi getrennt auswerten und jeweils $P_{Quelle}=P_N+P_V$ prüfen; keine allgemeine Aussage über Strom ohne Lastbedingung treffen."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne den Übertragungswirkungsgrad der aktuellen Einstellung in Prozent.",
  "analysisUnit": "\\%",
  "analysisHint": "$\\eta=P_N/(P_N+P_V)$, mit $P_V=I^2R_L$.",
  "calcFeedback": "Der Leitungswiderstand umfasst bereits Hin- und Rückleiter.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Modellversuch zur Fernübertragung",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/induktion-generator-und-transformator/aufgabe/modellversuch-zur-fernuebertragung",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Geschichte der Elektrifizierung",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/induktion-generator-und-transformator/geschichte/geschichte-der-elektrifizierung",
      "note": ""
    }
  ],
  "exam": {
    "title": "Gleiche Nutzleistung übertragen",
    "context": "Eine Leitung aus Hin- und Rückleiter besitzt insgesamt $R_L=10\\,\\Omega$. Am Empfänger sollen jeweils $P_N=10\\,\\mathrm{W}$ ankommen: einmal bei $U_R=10\\,\\mathrm{V}$, einmal bei $U_R=40\\,\\mathrm{V}$.",
    "parts": [
      {
        "title": "Strom und Verlust",
        "task": "Berechne für beide Fälle Leitungsstrom und Verlustleistung.",
        "solution": "$I=P_N/U_R$: $1{,}0\\,\\mathrm{A}$ beziehungsweise $0{,}25\\,\\mathrm{A}$. $P_V=I^2R_L$: $10\\,\\mathrm{W}$ beziehungsweise $0{,}625\\,\\mathrm{W}$."
      },
      {
        "title": "Quelle und Wirkungsgrad",
        "task": "Berechne die nötige Quellenspannung und den Wirkungsgrad im zweiten Fall.",
        "solution": "$U_S=U_R+IR_L=42{,}5\\,\\mathrm{V}$. $\\eta=P_N/(P_N+P_V)=10/10{,}625\\approx94{,}1\\,\\%$."
      },
      {
        "title": "Faire Vergleiche",
        "task": "Beurteile: „Bei fester ohmscher Last senkt jede Erhöhung der Quellenspannung die Leitungsverluste.“",
        "solution": "Bei fester ohmscher Last und festem Leitungswiderstand gilt $I=U_S/(R_L+R_\\mathrm{Last})$. Mit der Quellenspannung steigen Strom und $I^2R_L$. Die Verlustsenkung im ersten Vergleich setzt gleiche Nutzleistung voraus."
      }
    ],
    "extension": "Leite den Zusammenhang $P_V\\propto1/U_R^2$ für feste Nutzleistung her.",
    "extensionHint": "$P_V=(P_N/U_R)^2R_L$; feste Größen müssen ausdrücklich benannt werden.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
