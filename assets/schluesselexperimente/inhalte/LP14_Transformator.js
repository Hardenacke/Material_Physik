window.LESSON = {
  "id": 14,
  "slug": "Transformator",
  "short": "Transformator",
  "subtitle": "Spannung ändern, Energie übertragen",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Spannungsübersetzung messen und die Unterschiede zwischen Leerlauf, Last und realen Verlusten erklären.",
  "hook": "Eine Transformatorentscheidung begründen",
  "impulse": "Welche Wicklungs- und Lastkombination passt zu deinem gewählten Ziel? Entscheide, ob du eine höhere Spannung oder einen Vergleich bei gleicher Leistung untersuchen möchtest.",
  "history": "Faradays Eisenring mit zwei Wicklungen aus $1831$ enthielt bereits das Grundprinzip der gegenseitigen Induktion. Technische Transformatoren ermöglichten später die Spannungsanpassung in Wechselstromnetzen. Historischer Hintergrund",
  "setup": "Primär- und Sekundärspule auf gemeinsamem Eisenkern, geeignete Wechselspannungsquelle, Spannungs- und Strommessgeräte sowie zuschaltbarer Verbraucher.",
  "procedure": "Zunächst unbelastet Spannungen bei verschiedenen Windungszahlen messen. Danach den Verbraucher anschließen und zusätzlich Ströme sowie Ein- und Ausgangsleistung vergleichen.",
  "explanation": "Für den idealen Transformator gilt\n\n$$\\frac{U_2}{U_1}=\\frac{N_2}{N_1},\\qquad P_1=P_2.$$\n\nUnter idealen Lastbedingungen folgt $I_2/I_1=N_1/N_2$. Wechselgrößen konsistent als Effektivwerte verwenden. Ein konstanter Gleichstrom liefert nach dem Einschaltvorgang keine dauerhafte Sekundärspannung; eine angeschlossene Gleichspannungsquelle kann die Primärspule stark belasten.",
  "observation": "Die Sekundärspannung hängt vom Windungsverhältnis ab. Unter Last fließt Sekundärstrom; reale Spannungen können absinken und der Transformator erwärmt sich.",
  "diagnose": [
    "Welche Leistung nimmt ein ohmscher Verbraucher bei $U=6\\,\\mathrm{V}$ und $I=0{,}10\\,\\mathrm{A}$ auf?",
    "Warum kann ein nach dem Einschalten zeitlich konstanter Fluss keine dauerhafte Sekundärspannung erklären?"
  ],
  "recap": "Primär- und Sekundärkreis sind leitend getrennt, aber magnetisch gekoppelt. Bei sinusförmigem Betrieb müssen zusammengehörige Effektivwerte und Leistungen verglichen werden.",
  "mini": "Ein idealer Transformator hat $N_2/N_1=2$. Bei $U_1=6\\,\\mathrm{V}$ und gleicher übertragener Leistung: Wie ändern sich $U_2$ und $I_2$ gegenüber der Primärseite?",
  "diagAnswers": [
    "$P=0{,}60\\,\\mathrm{W}$.",
    "Die zeitliche Flussänderung ist dann null."
  ],
  "miniAnswer": "$U_2=12\\,\\mathrm{V}$ und $I_2=I_1/2$.",
  "openQuestion": "Welche Wicklungs- und Lastkombination passt zu deinem gewählten Ziel? Entscheide, ob du eine höhere Spannung oder einen Vergleich bei gleicher Leistung untersuchen möchtest.",
  "experiment": "Untersuche zunächst das Windungsverhältnis. Vergleiche anschließend unterschiedliche Lasten mit dem idealisierten Leerlauf. Verwende für Leistungsrechnungen durchgehend Effektivwerte.",
  "analysis": "Eine fachlich begründete Auswahl mit Strom- und Leistungsbezug und einer benannten Grenze des Idealmodells.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine fachlich begründete Auswahl mit Strom- und Leistungsbezug und einer benannten Grenze des Idealmodells.",
  "peer": "Eine Gruppe nennt höhere Spannung einen Gewinn. Welche zusammengehörigen Messwerte würdest du als Gegenprüfung anfordern?",
  "boundary": "Gleiche Last ist nicht automatisch gleiche Leistung. Reale Magnetisierung, Verluste und Gleichstrombetrieb bleiben getrennte qualitative Fälle.",
  "hints": [
    "Vergleichbare Primärsignale verlangen dieselbe Spannung und Frequenz. Notiere beide Konstanten vor dem Windungszahlwechsel.",
    "Spannungs- und Stromverhältnis zeigen entgegengesetzte Änderungen bei gleicher Leistung. Prüfe die Produkte aus zusammengehörigen Effektivwerten."
  ],
  "limit": "Gleiche Last ist nicht gleiche Leistung beim Windungswechsel. Keine numerischen realen Kernverluste oder Gleichstromströme aus den Idealgleichungen erfinden.",
  "modelRule": "$U_2/U_1=N_2/N_1$, $I_2=U_2/R_2$, $I_1=U_2I_2/U_1$ für die ohmsche Last. Ideal-Leerlauf: $I_2=I_1=0$ bei nichtnull Sekundärspannung; reale Magnetisierung ist damit nicht abgebildet.",
  "reference": "Bei $N_2=400$ gilt $U_2=12\\,\\mathrm{V}$, $I_2=0{,}12\\,\\mathrm{A}$, $P_2=1{,}44\\,\\mathrm{W}$ und $I_1=0{,}24\\,\\mathrm{A}$. Bei anderer Wicklung und fester Last ändert sich die aufgenommene Leistung mit.",
  "exit": "Ein idealer Transformator überträgt dieselbe Leistung bei einer um den Faktor k höheren Sekundärspannung als Primärspannung. Gib das zugehörige Stromverhältnis an und begründe es.",
  "criteria": [
    "$I_2=I_1/k$ angegeben.",
    "Begründung über $U_1I_1=U_2I_2$ unter den genannten Idealbedingungen."
  ],
  "exitSolution": "Für gleiche ideal übertragene Leistung gilt $U_1I_1=U_2I_2$. Bei einer Spannungserhöhung um den Faktor $k$ sinkt der zugehörige Strom um denselben Faktor.",
  "product": [
    "Für mindestens drei Windungsverhältnisse Effektivspannungen messen; Leerlauf und Lastdaten getrennt notieren.",
    "Im idealen Lastfall Spannung, Strom und Leistung konsistent auswerten; Verluste und reale Magnetisierung als zusätzliche Modellbestandteile benennen."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne den primärseitigen Effektivstrom für die aktuelle ideale Lastsituation.",
  "analysisUnit": "A",
  "analysisHint": "$U_2=6\\,\\mathrm{V}\\cdot N_2/N_1$, $I_2=U_2/R$, $I_1=U_2I_2/U_1$. Im idealisierten Leerlauf null.",
  "calcFeedback": "Der Transformator vervielfacht keine Leistung.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "IQB-Abitur: Elektrobus",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026GNFEmg1_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Transformator an der Steckdose",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/induktion-und-transformator/aufgabe/transformator-der-steckdose",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/geschichte/faradays-versuche-zur-induktion",
      "note": ""
    }
  ],
  "exam": {
    "title": "Ein Transformator unter Last",
    "context": "Ein idealer Transformator hat $N_1=300$, $N_2=600$ und $U_{1,\\mathrm{eff}}=6{,}0\\,\\mathrm{V}$. An der Sekundärseite liegt ein ohmscher Widerstand $R=100\\,\\Omega$.",
    "parts": [
      {
        "title": "Sekundärspannung",
        "task": "Berechne $U_{2,\\mathrm{eff}}$.",
        "solution": "$U_2/U_1=N_2/N_1=2$, somit $U_2=12\\,\\mathrm{V}$."
      },
      {
        "title": "Ströme und Leistung",
        "task": "Berechne Sekundärstrom, Ausgangsleistung und Primärstrom.",
        "solution": "$I_2=U_2/R=0{,}120\\,\\mathrm{A}$; $P_2=U_2I_2=1{,}44\\,\\mathrm{W}$; ideal $I_1=P_2/U_1=0{,}240\\,\\mathrm{A}$."
      },
      {
        "title": "Leerlaufmodell",
        "task": "Vergleiche den idealisierten Leerlauf des Modells mit einem realen Transformator und erläutere die Bedeutung von Wechselspannung.",
        "solution": "Im hier idealisierten Leerlauf sind Laststrom und übertragene Wirkleistung null; Magnetisierungsstrom und Verluste sind ausgeblendet. Real bleiben Magnetisierung und Verluste. Eine dauernde induzierte Spannung erfordert veränderlichen Fluss; konstante Gleichspannung erfüllt den idealen stationären Transformatorbetrieb nicht."
      }
    ],
    "extension": "Ein realer Transformator nimmt $1{,}60\\,\\mathrm{W}$ auf und gibt $1{,}44\\,\\mathrm{W}$ ab. Bestimme den Wirkungsgrad und benenne Verluste.",
    "extensionHint": "$\\eta=0{,}90=90\\,\\%$. Beispiele: ohmsche Wicklungsverluste, Wirbelstrom- und Hystereseverluste.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
