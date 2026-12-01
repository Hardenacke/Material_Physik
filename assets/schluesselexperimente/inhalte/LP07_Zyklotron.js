window.LESSON = {
  "id": 7,
  "slug": "Zyklotron",
  "short": "Zyklotron – Modell und Simulation",
  "subtitle": "Immer wieder beschleunigen",
  "course": "GK · mit LK-Vertiefung",
  "category": "Ladungen und Quantenobjekte",
  "goal": "Das Zusammenspiel von Halbkreisbewegung und Spannungspolung erklären sowie Energie und Abmessungen abschätzen.",
  "hook": "Den Takt des Beschleunigers finden",
  "impulse": "Woran würdest du erkennen, dass die Anregung zu den Spaltdurchgängen passt? Wähle selbst eine überprüfbare Messidee.",
  "history": "Lawrence und Livingston entwickelten um $1930$ das Zyklotron zur wiederholten Beschleunigung geladener Teilchen. Ein echtes Zyklotron ist kein gewöhnlicher Schulversuch. Aufgabe mit historischem Einstieg",
  "setup": "Im Modell zwei D-förmige Elektroden im Vakuum, senkrechtes homogenes Magnetfeld und hochfrequente Wechselspannung zwischen den Elektroden.",
  "procedure": "In einer Simulation Teilchen starten; Magnetfeld, Spannung und Anregungsfrequenz getrennt verändern. Bahn und Energiezuwachs verfolgen.",
  "explanation": "Das elektrische Feld beschleunigt im Spalt; das Magnetfeld lenkt innerhalb der Elektroden ab. Nichtrelativistisch gilt\n\n$$r=\\frac{mv}{|q|B},\\qquad f_\\mathrm{Z} =\\frac{|q|B}{2\\pi m},\\qquad E_\\mathrm{kin}=\\frac{q^2B^2r^2}{2m}.$$\n\nDie Umlauffrequenz ist in diesem Modell unabhängig vom Radius. Bei relativistischen Geschwindigkeiten ist diese einfache Synchronisation nicht mehr erfüllt. Der KLP nennt die Erarbeitung auch mithilfe von Simulationen.",
  "observation": "Bei passender Abstimmung wachsen die Bahnradien nach den Spaltdurchgängen. Bei ungeeigneter Frequenz gelingt die fortgesetzte Beschleunigung nicht zuverlässig.",
  "diagnose": [
    "Warum erhöht ein homogenes Magnetfeld allein die Energie eines geladenen Teilchens nicht?",
    "Wie viele Spaltüberquerungen gibt es im idealen Zyklotron pro vollständig gezähltem Umlauf?"
  ],
  "recap": "Im Inneren der Duanten lenkt das Magnetfeld ab; im Spalt kann die elektrische Spannung Energie übertragen. Eine volle Umlaufdauer umfasst zwei Halbkreise.",
  "mini": "Bei einem Proton beträgt die wirksame Spaltspannung pro beschleunigender Überquerung $1\\,\\mathrm{kV}$. Bestimme den Energiegewinn pro vollständigem Umlauf.",
  "diagAnswers": [
    "Die magnetische Kraft ist senkrecht zur Geschwindigkeit; sie verrichtet keine Arbeit.",
    "Zwei, sofern die Umlaufzählung entsprechend an einer festen Phase beginnt."
  ],
  "miniAnswer": "$2\\,\\mathrm{keV}$ bei zwei passend gepolten Durchgängen.",
  "openQuestion": "Woran würdest du erkennen, dass die Anregung zu den Spaltdurchgängen passt? Wähle selbst eine überprüfbare Messidee.",
  "experiment": "Wähle die Zahl der Spaltdurchgänge und vergleiche den synchronen Fall mit einem leicht veränderten Frequenzverhältnis. Die Energiekurve zeigt diskrete Spaltpassagen, keine kontinuierliche Beschleunigung im Duanten.",
  "analysis": "Eine begründete Resonanzaussage und ein korrekt gezählter Energiegewinn mit zwei Spaltpassagen pro Umlauf.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine begründete Resonanzaussage und ein korrekt gezählter Energiegewinn mit zwei Spaltpassagen pro Umlauf.",
  "peer": "Zeige deinem Partner nur das Durchgangsprotokoll. Kann er begründen, weshalb die Energie zunimmt oder zeitweise nicht weiter wächst?",
  "boundary": "Es bleibt das ebene klassische Modell mit den festgelegten Stopps; keine frei gewählte Helix oder behauptete relativistische Synchronisation.",
  "hints": [
    "Geht deine gewählte Polung gegen die Bewegungsrichtung eines positiven Teilchens? Zeichne zuerst die elektrische Kraft im Spalt.",
    "In der Umlaufdauer stehen Radius und Geschwindigkeit. Ersetze den Radius durch den Kraftzusammenhang, bevor du über eine Energieabhängigkeit entscheidest."
  ],
  "limit": "Impulsartige Beschleunigung im Spalt, feste Protonenruhemasse, Anfangsenergie 2 keV und Abbruch außerhalb des Modellbereichs. Die Zeichnung ist keine maßstäbliche Spiralbahn.",
  "modelRule": "$T=2\\pi m_p/(eB)$, $r=\\sqrt{2m_pE}/(eB)$. Für Passage $j$ bei $t_j=jT/2$: $\\Delta E_j=e\\hat U(-1)^j\\cos(2\\pi f_{RF}t_j)$; Startphase null. Endenergie aus der Summe; ideale Spaltdurchgangsdauer null.",
  "reference": "Zehn vollständige resonante Umläufe ergeben $20\\,\\mathrm{keV}$ Energiegewinn und bei $E_0=2\\,\\mathrm{keV}$ insgesamt $22\\,\\mathrm{keV}$.",
  "exit": "Warum kann im klassischen, ebenen Zyklotron bei gleicher Teilchenart und gleichem Magnetfeld dieselbe Wechselspannungsfrequenz trotz wachsendem Bahnradius geeignet bleiben?",
  "criteria": [
    "$T=2\\pi m/(|q|B)$ oder entsprechende Frequenz korrekt verwendet.",
    "Geschwindigkeit und Radius wachsen proportional; gleiche Teilchenart, gleiches Feld und klassisches Modell als Bedingungen genannt."
  ],
  "exitSolution": "Aus $r=mv/(|q|B)$ folgt $T=2\\pi m/(|q|B)$. Geschwindigkeit und Radius wachsen proportional; das gilt im klassischen Modell.",
  "product": [
    "Für mindestens sechs Spaltdurchgänge Polung, Energie und Radius protokollieren; passende und unpassende Anregung vergleichen.",
    "Radiusunabhängige Umlaufdauer herleiten und Energiegewinn pro Umlauf mit zwei Spaltpassagen begründen."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne bei synchroner Spaltphase den Energiegewinn pro vollständigem Umlauf für die aktuell gewählte Spaltspannung.",
  "analysisUnit": "keV",
  "analysisHint": "$\\Delta E=2eU$; ein Umlauf enthält zwei Spaltpassagen.",
  "calcFeedback": "Ein Spaltdurchgang ist nur ein halber Umlauf.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 2023: Zyklotron",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/bewegte-ladungen-feldern/aufgabe/zyklotron-abitur-2023-ph11-1-a1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Aufgabe mit historischem Einstieg",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/bewegte-ladungen-feldern/aufgabe/normal-zyklotron",
      "note": ""
    }
  ],
  "exam": {
    "title": "Ein Protonenzyklotron",
    "context": "Ein ideales Zyklotron beschleunigt Protonen in $B=1{,}00\\,\\mathrm{T}$. Die Spaltspannungsamplitude beträgt $U=1{,}00\\,\\mathrm{kV}$. Die Anfangsenergie beträgt $2{,}00\\,\\mathrm{keV}$. Bei passender Phase gewinnt ein Proton pro Spaltdurchgang die Energie $eU$.",
    "parts": [
      {
        "title": "Synchronisation",
        "task": "Berechne die erforderliche Hochfrequenz $f=eB/(2\\pi m_p)$ und erkläre den Spannungswechsel nach jeder halben Umlaufzeit.",
        "solution": "$f\\approx15{,}25\\,\\mathrm{MHz}$. Nach einer halben Umlaufzeit wird der Spalt in Gegenrichtung passiert; die Feldrichtung muss deshalb wechseln, damit erneut beschleunigt wird."
      },
      {
        "title": "Energie und Radius",
        "task": "Berechne Energie und Radius nach $20$ beschleunigenden Spaltdurchgängen.",
        "solution": "$E=2{,}00+20\\cdot1{,}00=22{,}0\\,\\mathrm{keV}$. Mit $r=\\sqrt{2m_pE}/(eB)$ folgt $r\\approx2{,}14\\,\\mathrm{cm}$."
      },
      {
        "title": "Modellgrenze",
        "task": "Erläutere, weshalb die konstante Umlauffrequenz bei sehr hohen Energien nicht mehr gilt.",
        "solution": "Die verwendete Kreisfrequenz setzt nichtrelativistische Mechanik voraus. Relativistisch gilt näherungsweise $f=eB/(2\\pi\\gamma m_p)$; mit wachsendem Impuls verändert sich die Umlaufzeit und die feste Beschleunigungsfrequenz verliert die Synchronität."
      }
    ],
    "extension": "Untersuche im Modell $\\Delta E_j=eU(-1)^j\\cos(\\pi\\rho j)$ die Wirkung von $\\rho=1{,}05$.",
    "extensionHint": "Für $\\rho=1$ sind alle Beiträge positiv. Bei einer Frequenzabweichung wächst der Phasenfehler mit der Passagezahl; Beiträge werden kleiner und können negativ werden. Die Formel beschreibt idealisierte impulsartige Spaltpassagen.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
