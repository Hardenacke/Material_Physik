window.LESSON = {
  "id": 16,
  "slug": "Oszilloskop",
  "short": "Oszilloskop und digitale Messwerterfassung",
  "subtitle": "Signale mit dem Oszilloskop lesen",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Zeitbasis und Spannungsskala passend einstellen und Frequenz sowie Scheitelwert korrekt ablesen.",
  "hook": "Ein unbekanntes Signal lesbar machen",
  "impulse": "Wie stellst du das Messgerät so ein, dass du ein unbekanntes Signal überzeugend beschreiben kannst? Lege deine Ablesestrategie selbst fest.",
  "history": "Die Braun’sche Röhre aus $1897$ ist eine historische Grundlage elektronischer Signalabbildung. Moderne Digitaloszilloskope erfassen Spannungen durch elektronische Abtastung. Hier handelt es sich um ein **Messverfahren**, das zahlreiche Schlüsselexperimente verbindet. Historischer Bezug",
  "setup": "Oszilloskop oder digitales Messsystem und geeignete Signalquelle, beispielsweise Funktionsgenerator, Mikrofon, Induktionsspule oder Schwingkreis.",
  "procedure": "Zeitbasis und Spannungsskala einstellen. Ein stabiles Signal triggern. Periodendauer und Amplitude ablesen; danach Signalparameter und Messbereich getrennt verändern.",
  "explanation": "Für die Periodendauer gilt $f=1/T$. Scheitelwert und Spitze-Spitze-Wert unterscheiden. Nur für eine Sinusspannung gilt $U_\\mathrm{eff}=\\hat U/\\sqrt2$. Tastkopf-Faktor, Messbereich und Abtastrate müssen passen. Die Masseanschlüsse eines Oszilloskops dürfen nicht als beliebig voneinander isoliert angenommen werden.",
  "observation": "Der Bildschirm zeigt den zeitlichen Verlauf einer Spannung. Eine höhere Frequenz verkürzt die dargestellte Periodendauer, eine größere Amplitude vergrößert die vertikale Auslenkung.",
  "diagnose": [
    "Ein Kästchen entspricht $2\\,\\mathrm{ms}$. Welche Zeit entsprechen fünf Kästchen?",
    "Was unterscheidet Scheitelwert und Spitze-Spitze-Wert einer um null symmetrischen Sinusspannung?"
  ],
  "recap": "Zeit und Spannung entstehen aus Kästchenzahl mal Skalenfaktor. Perioden werden zwischen zwei gleichen Signalphasen gezählt; nicht jeder Nulldurchgang beendet eine volle Periode.",
  "mini": "Vier vollständige Perioden dauern $80\\,\\mathrm{ms}$. Bestimme Frequenz und Periodendauer.",
  "diagAnswers": [
    "$10\\,\\mathrm{ms}$.",
    "Der Scheitelwert ist der größte Betrag; der Spitze-Spitze-Wert ist hier doppelt so groß."
  ],
  "miniAnswer": "$T=20\\,\\mathrm{ms}$ und $f=50\\,\\mathrm{Hz}$.",
  "openQuestion": "Wie stellst du das Messgerät so ein, dass du ein unbekanntes Signal überzeugend beschreiben kannst? Lege deine Ablesestrategie selbst fest.",
  "experiment": "Lies Perioden und Spitze-Spitze-Wert ab. Verändere Zeitbasis und Abtastrate getrennt. Die blasse Kurve ist das vorgegebene wahre Signal; die türkis verbundene Punktfolge zeigt nur die Stichproben.",
  "analysis": "Ein lesbares Signalbild mit korrekt dokumentierten Skalen, Frequenz und Scheitelwert sowie eine begründete Abtastungsgrenze.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Ein lesbares Signalbild mit korrekt dokumentierten Skalen, Frequenz und Scheitelwert sowie eine begründete Abtastungsgrenze.",
  "peer": "Kann dein Partner aus deinem Bildschirmfoto allein die Frequenz bestimmen? Welche fehlende Beschriftung wäre entscheidend?",
  "boundary": "Die Verbindungslinie erzeugt keine zusätzliche Messinformation; Triggerparameter außerhalb des festgelegten Kernmodells werden nicht als freie Simulation versprochen.",
  "hints": [
    "Das Bild wandert oder ist abgeschnitten. Wähle zuerst einen stabilen Trigger, danach eine Zeitbasis und Spannungsskala mit mehreren sichtbaren Perioden.",
    "Die glatte Verbindungslinie ergänzt keine gemessenen Punkte. Vergleiche das Eingangssignal mit den tatsächlich abgetasteten Werten."
  ],
  "limit": "Eine ungeeignete Abtastrate kann einen anderen scheinbaren Verlauf erzeugen. Zeitbasisänderung und Änderung des tatsächlich zugrunde liegenden Signals sind getrennte Bedienhandlungen.",
  "modelRule": "$U(t)=\\hat U\\sin(2\\pi ft)$; Abtastpunkte $U_j=U(j/f_s)$. Trigger im Kern auf ansteigenden Nulldurchgang festgelegt; interpolierte Linie ist sichtbar als Verbindungshilfe gekennzeichnet.",
  "reference": "Das Standardsignal hat $T=20\\,\\mathrm{ms}$, also vier Kästchen bei $5\\,\\mathrm{ms}$ je Kästchen, Scheitelwert $2\\,\\mathrm{V}$ und Spitze-Spitze-Wert $4\\,\\mathrm{V}$.",
  "exit": "Zwei benachbarte Maxima liegen drei Kästchen auseinander. Nenne die zusätzliche Geräteangabe, die du für die Frequenz brauchst. Berechne anschließend für die Zeitbasis $4\\,\\mathrm{ms}$ je Kästchen die Periodendauer und Frequenz.",
  "criteria": [
    "Zeit pro Kästchen als benötigte Zusatzangabe genannt.",
    "$T=3\\cdot4\\,\\mathrm{ms}=12\\,\\mathrm{ms}$ berechnet.",
    "$f\\approx83{,}3\\,\\mathrm{Hz}$ mit korrekter Einheit; benachbarte Maxima als eine Periode verwendet."
  ],
  "exitSolution": "Benötigt wird die Zeitbasis b. Für benachbarte Maxima ist $T=3b=12\\,\\mathrm{ms}$ und $f=1/T\\approx83{,}3\\,\\mathrm{Hz}$.",
  "product": [
    "Ein gegebenes Sinussignal sinnvoll einstellen und Periodendauer sowie Scheitelwert mit Skala und Einheit dokumentieren.",
    "Messung über mehrere Perioden mit Einzelperiodenablesung vergleichen; den Informationsverlust bei zu grober Abtastung erklären."
  ],
  "timeNote": "Die Regler berechnen den gewählten Modellfall unmittelbar. Eine Messkarte speichert berechnete Modellwerte; eigene Ablesungen hältst du im Journal fest.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Bestimme die Periodendauer des eingestellten wahren Signals. Nutze bei Bedarf eine ausreichend hohe Abtastrate.",
  "analysisUnit": "ms",
  "analysisHint": "$T=1/f$. Alternativ: Kästchenzahl mal Zeit je Kästchen.",
  "calcFeedback": "Eine Änderung der Zeitbasis verändert das Signal selbst nicht.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Mikrofon am Oszilloskop",
      "url": "https://www.leifiphysik.de/akustik/akustische-phaenomene/aufgabe/mikrofon-am-oszilloskop",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "IQB-Abitur: Blitzdetektor",
      "url": "https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_PHYSIK/2026ENSWmg3_Aufgabe.pdf",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Bezug",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/gluehelektrischer-effekt/aufgabe/umpolungen-bei-einer-braunschen-roehre",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine Schwingung auf dem Bildschirm",
    "context": "Ein Oszilloskop zeigt ein sinusförmiges Signal. Eine vollständige Periode umfasst vier Kästchen bei $5{,}0\\,\\mathrm{ms}$ je Kästchen. Der Spitze-Spitze-Wert beträgt $4{,}0\\,\\mathrm{V}$.",
    "parts": [
      {
        "title": "Periodendauer und Frequenz",
        "task": "Bestimme $T$ und $f$.",
        "solution": "$T=4\\cdot5{,}0\\,\\mathrm{ms}=20\\,\\mathrm{ms}$; $f=1/T=50\\,\\mathrm{Hz}$."
      },
      {
        "title": "Spannungsangaben",
        "task": "Bestimme Scheitel- und Effektivwert des Sinussignals.",
        "solution": "$\\hat U=U_{ss}/2=2{,}0\\,\\mathrm{V}$ und $U_\\mathrm{eff}=\\hat U/\\sqrt2\\approx1{,}41\\,\\mathrm{V}$."
      },
      {
        "title": "Abtastung beurteilen",
        "task": "Eine digitale Messung verwendet $f_s=50\\,\\mathrm{s^{-1}}$ und startet im Nulldurchgang. Erkläre das Ergebnis und schlage eine Verbesserung vor.",
        "solution": "Die Messzeitpunkte liegen immer in derselben Phase und liefern ideal nur null. Mehr Signalperioden auf dem Bildschirm lösen das nicht. Eine deutlich größere Abtastrate erlaubt mehrere Punkte pro Periode; $f_s>2f_\\mathrm{max}$ ist die notwendige Nyquist-Bedingung für ein geeignet bandbegrenztes Signal."
      }
    ],
    "extension": "Bestimme die Aliasfrequenz eines $50\\,\\mathrm{Hz}$-Signals bei $f_s=60\\,\\mathrm{s^{-1}}$.",
    "extensionHint": "$f_\\mathrm{alias}=|50-60|\\,\\mathrm{Hz}=10\\,\\mathrm{Hz}$. Eine geeignete Phasenlage ergibt die entsprechende niederfrequente Stichprobenfolge.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
