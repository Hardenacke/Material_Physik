window.LESSON = {
  "id": 24,
  "slug": "Geiger_Mueller",
  "short": "Geiger-Müller-Zählrohr",
  "subtitle": "Wie wird Strahlung zählbar?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Atome, Strahlung und Materie",
  "goal": "Die Entstehung eines Zählimpulses erklären und Zählrate, Hintergrund und Aktivität unterscheiden.",
  "hook": "Wie verlässlich ist deine Zählung?",
  "impulse": "Worauf würdest du eine belastbare Aussage zur Rate stützen? Entscheide, wie viele gleich lange Wiederholungen du vergleichen möchtest.",
  "history": "Das Zählrohr steht in der Entwicklung elektrischer Nachweisverfahren für ionisierende Strahlung. Geiger und Müller entwickelten die bekannte Zählrohrform $1928$. Wissenschaftshistorische Untersuchung",
  "setup": "Gasgefülltes Rohr mit dünnem Eintrittsfenster, zentralem positivem Draht, äußerer Elektrode, geeigneter Betriebsspannung und Zählelektronik.",
  "procedure": "Zunächst die Hintergrundzählung ohne zusätzliche Quelle bestimmen. Danach unter unveränderter Geometrie eine geeignete Quelle messen. Messungen gleicher Dauer wiederholen.",
  "explanation": "Ionisation und anschließende Ladungslawinen lösen elektrische Impulse aus. Mit Impulszahl $N$ und Messdauer $\\Delta t$ ist die Zählrate $z=N/\\Delta t$. Für den Signalanteil gilt $z_\\mathrm{netto}=z_\\mathrm{mess}-z_\\mathrm{Hintergrund}$. Die Zählrate ist ohne Geometrie- und Effizienzkorrektur nicht die Aktivität der Quelle. Totzeit begrenzt die nutzbare Rate; im Geiger-Müller-Betrieb lässt die Impulshöhe keine direkte Energiespektroskopie zu.",
  "observation": "Diskrete Impulse werden registriert. Die Impulszahl schwankt zwischen Wiederholungen. Auch ohne zusätzliche Quelle treten Ereignisse auf.",
  "diagnose": [
    "Bei $40$ gezählten Impulsen in $20\\,\\mathrm{s}$: Bestimme die Zählrate.",
    "Was geschieht bei einer Ionisation mit einem zuvor neutralen Atom oder Molekül?"
  ],
  "recap": "Zählung ist eine Ereigniszahl, Zählrate die Zahl pro Zeit. Aktivität zählt Zerfälle der Quelle; der Detektor registriert wegen Geometrie und Effizienz nur einen Teil.",
  "mini": "Eine Quelle hat $20\\,\\mathrm{Bq}$; die gesamte Nachweiswahrscheinlichkeit sei $0{,}10$, der Hintergrund werde zunächst vernachlässigt. Welche Rate erwartest du bei kleiner Totzeitwirkung?",
  "diagAnswers": [
    "$2\\,\\mathrm{s^{-1}}$.",
    "Es entsteht ein geladenes Teilchen, beispielsweise durch das Entfernen eines Elektrons; die Ladungsträger können im Feld getrennt werden."
  ],
  "miniAnswer": "Etwa $2\\,\\mathrm{s^{-1}}$.",
  "openQuestion": "Worauf würdest du eine belastbare Aussage zur Rate stützen? Entscheide, wie viele gleich lange Wiederholungen du vergleichen möchtest.",
  "experiment": "Vergleiche mehrere zufällige Zählungen im Kleinratenfall. Untersuche danach den getrennten Hochratenfall. Messdauer und Totzeitmodell sind angegeben; die Kurve zeigt Erwartungswerte, die Zählung einen zufälligen Lauf.",
  "analysis": "Eine Hintergrundkorrektur mit erhaltenen Zeiten und eine Erklärung mindestens einer tatsächlich untersuchten Nachweisgrenze.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Eine Hintergrundkorrektur mit erhaltenen Zeiten und eine Erklärung mindestens einer tatsächlich untersuchten Nachweisgrenze.",
  "peer": "Zwei Gruppen zählen unterschiedlich viel. Welche Angaben braucht ihr, bevor ihr eine unterschiedliche Aktivität behaupten könnt?",
  "boundary": "Im Grundvergleich kleine Totzeitwirkung; die hohe Rate wird nur im ausgewiesenen nichtparalysierbaren Modell untersucht. Impulshöhe ist keine Energieskala.",
  "hints": [
    "Der erste Ladungsträger allein erklärt noch keinen großen Impuls. Füge die Verstärkung in der Gasentladung und die elektrische Signalregistrierung zusammen.",
    "Gleiche Aktivität und registrierte Rate setzen vollständigen Nachweis voraus. Prüfe zunächst die Effizienz und bei großen Raten zusätzlich die Totzeit."
  ],
  "limit": "Nichtverlängerbare Totzeit $200\\,\\mathrm{\\mu s}$. Im Kleinratenfall: Eingangsrate $2{,}3\\,\\mathrm{s^{-1}}$, Messzeit 60 s; im Hochratenfall 1 s. Hintergrund: 600 s. Die Zählung ist stochastisch, die Kurve ein Erwartungswert.",
  "modelRule": "Für Poisson-Eingangsereignisse mit Rate $n=\\varepsilon A+b$ gilt im langfristigen Mittel $r=n/(1+n\\tau_d)$ beim nichtparalysierbaren Modell. Ereignisse innerhalb der Totzeit werden verworfen und verlängern sie nicht.",
  "reference": "Der Zufallsstartwert reproduziert denselben Browserlauf. Die browserseitige Mulberry32-Folge unterscheidet sich von früheren Python-Referenzfolgen; verglichen werden physikalische Modelle und statistische Größen.",
  "exit": "Zwei registrierte Impulse sind gleich hoch. Darfst du daraus auf gleiche Energie der ursprünglichen Strahlung schließen? Begründe.",
  "criteria": [
    "Den Schluss gleicher Strahlungsenergie verneint.",
    "Die nicht energieproportionale Geiger-Müller-Entladung als Grund genannt, statt nur Totzeit oder Effizienz anzuführen."
  ],
  "exitSolution": "Im Geiger-Müller-Betrieb verhindert die nicht energieproportionale Entladung, aus gleicher Impulshöhe auf gleiche Strahlungsenergie zu schließen.",
  "product": [
    "Zählung, Messzeit und Hintergrund getrennt dokumentieren und zu Raten umrechnen.",
    "Impulsentstehung schrittweise erklären; fehlende Energieproportionalität, Nachweiswahrscheinlichkeit und Totzeit als verschiedene Grenzen auseinanderhalten."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Die angezeigte Kurve ist ein Modell-Erwartungswert, keine gemessene Datenreihe.",
  "analysisQuestion": "Berechne die mittlere registrierte Rate im aktuellen Totzeitfall. Für den Kleinratenfall gilt $n=2{,}3\\,\\mathrm{s^{-1}}$, im anderen Fall der Reglerwert.",
  "analysisUnit": "s^{-1}",
  "analysisHint": "$r=n/(1+n\\tau)$ mit $\\tau=200\\,\\mathrm{\\mu s}$.",
  "calcFeedback": "Eine einzelne zufällige Zählrate muss nicht genau dem Erwartungswert entsprechen.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Abitur BY 1995: Gammaabsorption",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-fortfuehrung/aufgabe/absorption-von-gammastrahlung-abitur-1995-lk-a5-1",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Zählrohraufgabe",
      "url": "https://www.leifiphysik.de/kern-teilchenphysik/radioaktivitaet-einfuehrung/aufgabe/nachweis-von-ionisierender-strahlung-mit-dem-zaehlrohr",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Wissenschaftshistorische Untersuchung",
      "url": "https://onlinelibrary.wiley.com/doi/10.1002/andp.201300726",
      "note": ""
    }
  ],
  "exam": {
    "title": "Zählrate ist nicht Aktivität",
    "context": "Bei kleiner Rate werden in $60\\,\\mathrm{s}$ insgesamt $138$ Impulse gezählt. Eine Hintergrundmessung liefert $180$ Impulse in $600\\,\\mathrm{s}$. Die Nachweiswahrscheinlichkeit beträgt hier $\\varepsilon=0{,}10$. Für einen getrennten Hochratenfall gilt eine nichtverlängerbare Totzeit $\\tau=200\\,\\mathrm{\\mu s}$.",
    "parts": [
      {
        "title": "Untergrund abziehen",
        "task": "Berechne die Nettozählrate und eine Poisson-Näherung ihrer Standardunsicherheit.",
        "solution": "$R_\\mathrm{net}=138/60-180/600=2{,}00\\,\\mathrm{s^{-1}}$. $\\sigma=\\sqrt{138/60^2+180/600^2}\\approx0{,}197\\,\\mathrm{s^{-1}}$."
      },
      {
        "title": "Aktivität",
        "task": "Bestimme unter den genannten Voraussetzungen eine Aktivität und benenne eine zusätzliche Annahme.",
        "solution": "$A=R_\\mathrm{net}/\\varepsilon=20\\,\\mathrm{Bq}$. Die Nachweiswahrscheinlichkeit muss zur Geometrie und Strahlung passen; weitere Verluste einschließlich Totzeit sind hier bei kleiner Rate vernachlässigt."
      },
      {
        "title": "Totzeit",
        "task": "Berechne für eine wahre Eingangsrate $n=5000\\,\\mathrm{s^{-1}}$ die mittlere registrierte Rate mit $r=n/(1+n\\tau)$.",
        "solution": "$n\\tau=1$, also $r=2500\\,\\mathrm{s^{-1}}$. Die registrierte Rate unterschätzt die Eingangsrate deutlich; dies ist ein anderes Modellregime als die obige Kleinraten-Aktivitätsrechnung."
      }
    ],
    "extension": "Löse die Totzeitgleichung nach $n$ auf und benenne die Bedingung.",
    "extensionHint": "$n=r/(1-r\\tau)$ für $r\\tau<1$. Nahe der Sättigung vergrößert die Korrektur Unsicherheiten stark.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
