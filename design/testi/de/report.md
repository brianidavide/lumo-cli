# Prüfung der deutschen Übersetzung für lumo-cli v0.12.0

## Prüfergebnisse

Die Seite enthält die 65 Blöcke der englischen Fassung und anschließend die 5 Blöcke aus `blocchi-nuovi.md`. Alle 70 Kennungen sind eindeutig und jeder Block enthält Text.

| Prüfgegenstand | Ergebnis |
| --- | --- |
| Code und Beispiele | 12 Codeblöcke und 73 Codefragmente im Fließtext stimmen mit dem Original überein. |
| Links | 26 Linkziele auf der Seite, davon 15 seitenintern, und 11 im Index entsprechen der Vorlage. |
| Menü | Das vollständige Menü enthält 9 Links. Die 4 Links aus der kurzen Navigation tragen dort dieselbe Beschriftung. |
| Häufige Fragen | Alle 3 Fragen und Antworten sind auf der Seite, in FAQPage und im Index wortgleich. |
| Metadaten | 41 Schlüssel einschließlich aller Vorkommen in verschachtelten Objekten. Struktur, Datentypen, Version, Preis, Währung und URLs stimmen überein. |
| Titel und Beschreibung | 55 und 151 Zeichen für die Suche, 55 und 154 für Open Graph und Twitter. Die Beschreibung in SoftwareApplication umfasst 153 Zeichen. |
| Modellvergleich | In allen 6 Zeilen stimmen Punktzahlen, Nachrichtenanzahl und Laufzeiten mit der Vorlage überein. |

Die sprachlichen Prüfroutinen von `controlli.py` unterstützen Englisch und Italienisch. Die deutsche Fassung wurde auf Ausdruck, Anrede und Übereinstimmung mit der Vorlage durchgelesen. Für die Zählung kamen die Routinen zur Textextraktion und Segmentierung zum Einsatz. Sie lassen Überschriften, Tabellen, Code und Blockzitate aus. Bei den Metadaten umfasst die Zählung Titel, Beschreibungen, Alternativtext und die Bezeichnung des Downloads.

| Text | Wörter | Segmente |
| --- | ---: | ---: |
| Seite | 1.609 | 168 |
| Metadaten | 126 | 18 |
| Index | 267 | 25 |

## Anrede und Fachbegriffe

Die Anleitung spricht den Leser mit „du“ an. Schaltflächen tragen kurze Beschriftungen im Infinitiv. „Tarif“ bezeichnet den Lumo-Plan, „Kontingent“ die darin verfügbaren Nachrichten und „API-Credits“ die Abrechnung mit einem API-Schlüssel. „Freigabe“ bezeichnet die Bestätigung einer Aktion. „Anmeldetoken“ und „Passkeys“ bleiben unterscheidbar. Befehle, Tasten und Terminalausgaben behalten ihre ursprüngliche Schreibweise. Der Hinweis im Fußbereich nennt Englisch als Sprache der Befehle, Meldungen und Hilfetexte.

## Freiere Formulierungen

- „Auf einem Gerät deiner Wahl“ gibt *on any device* beim Anmeldelink wieder. „Ein Signalton“ beschreibt die hörbare Rückmeldung des Terminals.
- „Änderung erneut abspielen“ und „Verschlüsselung erneut abspielen“ benennen die jeweilige Aktion der beiden Beispiele.
- Das JSON-Format mit einem Datensatz pro Zeile beschreibt *newline-delimited JSON*. „Geplante Aufgaben“ gibt die zeitgesteuerten Ausführungen im Projektordner wieder.
- Die Kurzbeschreibungen kennzeichnen den Tarif mit „(Standard)“, damit auch die alternative Nutzung eines API-Schlüssels und der Credits im verfügbaren Platz erkennbar ist.

Die Übersetzung enthält keine zusätzlichen Produktaussagen. Zum englischen Text sind keine Fragen offen.

## Aggiornamento v0.16.1

10 der 70 Seitenblöcke sind aktualisiert. Die beiden Codeblöcke und alle 63 Vorkommen von Codefragmenten im Fließtext und in der Tabelle dieser Abschnitte stimmen mit der englischen Vorlage überein. Die Tabelle enthält dieselben vier Modi und zwei Spalten. Alle 26 Linkziele der Seite und alle 12 im Index entsprechen der Vorlage. Die drei Fragen und Antworten sind auf der Seite, in FAQPage und im Index wortgleich.

`controlli.py` unterstützt Deutsch nicht. Die 10 Blöcke wurden in der bisherigen Du-Form von Hand geprüft. Die Zählroutinen des Werkzeugs ergaben ohne Code, Überschriften und Tabellen 941 Wörter und 92 Satzsegmente, keines länger als 28 Wörter. Der Suchtitel umfasst 55 Zeichen, die Meta-Beschreibung 151 und die Beschreibung in SoftwareApplication 263.

Für *Enter steers the current reply* beschreibt die Anleitung, wann Lumo die Nachricht berücksichtigt. *When remaining plan messages fall to or below the reserve* heißt hier »wenn das verbleibende Tarifkontingent die Reserve erreicht oder unterschreitet«. Es sind keine Fragen offen.

## Aggiornamento v0.18 (benchmark)

Die sieben betroffenen Blöcke und der Benchmarkeintrag in `llms.txt` wurden in der bisherigen Du-Form von Hand geprüft. `controlli.py` unterstützt Deutsch nicht. Die Zählroutinen des Werkzeugs ergaben 486 Wörter und 36 Satzsegmente, keines länger als 28 Wörter. Linktexte sind mitgezählt, Linkziele, Code und Tabelle ausgenommen.

„Mittlerer Rang“ bezeichnet die Platzierung über die zehn Aufgaben. „Blindbewertung“ bezieht sich auf die Prüfung der anonymisierten Ergebnisse. Die vier Datenzeilen entsprechen der Vorlage, mit Dezimalkomma bei Punkten und Rang. Befehle, Linkziele und Absatzanzahl wurden mit der englischen Fassung abgeglichen. Es sind keine Fragen offen.

## Aggiornamento 20/12 (benchmark 0.18)

Beide Blöcke wurden mit der englischen Fassung abgeglichen. Der Ergebnisblock enthält vier Absätze und eine Tabelle mit vier Datenzeilen, der Entwicklungsplan zwei Absätze. Alle acht Zahlenwerte der Tabelle und das Linkziel im README wurden geprüft. Der sachliche Ton und die Begriffe „Blindbewertung“ und „mittlerer Rang“ wurden beibehalten. Die sprachliche Prüfung erfolgte von Hand, da `controlli.py` Deutsch nicht unterstützt.

## Aggiornamento 21/12 (sito nuovo)

Die 105 neuen Blöcke umfassen 582 Wörter. Die Anleitungen bleiben beim Du. „Blindbewertung“ steht für die Note des anonymisierten Ergebnisses, „Freigaberegel“ folgt dem bestehenden Abschnitt über Berechtigungen. Die zehn Aufgabentitel haben jeweils sechs bis zehn Wörter. Platzhalter, Befehle und die Unterscheidung zwischen Tarifkontingent und API-Guthaben wurden mit der englischen Vorlage abgeglichen. Die sprachliche Prüfung erfolgte von Hand, da controlli.py Deutsch nicht unterstützt.
