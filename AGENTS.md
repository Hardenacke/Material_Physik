# AGENTS.md – Regeln für Codex

- PowerPoint-Dateien unter `**/praesentation/*.pptx` **nicht direkt binär bearbeiten**.
- Inhaltliche Änderungen immer in der zugehörigen `praesentation.json` vornehmen.
- Neue Unterrichtsstunden ausschließlich als neues Objekt im Array `lessons` ergänzen; bestehende Stunden nicht ohne Auftrag überschreiben.
- Nach Änderungen `npm run build:pptx` ausführen.
- Dateinamen, Ordnernamen und relative Pfade beibehalten, damit Links auf GitHub Pages stabil bleiben.
- Schülerrelevante Materialien in die Themenordner `lernmaterial`, `lernpfade`, `arbeitsblaetter`, `simulationen`, `bilder` einsortieren.
- Präsentationsfolien knapp halten: pro Stundenrückblick maximal 3 Punkte unter `learned`, ein Experiment/Beispiel, ein zentraler Merksatz bzw. eine Formel und 2–3 kurze Checkfragen.
- Formeln als Unicode/Plaintext erfassen (z. B. `v = Δs/Δt`), damit der Generator sie zuverlässig in PowerPoint schreibt.
- Läuft `npm run watch:pptx`, genügt das Speichern der JSON-Datei; andernfalls nach jeder inhaltlichen Änderung den Build manuell starten.


# Physiksammlung

## Grundregel

Arbeite ausschließlich innerhalb dieses Repositorys.

Erzeugte Unterrichtsmaterialien sollen direkt als Dateien im passenden
lokalen Ordner gespeichert werden. Inhalte sollen nicht nur im Chat
ausgegeben werden.

## Ordner

- Arbeitsblätter → arbeitsblaetter/
- Lernpfade → lernpfade/
- Simulationen → simulationen/
- Bilder → bilder/
- Präsentationen → praesentation/
- Lösungen → loesungen/

## Neue Materialien

Neue Materialien immer in das fachlich passende Themenfeld einordnen.

Bestehende Ordnerstrukturen nicht ohne ausdrückliche Anweisung verändern.

## Lokale Browsertests unter Windows

- Edge-Tests mit Playwright direkt im Hintergrund starten (`headless: true`, `chromiumSandbox: true`). Für den Start außerhalb der Codex-Dateisystem-Sandbox `require_escalated` verwenden. Direkte Edge-Starts aus dieser Dateisystem-Sandbox haben wiederholt den Windows-Anwendungsfehler `0x80000003` ausgelöst.
- Ein temporäres Testprofil unter `.build/` verwenden und den Testbrowser in `finally` schließen. Persönliche Edge-Profile und bereits geöffnete Browserfenster bleiben unberührt.

## Git

Keine Commits und keine Pushes ohne ausdrückliche Aufforderung durchführen.

Nach jedem Update oder Dateiimport in der Abschlussantwort einen direkt
ausführbaren PowerShell-Befehlsblock zum Veröffentlichen auf GitHub angeben:
`Set-Location`, gezieltes `git add` der betroffenen Dateien, `git commit` und
`git push`. Bestehende, nicht zum Auftrag gehörende Änderungen dabei nicht
mit `git add .` aufnehmen.
