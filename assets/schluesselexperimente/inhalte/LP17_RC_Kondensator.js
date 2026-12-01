window.LESSON = {
  "id": 17,
  "slug": "RC_Kondensator",
  "short": "Auf- und Entladen eines Kondensators – RC-Kreis",
  "subtitle": "Wie schnell lädt ein Kondensator?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Den Einfluss von Widerstand und Kapazität auf Ladeprozesse untersuchen und eine unbekannte Kapazität bestimmen.",
  "hook": "Eine Kapazität mit eigener Messstrategie finden",
  "impulse": "Wie kannst du eine verborgene Kapazität bestimmen? Wähle eine Lade- oder Entlademessung und begründe, welche Zeitpunkte besonders hilfreich sind.",
  "history": "Die Leidener Flasche aus der Mitte des achtzehnten Jahrhunderts ist ein früher Kondensator. Die Untersuchung zeitlicher Ladeprozesse verbindet Elektrostatik mit der Dynamik elektrischer Schaltungen. Historischer Hintergrund",
  "setup": "Kondensator, bekannter Widerstand $R$, Gleichspannungsquelle und Umschalter; Messung der Kondensatorspannung, optional der Stromstärke.",
  "procedure": "Einen entladenen Kondensator über den Widerstand aufladen. Danach die Quelle abtrennen und über den Widerstand entladen. Messreihen bei verändertem $R$ beziehungsweise $C$ aufnehmen.",
  "explanation": "Im idealen RC-Modell gilt\n\n$$U_{C,\\mathrm{Laden}}(t)=U_0\\left(1-e^{-t/(RC)}\\right),\\qquad U_{C,\\mathrm{Entladen}}(t)=U_0e^{-t/(RC)}.$$\n\nDie Zeitkonstante beträgt $\\tau=RC$. Aus $I=\\mathrm dQ/\\mathrm dt$ und $Q=CU_C$ folgt der Stromverlauf. Bei der Entladung liefert $\\ln(U_C/U_0)$ gegen $t$ die Steigung $-1/(RC)$. Innenwiderstände und Messgerätebelastung können relevant sein.",
  "observation": "Beim Laden steigt die Spannung zunächst schnell und danach langsamer. Beim Entladen fällt sie entsprechend ab. Größere Widerstände oder Kapazitäten verlängern den Verlauf.",
  "diagnose": [
    "Welche Stromstärke folgt aus $U_R=5\\,\\mathrm{V}$ und $R=10\\,\\mathrm{k\\Omega}$?",
    "Was bedeutet $C=Q/U$ für die gespeicherte Ladung bei verdoppelter Spannung und gleicher Kapazität?"
  ],
  "recap": "Beim Laden gilt $U_R=U_0-U_C$. Beim Entladen bestimmt die Kondensatorspannung den Strom im Entladewiderstand. Die charakteristische Zeit ist $\\tau=RC$.",
  "mini": "Berechne die Zeitkonstante für $R=20\\,\\mathrm{k\\Omega}$ und $C=50\\,\\mathrm{\\mu F}$.",
  "diagAnswers": [
    "$I=0{,}5\\,\\mathrm{mA}$.",
    "Die Ladung verdoppelt sich."
  ],
  "miniAnswer": "$\\tau=RC=1\\,\\mathrm{s}$.",
  "openQuestion": "Wie kannst du eine verborgene Kapazität bestimmen? Wähle eine Lade- oder Entlademessung und begründe, welche Zeitpunkte besonders hilfreich sind.",
  "experiment": "Untersuche denselben Kondensator bei mehreren Widerständen. Vergleiche Lade- und Entladevorgang und nutze die jeweils passende Schwelle. Die Messkarte hält die exakte Modell-Schwellenzeit als Gegenkontrolle fest.",
  "analysis": "Eine aus den eigenen Daten bestimmte Kapazität und ein begründeter Vergleich von Strom und Spannung.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine aus den eigenen Daten bestimmte Kapazität und ein begründeter Vergleich von Strom und Spannung.",
  "peer": "Welche deiner Messmarken beeinflusst das Ergebnis besonders stark? Welche zweite Auswertung könnte deine Kapazität unabhängig prüfen?",
  "boundary": "Lade- und Entladeschwellen sowie alte und neue Zeitkonstante unterscheiden; der unbekannte Modellparameter bleibt vor der eigenen Auswertung verborgen.",
  "hints": [
    "Wenn Widerstand und Kapazität gleichzeitig verändert werden, bleibt die Ursache unklar. Halte je Messreihe eine der beiden Größen fest.",
    "Welcher Spannungsanteil definiert hier die Zeitkonstante? Ordne zuerst Laden oder Entladen zu und benutze den passenden Zielwert."
  ],
  "limit": "Ein Spannungswert nach jeweils eigener Zeitkonstante ist ein anderer Vergleich als ein Wert zur selben Uhrzeit. Innenwiderstände dürfen nur in einem getrennt deklarierten Zusatzmodell auftreten.",
  "modelRule": "Entladen: $U_C=U_0e^{-t/(RC)}$. Laden aus ungeladenem Zustand: $U_C=U_0(1-e^{-t/(RC)})$, $I=(U_0/R)e^{-t/(RC)}$. Vorzeichen der Stromanzeige über einen festen Pfeil festlegen.",
  "reference": "$\\tau=1\\,\\mathrm{s}$; Entladespannungen $5{,}000;3{,}033;1{,}839;0{,}677;0{,}249\\,\\mathrm{V}$. Bei doppeltem R zur alten Zeit $1\\,\\mathrm{s}$ etwa $3{,}033\\,\\mathrm{V}$, zur neuen Zeitkonstante $2\\,\\mathrm{s}$ etwa $1{,}839\\,\\mathrm{V}$.",
  "exit": "Zwei ideale Entladungen starten mit $U_0=5\\,\\mathrm{V}$ und $C=100\\,\\mathrm{\\mu F}$. Nur R wird von $10$ auf $20\\,\\mathrm{k\\Omega}$ geändert. Vergleiche (a) beide Zeitkonstanten, (b) beide Spannungen nach jeweils eigener Zeitkonstante und (c) beide Spannungen zur selben Uhrzeit $t=1\\,\\mathrm{s}$.",
  "criteria": [
    "$\\tau_1=1\\,\\mathrm{s}$ und $\\tau_2=2\\,\\mathrm{s}$.",
    "Nach jeweils eigener Zeitkonstante beide etwa $1{,}84\\,\\mathrm{V}$.",
    "Zur selben Uhrzeit $1\\,\\mathrm{s}$ etwa $1{,}84\\,\\mathrm{V}$ und $3{,}03\\,\\mathrm{V}$; beide Vergleichsarten ausdrücklich unterschieden."
  ],
  "exitSolution": "$\\tau_1=RC=1\\,\\mathrm{s}$, $\\tau_2=2\\,\\mathrm{s}$. Nach jeweils eigener Zeitkonstante gilt $U=5/e\\approx1{,}84\\,\\mathrm{V}$. Zur gleichen Zeit $t=1\\,\\mathrm{s}$ sind die Spannungen dagegen $5e^{-1}\\approx1{,}84\\,\\mathrm{V}$ und $5e^{-1/2}\\approx3{,}03\\,\\mathrm{V}$.",
  "product": [
    "Getrennte R- und C-Vergleiche sowie eine Messreihe mit unbekanntem C dokumentieren; Parameter pro Durchlauf sichern.",
    "Kapazität aus Zeitkonstante und bekanntem Widerstand bestimmen, Unsicherheit begründen und fallenden Ladestrom trotz steigender Kondensatorspannung erklären."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme die Kapazität des aktuellen Kondensators aus dem Widerstand und der passenden Schwellenzeit.",
  "analysisUnit": "\\mu F",
  "analysisHint": "$C=\\tau/R$. Beim Entladen gilt dort $U/U_0=e^{-1}$; beim Laden $U/U_0=1-e^{-1}$.",
  "calcFeedback": "Kiloohm und Mikrofarad müssen richtig umgerechnet werden.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2026 / IQB: Kornfeuchte",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/kondensator-kapazitaet/aufgabe/feuchtigkeitsmessung-von-getreide-abitur-2026-ea-a1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Abitur BY 2000: Goldcap",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/kondensator-kapazitaet/aufgabe/entladen-eines-goldcaps-abitur-2000-lk-a5-1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/ladungen-felder-mittelstufe/versuche/leidener-flasche",
      "note": ""
    }
  ],
  "exam": {
    "title": "Ein unbekannter Kondensator",
    "context": "Ein auf $5{,}0\\,\\mathrm{V}$ geladener Kondensator wird über $R=10{,}0\\,\\mathrm{k\\Omega}$ entladen. Nach $1{,}00\\,\\mathrm{s}$ beträgt seine Spannung $1{,}84\\,\\mathrm{V}$.",
    "parts": [
      {
        "title": "Verlauf erklären",
        "task": "Beschreibe Spannung und Betrag der Stromstärke während der Entladung.",
        "solution": "Beide Beträge nehmen exponentiell ab. Bei passiver Entladung ist der Strom bei der gewählten Laderichtung negativ; das Vorzeichen muss zur Schaltung passen."
      },
      {
        "title": "Kapazität bestimmen",
        "task": "Berechne $C$ und die anfängliche Energie.",
        "solution": "$C=-t/[R\\ln(U/U_0)]\\approx100\\,\\mathrm{\\mu F}$. $E_0=CU_0^2/2\\approx1{,}25\\,\\mathrm{mJ}$."
      },
      {
        "title": "Messweg beurteilen",
        "task": "Beurteile, ob dieselbe Formel unverändert auf die Spannung beim Aufladen angewendet werden darf.",
        "solution": "Beim Laden aus dem ungeladenen Zustand gilt $U_C=U_0(1-e^{-t/(RC)})$. Bei $t=RC$ sind etwa $63{,}2\\,\\%$ erreicht; bei der Entladung verbleiben etwa $36{,}8\\,\\%$. Die Messschwellen müssen zum Vorgang passen."
      }
    ],
    "extension": "Zeige, dass die Halbierung der Entladespannung nach $t_{1/2}=RC\\ln2$ erfolgt.",
    "extensionHint": "Setze $U_C/U_0=1/2=e^{-t/(RC)}$ und logarithmiere.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
