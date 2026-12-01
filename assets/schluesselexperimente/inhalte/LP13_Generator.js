window.LESSON = {
  "id": 13,
  "slug": "Generator",
  "short": "Generator",
  "subtitle": "Warum entsteht eine Wechselspannung?",
  "course": "GK · mit LK-Vertiefung",
  "category": "Induktion und elektrische Systeme",
  "goal": "Spulenstellung, Fluss und Spannung synchron zuordnen und den Einfluss der Drehzahl erklären.",
  "hook": "Zwei Generatoren, ähnliche Spannung",
  "impulse": "Erzeuge zwei erlaubte Einstellungen mit ähnlicher Spannungsamplitude, aber unterschiedlicher Frequenz. Welche Größen möchtest du dafür verändern?",
  "history": "Die technische Erzeugung elektrischer Energie durch Bewegung beruht auf Faradays Induktionsentdeckung von $1831$. Generatoren wurden zu einer Grundlage der Elektrifizierung. Historischer Hintergrund",
  "setup": "Drehbare Spule im Magnetfeld, Schleifringe beziehungsweise geeignete Anschlüsse und Oszilloskop oder Messwerterfassung; alternativ ein Schul-Generatormodell.",
  "procedure": "Die Spule möglichst gleichmäßig drehen und den Spannungsverlauf aufnehmen. Drehzahl und Drehrichtung verändern; weitere Parameter nur getrennt variieren.",
  "explanation": "Für eine gleichförmig rotierende Spule im homogenen Feld, mit geeignet gewähltem Zeitnullpunkt, gilt\n\n$$\\Phi(t)=BA\\cos(\\omega t),\\qquad U(t)=NBA\\omega\\sin(\\omega t).$$\n\nDie Spannung ist dort maximal, wo der Fluss sich am schnellsten ändert. Das Flussmaximum ist kein Spannungsmaximum. Bei angeschlossenem Verbraucher muss gegen die elektromagnetische Rückwirkung mechanische Arbeit verrichtet werden.",
  "observation": "Die Spannung wechselt periodisch ihr Vorzeichen. Bei höherer Drehzahl steigt ihre Frequenz; bei sonst gleichem Aufbau nimmt auch der Scheitelwert zu.",
  "diagnose": [
    "Bei welcher zeitlichen Eigenschaft des magnetischen Flusses entsteht Induktionsspannung?",
    "Welche Frequenz hat eine Spule bei zwei vollständigen Umdrehungen pro Sekunde?"
  ],
  "recap": "Für eine gleichförmig gedrehte Spule wird die Flächenorientierung periodisch verändert. Ein Flussmaximum hat in diesem Moment die Steigung null.",
  "mini": "Markiere in einer Kosinuskurve ein Maximum und die Stelle größter negativer Steigung. Müssen die beiden Zeitpunkte zusammenfallen?",
  "diagAnswers": [
    "Bei seiner zeitlichen Änderung, nicht schon wegen eines großen Flussbetrags.",
    "Die Rotationsfrequenz ist $2\\,\\mathrm{Hz}$."
  ],
  "miniAnswer": "Nein; zwischen ihnen liegt bei der harmonischen Kurve eine Viertelperiode.",
  "openQuestion": "Erzeuge zwei erlaubte Einstellungen mit ähnlicher Spannungsamplitude, aber unterschiedlicher Frequenz. Welche Größen möchtest du dafür verändern?",
  "experiment": "Starte die Rotation und vergleiche Fluss und Spannung zur selben Modellzeit. Variiere Frequenz und Windungszahl getrennt. Beobachte, wann Fluss und Spannung ihre Extremwerte erreichen.",
  "analysis": "Zwei gespeicherte Fälle mit nachvollziehbarer Aussage zu Frequenz, Amplitude und Flussänderung.",
  "agency": "Wähle die Reihenfolge deiner Vergleiche und eine prüfbare eigene Frage. Sichere Einstellungen und Belege, bevor du weitergehst.",
  "evidence": "Zwei gespeicherte Fälle mit nachvollziehbarer Aussage zu Frequenz, Amplitude und Flussänderung.",
  "peer": "Kann dein Partner aus zwei ähnlich hohen Kurven erkennen, wodurch sie sich physikalisch unterscheiden? Welche weiteren Angaben braucht er?",
  "boundary": "Keine berechnete mechanische Antriebsleistung ohne Lastmodell. Kamera und Spulenwinkel sind getrennte Zustände.",
  "hints": [
    "Großer Fluss ist nicht große Änderungsrate. Vergleiche die Flusswerte unmittelbar vor und nach jeder festgehaltenen Viertelstellung.",
    "Die höhere Drehzahl verändert mehr als die Wiederholungszahl. Vergleiche auch, wie viel Flussänderung pro Zeit stattfindet."
  ],
  "limit": "Keine numerische Antriebsleistung oder Drehzahlrückwirkung ohne zusätzliches Lastmodell anzeigen. Im idealen Leerlauf ist eine Spannung kein Nachweis abgegebener elektrischer Leistung.",
  "modelRule": "$\\Phi=BA\\cos(2\\pi ft)$ pro Windung; $U=2\\pi fNBA\\sin(2\\pi ft)$ bei festgelegtem Umlaufsinn. Freie Kamerabewegung verändert den Spulenwinkel nicht.",
  "reference": "Die Standardamplitude beträgt etwa $0{,}6283\\,\\mathrm{V}$; bei $4\\,\\mathrm{Hz}$ etwa $1{,}2566\\,\\mathrm{V}$.",
  "exit": "Die gleichförmige Rotationsfrequenz eines idealen Generators wird verdoppelt; Feld, Fläche und Windungszahl bleiben gleich. Sage die Änderung von Spannungsfrequenz und Spannungsamplitude voraus und begründe.",
  "criteria": [
    "Spannungsfrequenz verdoppelt.",
    "Spannungsamplitude verdoppelt.",
    "Beide Aussagen mit gleicher Spule, gleichem Feld und größerer Änderungsrate begründet."
  ],
  "exitSolution": "Bei konstantem Feld, konstanter Spulenfläche und Windungszahl verdoppeln sich mit der Drehzahl sowohl Spannungsfrequenz als auch Spannungsamplitude.",
  "product": [
    "Vier charakteristische Spulenstellungen mit Fluss und Spannung zuordnen; die Phasenlage in einer synchronen Darstellung zeigen.",
    "Bei verdoppelter Drehzahl Frequenz und Scheitelwert vergleichen; mechanische Antriebsarbeit für einen Lastfall qualitativ erklären."
  ],
  "timeNote": "Die Animation ist verlangsamt. Die angezeigte Modellzeit und die Diagrammachse geben physikalische Zeiten an; nutze keine externe Echtzeit-Stoppuhr.",
  "plotNote": "Diagramme verwenden die an den Achsen angegebenen Einheiten. Gespeicherte Zustände lassen sich unter Auswerten vergleichen.",
  "analysisQuestion": "Berechne den Scheitelwert der Generatorspannung für die aktuelle Einstellung.",
  "analysisUnit": "V",
  "analysisHint": "$\\hat U=NBA\\,2\\pi f$.",
  "calcFeedback": "Verwechsle Scheitelwert und Momentanwert nicht.",
  "tolerance": 0.001,
  "sources": [
    {
      "label": "Generator-Grundlagen",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/induktion-generator-und-transformator/aufgabe/generator-grundlagen",
      "note": "Einordnung und gewählte Teilaufgaben aus der vorangegangenen Recherche. Originalbedingungen und Kursniveau beim Anbieter beachten."
    },
    {
      "label": "Historischer Hintergrund",
      "url": "https://www.leifiphysik.de/elektrizitaetslehre/elektromagnetische-induktion/geschichte/faradays-versuche-zur-induktion",
      "note": ""
    }
  ],
  "exam": {
    "title": "Eine Spule als Generator",
    "context": "Eine Spule mit $N=50$, $A=0{,}010\\,\\mathrm{m^2}$ rotiert mit $f=2{,}0\\,\\mathrm{Hz}$ im homogenen Feld $B=0{,}10\\,\\mathrm{T}$. Bei $t=0$ zeigt ihre Flächennormale in Feldrichtung.",
    "parts": [
      {
        "title": "Flussfunktion",
        "task": "Gib $\\Phi(t)$ je Windung an und begründe den Anfangswert.",
        "solution": "$\\Phi(t)=1{,}0\\cdot10^{-3}\\cos(4\\pi t)\\,\\mathrm{Wb}$ bei Zeit in Sekunden; anfangs ist die projizierte Fläche maximal."
      },
      {
        "title": "Spannungsfunktion",
        "task": "Leite $U(t)$ ab und bestimme Scheitel- und Effektivwert.",
        "solution": "$U(t)=NBA\\,2\\pi f\\sin(2\\pi ft)$. $\\hat U\\approx0{,}628\\,\\mathrm{V}$, $U_\\mathrm{eff}=\\hat U/\\sqrt2\\approx0{,}444\\,\\mathrm{V}$."
      },
      {
        "title": "Zusammenhang erklären",
        "task": "Begründe, warum der Spannungsbetrag bei verschwindendem Fluss maximal ist.",
        "solution": "Die Spannung hängt von der Änderungsrate ab. Beim Nulldurchgang der Kosinus-Flussfunktion ist deren Steigungsbetrag maximal; bei maximalem Fluss ist die Steigung null. Mechanische Arbeit liefert bei Belastung die elektrische Energie."
      }
    ],
    "extension": "Untersuche die Wirkung einer Verdopplung der Drehfrequenz auf $U_\\mathrm{eff}$ und die Leistung an einer konstanten ohmschen Last.",
    "extensionHint": "Die Spannung verdoppelt sich; im idealen Modell folgt $P=U_\\mathrm{eff}^2/R$, also vierfache Leistung. Der Antrieb muss diese größere Leistung bereitstellen.",
    "level": "GK"
  },
  "constants": "$g=9{,}81\\,\\mathrm{m/s^2}$; $e=1{,}602176634\\cdot10^{-19}\\,\\mathrm C$; $h=6{,}62607015\\cdot10^{-34}\\,\\mathrm{J\\,s}$; $c=299792458\\,\\mathrm{m/s}$; $m_e=9{,}1093837\\cdot10^{-31}\\,\\mathrm{kg}$; $m_p=1{,}6726219\\cdot10^{-27}\\,\\mathrm{kg}$; $k=8{,}98755179\\cdot10^9\\,\\mathrm{N\\,m^2/C^2}$. Runde Übungsergebnisse passend zu den gegebenen Daten."
};
