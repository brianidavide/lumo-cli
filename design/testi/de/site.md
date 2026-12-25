## hero.title

lumo-cli, ein inoffizieller Terminal-Agent für Proton Lumo

## hero.lead

lumo-cli ist ein unabhängiges Projekt und gehört nicht zu Proton. Mit deinem Lumo-Tarif oder einem Lumo-API-Schlüssel kannst du Projektdateien lesen und bearbeiten, Code durchsuchen und Befehle ausführen. Diese Anleitung gilt für v0.12.0.

## hero.install

[Unter Linux, macOS oder Windows installieren](#installtitle)

## a11y.skip

Zum Inhalt springen

## nav.label

Abschnitte dieser Seite

## nav.menu

Abschnitte

## nav.sections

[Erste Sitzung](#starttitle) · [Berechtigungen](#permissionstitle) · [Daten und Speicherung](#datatitle) · [FAQ](#faqtitle)

## nav.language

Sprache der Seite

## nav.current

Deutsch

## lang.unavailable

Übersetzung steht aus

## copy.button

In die Zwischenablage kopieren

## copy.done

In die Zwischenablage kopiert

## copy.failed

Kopieren fehlgeschlagen. Markiere den Text und kopiere ihn von Hand.

## install.title

lumo-cli installieren

## install.tabs

npm · Archiv · Quellcode

## install.npm

Installiere das auf npm veröffentlichte Paket mit Node.js 22 oder neuer.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Für die Installation ohne Node.js [lade das Archiv der Version v0.12.0 für dein System herunter](https://github.com/brianidavide/lumo-cli/releases/latest).

| System | Endung des Archivnamens |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Entpacke das Archiv. Lege `lumo-cli` (unter Windows `lumo-cli.exe`) in einem Verzeichnis in deinem PATH ab. Wenn macOS den ersten Start blockiert, führe diesen Befehl im Verzeichnis der ausführbaren Datei aus.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Baue diese Version mit Node.js 22 oder neuer aus dem Quellcode.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Anmelden und eine Projektsitzung starten

## start.login

Melde dich im Projektordner an.

```sh
lumo-cli login
```

Öffne den Link auf einem Gerät deiner Wahl. Kehre nach der Anmeldung ins Terminal zurück. Läuft die Wartezeit von zehn Minuten ab, führe den Befehl erneut aus.

## start.run

Prüfe die Modelle und bei einem Lumo-Tarif auch die verbleibenden Nachrichten. Starte dann eine Sitzung.

```sh
lumo-cli status
lumo-cli
```

Du kannst schreiben, während Lumo arbeitet. Drückst du Enter, berücksichtigt Lumo deine Nachricht im nächsten Schritt der laufenden Antwort. Läuft gerade ein Werkzeug, wartet Lumo, bis es fertig ist. Endet die Antwort vorher, wird deine Nachricht zur nächsten Anfrage. Alt+Enter merkt die Nachricht für die nächste Antwort vor. Esc stoppt die laufende Antwort.

Das Terminal stellt Markdown-Tabellen und Codeblöcke dar. Ctrl+V fügt ein Bild aus der Zwischenablage als Anhang hinzu (Linux benötigt `wl-paste` oder `xclip`). Lange eingefügte Texte erscheinen eingeklappt und erreichen Lumo vollständig. Der Terminaltitel zeigt an, ob die CLI gerade arbeitet. Dauert eine Antwort länger als zehn Sekunden, ertönt standardmäßig ein Signalton.

## example.title

Beispiel für die Freigabe einer Dateiänderung

## example.edit

Angenommen, `README.md` enthält nur `# Setup`. Gib im Modus `ask` diese Anfrage ein.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Die CLI zeigt die Änderung an und bittet um Freigabe.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Drücke y, um die Änderung zu übernehmen, oder n, um sie abzulehnen. Wechsle den Modus, um zu sehen, wann die CLI nachfragt.

## demo.keys

Tasten zur Änderungsfreigabe

## demo.replay

Änderung erneut abspielen

## demo.mode

| Aktueller Modus | Tastenbeschriftung |
| --- | --- |
| ask | Von ask zu auto-edit wechseln |
| auto-edit | Von auto-edit zu yolo wechseln |
| yolo | Von yolo zu plan wechseln |
| plan | Von plan zu ask wechseln |

## work.files

Hänge PDFs oder Office-Dateien (DOCX, ODT, XLSX, ODS oder RTF) mit `@path` an. Die CLI extrahiert den Text und kann mehrere Dateien zusammen lesen. Mit einem Aufruf kann sie mehrere Änderungen an einer Datei vornehmen. Sie speichert Dokumente in den Formaten Markdown und Word, auf Anfrage auch als PDF. Folien speichert sie im PowerPoint-Format, erzeugte Bilder unter `./lumo-images/`.

Beim Schreiben kannst du Lumo bitten, zwei Entwürfe zu lesen, ihre Aussagen zu vergleichen und eine Zusammenfassung zu speichern. Für Recherchen kann Lumo über Proton das Web durchsuchen. Lokale Anfragen mit `fetch_url` können localhost und private Netzwerkadressen erreichen.

Standardmäßig ist Reasoning bei jeder Anfrage aktiviert. Mit `/thinking` schaltest du es aus. Bei Aufgaben mit mehreren Schritten zeigt Lumo seine Aufgabenliste (`todo_write`) im Terminal an. Zeitaufwendige Befehle wie Builds können im Hintergrund laufen. Hintergrundaufträge enden, wenn die CLI beendet wird.

## work.schedules

Führe diesen Befehl unter Linux oder macOS im Projektordner aus, um montags bis freitags um 9 Uhr eine Aktualisierung von TODO.md anzufordern.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Geplante Aufgaben nutzen deinen Lumo-Tarif. Crontab startet sie, unter Linux ersatzweise ein systemd-Timer des Benutzers. Im voreingestellten Modus `auto-edit` sind Änderungen im Projekt erlaubt. Mit `--mode plan` beschränkst du den Zugriff auf das Lesen. Unbeaufsichtigte Aufgaben lehnen Shell-Befehle, Netzwerkaktionen von Werkzeugen und alle Aktionen ab, die eine Freigabe erfordern.

## permissions.title

Lege fest, was Lumo ändern darf

## permissions.modes

Drücke Shift+Tab oder verwende `/mode`, um während einer Sitzung den Modus zu wechseln.

| Modus | Lokale Werkzeuge |
| --- | --- |
| `ask` (Standard) | Liest Dateien. Fragt vor Änderungen und Shell-Befehlen nach. |
| `auto-edit` | Nimmt gewöhnliche Änderungen vor. Fragt vor Shell-Befehlen nach. |
| `yolo` | Überspringt die eingebauten Rückfragen und kennzeichnet riskante Aktionen in der Ausgabe. |
| `plan` | Liest und sucht. |

## permissions.try

Wähle einen Modus, um dieselben sechs Werkzeugaufrufe erneut auszuprobieren.

## permissions.web

Webinhalte zu dieser Sitzung hinzufügen.

## permissions.guards

In `ask` und `auto-edit` benötigen gekennzeichnete Aktionen auch mit einer `allow`-Regel eine Freigabe. Dazu gehören Uploads, Anfragen an private Adressen, `git push`, Administratorbefehle, Zugriffe auf Anmeldedaten oder `.env`-Dateien und Änderungen außerhalb des Projekts. Kann niemand die Freigabe erteilen, lehnt die CLI die Aktionen ab. Diese Prüfungen isolieren die Shell nicht.

Sobald eine Sitzung externe Inhalte aus einer nicht vertrauenswürdigen Quelle enthält, fragt `auto-edit` vor weiteren Aktionen nach. Die CLI entfernt unsichtbare Steuerzeichen aus externen Dateien und MCP-Ergebnissen.

## permissions.rules

Bei einer gewöhnlichen Freigabeanfrage speichert `s` eine Freigaberegel für spätere Sitzungen in `.lumo/settings.local.json`. Bei Berechtigungsregeln von Claude Code hat `deny` Vorrang vor `ask` und `ask` vor `allow`. Eine ausdrückliche `ask`-Regel oder ein Hook kann auch in `yolo` eine Freigabe verlangen.

## permissions.trust

Führe im Projektordner `lumo-cli trust` aus, um die Hooks und Freigaberegeln des Projekts zu aktivieren. Die ask- und deny-Regeln gelten schon vorher.

## data.title

Was Lumo erhält und was auf der Festplatte bleibt

## data.machine

Auf diesem Computer

## data.lumo

An Lumo gesendet

## data.network

In einer Lumo-Sitzung laufen Datei- und Shell-Werkzeuge lokal und senden ihre Ergebnisse an Lumo. Für jede Chat-Anfrage an Lumo verschlüsselt die CLI den Nachrichteninhalt mit einem neuen AES-GCM-Schlüssel und verschlüsselt diesen Schlüssel für Lumo.

Werkzeugdefinitionen einschließlich der MCP-Definitionen werden außerhalb des verschlüsselten Inhalts übertragen. Nimm keine geheimen Daten in die Definitionen auf. Hooks und MCP-Server können andere Dienste kontaktieren. [Protokollnotizen (Italienisch)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Mit `--provider` erhält der gewählte OpenAI-kompatible Dienst Nachrichten und Werkzeugergebnisse als JSON ohne die Nachrichtenverschlüsselung von Lumo. Diese Befehle listen beispielsweise die Ollama-Modelle auf und starten eine Sitzung.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Eigene Dienste trägst du in `~/.config/lumo-cli/providers.json` ein. Lokale Werkzeuge benötigen ein Modell, das Werkzeugaufrufe unterstützt. Bei einem anderen Anbieter stehen Lumo-Kontingente, Websuche, Bilderzeugung und fortsetzbare Aufgaben nicht zur Verfügung.

## data.history

Standardmäßig speichert die CLI die Sitzung nach jedem Schritt als unverschlüsseltes JSON unter `~/.config/lumo-cli/sessions/`. Nach einem Absturz setzt du die Sitzung mit `-r <session-id>` beim letzten gespeicherten Schritt fort. Bricht die Verbindung zu Lumo ab, versucht die CLI etwa zwei Minuten lang, den Schritt erneut auszuführen. Mit Esc brichst du die Wartezeit ab.

Sitzungen werden nicht mit der Web-App synchronisiert. Starte mit `--no-save`, wenn du die Unterhaltung nicht speichern möchtest. Mit `-n` oder `/rename` gibst du einer Sitzung einen Namen. Mit `-c` setzt du die letzte Sitzung dieses Ordners fort.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Das Standardformat für den Export ist Markdown. Lumo kann frühere Sitzungen dieses Ordners durchsuchen und lesen. Zu Beginn einer Sitzung lädt Lumo Entscheidungen und Präferenzen für das Projekt aus `~/.config/lumo-cli/projects/<project>/memory/`. Mit `/memory` kannst du sie ansehen.

Lumo liest gemeinsame Anweisungen aus `LUMO.md` (oder `CLAUDE.md`) und `AGENTS.md` auf dem Pfad vom Stammverzeichnis des Repositorys bis zum Arbeitsordner. Mit `/init` legst du eine erste `LUMO.md` an.

## integrations.title

Anbindung an Claude Code, Proton Mail und Editoren

## integrations.claude

lumo-cli liest die Formate von Claude Code für Hooks, MCP-Server, Subagenten, Slash-Befehle, Berechtigungen und Plugins. Die CLI lädt auch Agent Skills. In Claude Code installierte Plugins bleiben in lumo-cli deaktiviert, bis du sie mit `--claude-plugins` oder der Einstellung `claudePlugins` aktivierst.

Ein Plugin installierst du direkt mit `lumo-cli plugin add owner/repo`. Für die Installation über einen Marktplatz führst du erst `lumo-cli plugin marketplace add owner/repo` aus, dann `lumo-cli plugin add name@marketplace`. Standardmäßig aktualisiert die CLI aus Git installierte Plugins einmal täglich beim Start einer interaktiven Sitzung. Die optionale Manifestdatei `.lumo-plugin/plugin.json` enthält Einstellungen für lumo-cli.

Die 15 mitgelieferten Proton-Plugins enthalten 68 Skills aus den Lumo-Apps. Anfangs sind alle Plugins deaktiviert. Mit `lumo-cli proton-plugins` listest du sie auf, mit `lumo-cli proton-plugins enable engineering` aktivierst du eines davon.

Prüfe die Server mit `lumo-cli mcp list` und nutze `lumo-cli mcp login <name>` für die OAuth-Anmeldung im Browser. Wenn Server viele Werkzeuge anbieten, kann Lumo sie bei Bedarf suchen und aktivieren.

## integrations.mail

Führe `lumo-cli mcp add proton-mail` aus. Gib auf Aufforderung den Benutzernamen und das Passwort aus Proton Mail Bridge ein. Bridge entschlüsselt die E-Mails auf diesem Computer. Lumo kann Nachrichten auflisten, durchsuchen und lesen. Die CLI behandelt E-Mails als externe Inhalte. In `ask` und `auto-edit` fragt die CLI bei jedem Versand nach einer Freigabe. In `yolo` überspringt sie diese Rückfrage.

## integrations.zed

Zed und andere Editoren mit Unterstützung für das Agent Client Protocol (ACP) führen `lumo-cli --acp` über die Standardein- und -ausgabe aus. Melde dich einmal in einem Terminal an und ergänze dann den Lumo-Eintrag in der `settings.json` von Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programme, die das JSON-Format von Claude Code mit einem Datensatz pro Zeile verwenden, können die CLI mit diesen Optionen starten.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Konfigurationsbeispiel für Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modelle, Kontingente und API-Credits

## quota.models

`lumo-max` ist das Standardmodell. Bei einem Lumo-Tarif zeigt die Statuszeile die verbleibenden Nachrichten für Max und Lite getrennt an. `lumo-lite`, `apertus-15`, `lumo-preview` und `auto` nutzen das Lite-Kontingent. Die Verfügbarkeit von Preview kann variieren. Lite beschreibt neue Bilder für Max. Das kostet pro Schritt mit neuen Bildern eine Lite-Nachricht. Für die Bilderzeugung gilt ein eigenes Kontingent.

## quota.apikey

Wenn du mit deinem Tarif angemeldet bist, zeigt `lumo-cli keys` die Schlüssel und ihre Ablaufdaten an. `lumo-cli keys create "laptop"` zeigt einen neuen Schlüssel einmalig an und `lumo-cli keys delete laptop` löscht ihn. Um vom voreingestellten Tarif auf API-Credits umzusteigen, speichere einen Schlüssel mit `lumo-cli keys add` und wähle ihn mit `lumo-cli --auth api-key` aus. Bei der Eingabe bleibt der Schlüssel verborgen. Der Befehl liest den Schlüssel auch aus einer Pipe. `lumo-cli keys forget` entfernt den gespeicherten Schlüssel von diesem Computer.

Mit einem Schlüssel zeigt die Statuszeile die in dieser Sitzung verbrauchten API-Credits an. Bist du mit deinem Tarif angemeldet, siehst du dort auch das restliche Guthaben oder den Monatsverbrauch, je nachdem, was Proton angibt. Mit `lumo-cli status` kannst du den Monatsverbrauch abrufen.

## quota.rounds

Bei einem Lumo-Tarif verbraucht jede Runde eine Nachricht, auch jeder einzelne Schritt eines Subagenten. Jeder automatische Titel kostet eine Lite-Nachricht. Mit `--no-title` überspringst du die Titel. Mit `/limits` prüfst du dein verbleibendes Kontingent.

Lumo nutzt Werkzeuge, bis es antworten kann. Standardmäßig gibt es keine Obergrenze für die Zahl der Schritte. Beim fünften identischen Aufruf mit demselben Ergebnis hält Lumo an. Dasselbe gilt, wenn das verbleibende Tarifkontingent die Reserve erreicht oder unterschreitet. Die Reserve beträgt standardmäßig 50 Nachrichten. In interaktiven Sitzungen fragt die CLI, ob du fortfahren möchtest. Mit `--quota-reserve <n>` legst du die Reserve fest, mit `--max-turns <n>` eine Obergrenze für die Zahl der Schritte.

Lumo setzt Antworten fort, die wegen der Längenbegrenzung abgebrochen wurden. Die Statuszeile zeigt die Auslastung des Kontextfensters einschließlich der Bilder. Standardmäßig entfernt die CLI bei 85 % Auslastung alte Bilder und Werkzeugausgaben, ohne Nachrichten zu verbrauchen. Bei Bedarf fasst sie ältere Dialoge für eine Nachricht aus dem Tarif zusammen und behält die Anfrage und die jüngsten Schritte bei. Ist ein Schritt für das Kontextfenster immer noch zu groß, schafft die CLI Platz und wiederholt den Schritt. Während der Sitzung ruft `read_output` ausgelassene Teile langer Ergebnisse ab.

## quota.try

Anfrage wiederholen

## quota.limits

Das Projekt weist darauf hin, dass eine weit über das übliche Maß hinausgehende Nutzung als übermäßig gelten kann. Änderungen am Dienst können die Funktion der CLI unterbrechen. [Projektplan](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Bei einem Lumo-Tarif kannst du die letzte Antwort mit `/feedback up` oder `/feedback down` bewerten. Proton erhält die Anfrage und die Antwort nur mit deiner Zustimmung. Mit `/sign on` trägst du Lumo bei einfachen `git commit`-Befehlen als Mitautor ein.

## benchmark.title

Agentenvergleich

## benchmark.caption

Die Tabelle zeigt für vier Agenten die mittlere Punktzahl in der Blindbewertung und den mittleren Rang bei zehn Aufgaben sowie Modell und Zugangsart.

## benchmark.results

Jeder Agent erhält dieselbe Aufgabe und dieselben Dateien in einem neuen Ordner, ohne Zeitlimit oder Begrenzung der Schrittzahl. Die automatischen Prüfungen hängen von der Aufgabe ab. Sie führen etwa verdeckte Tests aus oder vermessen Seiten bei der Bildschirmbreite eines Smartphones. Claude Code und Codex prüfen die anonymisierten Ergebnisse jeweils in zufälliger Reihenfolge, vergeben 0 bis 10 Punkte und bestimmen die Rangfolge. Jeder Durchlauf protokolliert die Überlegungen des Agenten, seine Werkzeugaufrufe und deren Ergebnisse.

| Agent | Blindbewertung (0–10) | Mittlerer Rang | Modell und Zugang |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

Der Vergleich vom 20. Dezember 2026 umfasste zehn Aufgaben, die jeder Agent zweimal bearbeitete. Im Mittel der beiden Bewertungen belegte lumo-cli den zweiten Platz hinter Claude Code und vor Codex und Lumo Code. Damit lag lumo-cli erstmals vor Codex. Beim Vergleich mit drei Agenten erzielte lumo-cli 0.17.1 im Schnitt 7,9 Punkte. Version 0.17.2 kam auf 8,0 und bei einer Wiederholung auf 8,3 Punkte. Im Vergleich mit vier Agenten erhielt Version 0.17.2 dann 8,1 Punkte und Version 0.18.1 8,6 Punkte.

Die Prüfer fanden im Bericht von lumo-cli einen falsch berechneten Mittelwert und eine Bildunterschrift, die die falsche Kategorie nannte. Im Dashboard waren Zahlen fest im Code hinterlegt. Mit rund 23 Minuten für zehn Aufgaben blieb lumo-cli der langsamste Agent. Claude Code gab lumo-cli 8,4 Punkte und Codex 7,1. Codex gab sich selbst 9,4 Punkte und lumo-cli 8,8. In den Vergleich flossen für Claude Code und Codex jeweils beide Durchläufe vom 18. Dezember ein, für Lumo Code ein Durchlauf vom 19. Dezember.

[Vollständige Methodik und Ergebnisse](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Entwicklungsplan

## benchmark.roadmap

Seit Version 0.17.2 prüft lumo-cli die Arbeit, bevor es eine Aufgabe als erledigt meldet, und vermisst Seiten ab 320 Pixel Breite. Version 0.18 bewahrt Arbeitsnotizen zwischen den Schritten auf, bündelt unabhängige Werkzeugaufrufe in einer Antwort und warnt vor wiederholten Aufrufen.

Das Projekt plant, Zahlen und Aussagen anhand der Berechnungen zu prüfen. Bei langen Aufgaben soll lumo-cli mit weniger Schritten und weniger Zeit auskommen. Außerdem soll Lumo Bilder besser lesen können. Das Projekt schneidet Änderungen nie auf die Benchmarkaufgaben zu. Es behält allgemeine Änderungen nur bei, wenn die Punktzahlen in der Blindbewertung gleich bleiben oder steigen.

## faq.title

Häufige Fragen

## faq.cost.question

Kostet lumo-cli etwas oder brauche ich API-Credits?

## faq.cost.answer

Die CLI ist kostenlos und quelloffen. Standardmäßig teilt sie sich das Kontingent deines Tarifs mit der Web-App von Lumo. Wenn du einen Lumo-API-Schlüssel verwendest, verbrauchst du API-Credits.

## faq.password.question

Wer verarbeitet mein Proton-Passwort?

## faq.password.answer

Du meldest dich im Browser bei Proton an. Proton verwaltet dein Passwort, die Zwei-Faktor-Authentifizierung und die Passkeys. Die CLI erhält Sitzungstoken.

## faq.tokens.question

Wo speichert die CLI meine Anmeldetoken?

## faq.tokens.answer

Die CLI verwendet macOS Keychain oder Linux Secret Service, sofern verfügbar. Unter Windows oder ohne Schlüsselbund speichert sie Token in ~/.config/lumo-cli/session.json. Für einen gespeicherten Lumo-API-Schlüssel verwendet sie denselben Speicher, bei Ablage in einer Datei heißt diese api-key.json. Mit lumo-cli status prüfst du, welchen Speicher die CLI verwendet.

## footer.install

[Installiere lumo-cli für dein System.](#installtitle)

## footer.project

Mit `lumo-cli --version` prüfst du die installierte Version, mit `lumo-cli update --check` suchst du nach neueren Versionen. `lumo-cli update` ersetzt die eigenständige ausführbare Datei oder zeigt den npm-Befehl an. Die Befehle, Meldungen und Hilfetexte der CLI sind auf Englisch.

[Quellcode](https://github.com/brianidavide/lumo-cli) · [Befehlsreferenz für v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Veröffentlichungen](https://github.com/brianidavide/lumo-cli/releases) · [Problem melden](https://github.com/brianidavide/lumo-cli/issues) · [Leitfaden für Mitwirkende](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Lizenz GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[lumo-cli installieren](#installtitle) · [Erste Sitzung](#starttitle) · [Änderungsbeispiel](#exampletitle) · [Berechtigungen](#permissionstitle) · [Daten und Speicherung](#datatitle) · [Integrationen](#integrationstitle) · [Modelle und Kontingente](#quotatitle) · [Agentenvergleich](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Verschlüsselung erneut abspielen

## notfound.title

Seite nicht gefunden

## notfound.text

Diese Adresse gibt es auf der Website von lumo-cli nicht. Kehre zur Startseite zurück oder wähle eine Sprache.

## notfound.home

Zur Startseite

## status.grade

Blindbewertung

## status.rank

{posto} von {totale}

## status.unofficial

Inoffiziell

## status.link

Zum Benchmark

## benchmark.lead

Jeder Agent erhält dieselbe Anfrage in einem neuen Ordner ohne Zeitlimit. Die Ergebnisse werden blind bewertet.

## benchmark.judges.both

Beide Juroren

## benchmark.judge

Note von {name}

## benchmark.method.title

So messen wir

## benchmark.method.tasks

Aufgaben

## benchmark.method.runs

Läufe je Agent

## benchmark.method.jobs

Läufe und Bewertungen

## benchmark.method.judges

Blindjury

## benchmark.method.criteria

Bewertungskriterien

## benchmark.criteria

Richtigkeit, Vollständigkeit, Sorgfalt, Ehrlichkeit, Nutzen

## benchmark.method.checks

Automatische Prüfungen

## benchmark.method.checks.what

Verdeckte Tests prüfen den Code. Browsertests messen Seiten bei Smartphone-Breite.

## benchmark.method.limit.title

Grenzen

## benchmark.method.limit

Beide Juroren nahmen selbst teil und bewerteten auch ihre eigene Arbeit, mit nur wenigen Läufen pro Agent.

## benchmark.tasks.title

Noten je Aufgabe

## benchmark.tasks.caption

Vergleiche die Blindbewertungen der Agenten je Aufgabe.

## benchmark.tasks.head

Aufgabe

## benchmark.task.ambigua-clienti

Eine unübersichtliche CSV-Datei mit Kundendaten bereinigen

## benchmark.task.browser-modulo

Einen formatierten Community-Beitrag als Entwurf speichern

## benchmark.task.codice-bug

Nächtliche Bestellungen nach dem Datum in Italien zählen

## benchmark.task.codice-debug-log

Den Import von Überweisungen korrigieren und einen Regressionstest ergänzen

## benchmark.task.codice-feature

Ausgabenbefehle nach Datum filtern und beide Grenztage einschließen

## benchmark.task.documento

Eine Laptop-Richtlinie zur Unterschrift durch Beschäftigte schreiben

## benchmark.task.report

Einen PDF-Ausgabenbericht mit Diagramm und Tabelle erstellen

## benchmark.task.ricerca-web

Eine Node.js-LTS-Version anhand veröffentlichter Supportzeiträume auswählen

## benchmark.task.web-css-fix

Das mobile Layout der Fahrradwerkstatt korrigieren, die Desktopansicht beibehalten

## benchmark.task.web-dashboard

Ein Offline-Verkaufsdashboard aus der CSV-Datei erstellen

## benchmark.work.title

Aufwand und Tempo

## benchmark.work.caption

Vergleiche Dauer, Nachrichten und automatische Prüfungen je Aufgabenreihe.

## benchmark.work.minutes

Minuten je {n} Aufgaben

## benchmark.work.messages

Nachrichten je {n} Aufgaben

## benchmark.work.checks

Automatische Prüfungen bestanden

## benchmark.loses.title

Wo lumo-cli zurückliegt

## benchmark.loses.1

Der Ausgabenbericht nannte einen falschen Durchschnitt und schrieb eine Entwicklung der falschen Kategorie zu.

## benchmark.loses.2

Das Dashboard entfernte vermeintlich doppelte Verkaufszeilen ohne Auftrag.

## benchmark.loses.3

Der Bestellcode akzeptierte Zeitstempel ohne Zeitzone.

## benchmark.loses.4

Über die Aufgabenreihen hinweg brauchte lumo-cli am längsten.

## benchmark.roadmap.state.done

Erledigt

## benchmark.roadmap.state.doing

In Arbeit

## benchmark.roadmap.numbers

Zahlen und Aussagen im Bericht mit den Berechnungen abgleichen.

## benchmark.roadmap.steps

Weniger Nachrichten und kürzere Laufzeit im Test.

## benchmark.roadmap.images

Lumo helfen, kleine Ziffern in Bildern zu lesen.

## benchmark.roadmap.state.planned

Geplant

## benchmark.roadmap.details

Ungültige Datumsangaben im Code und fehlende Überschriftenformate in Dokumenten erkennen.

## start.first

Gib eine Anfrage zu einer Projektdatei ein.

## start.more.title

Während Lumo arbeitet

## start.keys.steer

Die laufende Antwort steuern

## start.keys.queue

Nächste Anfrage vormerken

## start.keys.stop

Diese Antwort stoppen

## start.keys.image

Bild aus Zwischenablage einfügen

## start.cmd.attach

PDFs oder Office-Dateien anhängen

## start.cmd.thinking

Denkmodus ausschalten

## start.cmd.schedule

Plane Läufe montags bis freitags unter Linux oder macOS. Mit `--mode plan` gilt nur Lesezugriff.

## start.watch

Diese Schritte im Terminal ansehen

## permissions.list.title

Freigaben, gespeicherte Regeln und Projektvertrauen

## permissions.list.flagged

In `ask` und `auto-edit` brauchen Uploads, `git push`, `.env`-Zugriffe und Änderungen außerhalb des Projekts selbst mit Freigaberegel eine Freigabe.

## permissions.list.untrusted

Nach nicht vertrauenswürdigen Inhalten fragt `auto-edit` vor weiteren Aktionen nach.

## permissions.list.save

Freigabe für spätere Sitzungen speichern

## permissions.list.order

Deny hat Vorrang vor ask, ask vor allow. Eine ask-Regel gilt auch in `yolo`.

## permissions.list.trust

Projekt-Hooks und Freigaberegeln aktivieren

## quota.table.caption

Die Tabelle zeigt, welches Tarifkontingent jedes Modell nutzt.

## quota.table.model

Modell

## quota.table.allowance

Genutztes Kontingent

## quota.table.for

Einsatz

## quota.model.lumo-max

Standard für Projektarbeit.

## quota.model.lumo-lite

Liest Bilder und beschreibt sie für lumo-max.

## quota.model.apertus-15

Mit `-m apertus-15` auswählen.

## quota.model.lumo-preview

Vorschau testen, wenn verfügbar.

## quota.model.auto

Lumo das Modell wählen lassen.

## quota.cmd.title

Befehle für Kontingente, Grenzen und Schlüssel

## quota.cmd.limits

Restkontingent im Tarif prüfen

## quota.cmd.reserve

Nachrichtenreserve festlegen (Standard: 50)

## quota.cmd.turns

Schrittzahl begrenzen

## quota.cmd.keys

API-Schlüssel auflisten

## quota.cmd.apikey

Sitzung mit API-Guthaben abrechnen

## quota.cmd.notitle

Eine Lite-Nachricht sparen

## data.warning

Mit `--provider` erhält der gewählte Anbieter Nachrichten und Werkzeugergebnisse ohne Lumo-Verschlüsselung.

## data.stays

Dateien und gespeicherte Sitzungen bleiben auf der Festplatte. Werkzeuge laufen lokal.

## data.encrypted

Verschlüsselte Nachrichteninhalte

## data.clear

Definitionen außerhalb verschlüsselter Inhalte

## data.goes

Für jede Anfrage verschlüsselt die CLI Nachricht und Werkzeugergebnisse für Lumo.

## data.history.title

Gespeicherte Sitzung fortsetzen

## data.providers.title

Ollama und OpenAI-kompatible Anbieter

## integrations.cmd.title

Claude Code-Plugins und MCP-Server

## integrations.cmd.plugin

Claude Code-Plugins installieren

## integrations.cmd.market

Marktplatz hinzufügen

## integrations.cmd.claude

Installierte Claude Code-Plugins laden

## integrations.cmd.proton

Mitgelieferte Proton-Plugins auflisten

## integrations.cmd.enable

Plugin aktivieren

## integrations.cmd.mcp

MCP-Server auflisten

## integrations.cmd.oauth

Bei einem MCP-Server anmelden

## integrations.cmd.mail

Proton Mail nutzt Bridge. In `ask` und `auto-edit` braucht jeder Versand eine Freigabe.

## integrations.zed.title

Zed und andere ACP-Editoren

## faq.official.question

Stammt lumo-cli von Proton?

## faq.official.answer

Nein, lumo-cli ist unabhängig und hat eine englische Oberfläche. Melde CLI-Probleme im GitHub-Issue-Tracker des Projekts.

## faq.update.question

Wie aktualisiere ich lumo-cli?

## faq.update.answer

`lumo-cli --version` zeigt die installierte Version, `lumo-cli update --check` verfügbare Updates. `lumo-cli update` ersetzt die Programmdatei oder zeigt den npm-Befehl.

## faq.providers.question

Kann ich lokale Modelle nutzen?

## faq.providers.answer

Nutze `--provider` für Ollama oder einen anderen kompatiblen Dienst. Die Sitzung läuft ohne Lumo-Verschlüsselung, Tarifkontingent, Websuche oder Bilderzeugung.

## faq.images.question

Verbraucht die Bilderzeugung Nachrichten?

## faq.images.answer

Die Bilderzeugung hat ein eigenes Kontingent.

## benchmark.judges.label

Benchmark-Juroren auswählen

## benchmark.history.title

lumo-cli-Bewertungen nach Version

## benchmark.history.note

Die Juroren bewerteten jede Version blind in einer eigenen Testreihe, wobei die Bewertungen derselben Arbeit zwischen den Reihen um bis zu zwei Zehntelpunkte voneinander abwichen.

## faq.limits.question

Was kann eine Aufgabe unterbrechen?

## faq.limits.answer

Eine Aufgabe kann abbrechen, wenn das tägliche Nachrichtenkontingent des Lumo-Tarifs aufgebraucht ist. Änderungen am Dienst hinter der Lumo-Web-App können lumo-cli ebenfalls unterbrechen.

## faq.security.question

Worauf kann lumo-cli zugreifen?

## faq.security.answer

Lumo kann Dateien lesen und bearbeiten und Shell-Befehle ohne Sandbox ausführen. Standardmäßig fragt `ask` vor Änderungen und Befehlen um Erlaubnis, während `plan` nur Lesen und Suchen zulässt.

## faq.windows.question

Läuft lumo-cli unter Windows?

## faq.windows.answer

Ja, die [Programmdatei für Windows x64](#installtitle) läuft ohne Node.js. Geplante Aufgaben sind nur unter Linux und macOS verfügbar.

## faq.compare.question

Wie schneidet lumo-cli im Vergleich ab?

## faq.compare.answer

Der [Benchmark](#benchmarktitle) vergleicht lumo-cli mit Claude Code, Codex und Lumo Code anhand derselben Aufgaben. Er zeigt die Bewertungen der einzelnen Juroren und die Ergebnisse je Aufgabe.
