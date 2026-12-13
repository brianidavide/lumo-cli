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

Für die Installation ohne Node.js [lade das Archiv der Version v0.12.0 für dein System herunter](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| System | Endung des Archivnamens |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Drückst du während einer Antwort Enter, wird deine Korrektur gesendet, sobald das aktuelle Werkzeug fertig ist. Ist die Antwort bereits abgeschlossen, wird die Korrektur zur nächsten Anfrage. Alt+Enter merkt Text für die nächste Antwort vor. Esc stoppt die laufende Antwort.

Ctrl+V fügt ein Bild aus der Zwischenablage als Anhang hinzu (Linux benötigt `wl-paste` oder `xclip`). Lange eingefügte Texte erscheinen eingeklappt und erreichen Lumo vollständig. Der Terminaltitel zeigt an, ob die CLI gerade arbeitet. Dauert eine Antwort länger als zehn Sekunden, ertönt standardmäßig ein Signalton.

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

Lumo durchsucht das Web über Proton. Lokale Anfragen mit `fetch_url` können localhost erreichen und benötigen für private Adressen eine Freigabe.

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
| `yolo` | Führt gewöhnliche Werkzeuge ohne Rückfrage aus. |
| `plan` | Liest und sucht. |

## permissions.try

Wähle einen Modus, um dieselben sechs Werkzeugaufrufe erneut auszuprobieren.

## permissions.web

Webinhalte zu dieser Sitzung hinzufügen.

## permissions.guards

Auch in `yolo` benötigen gekennzeichnete Aktionen eine Freigabe. Dazu gehören Uploads, `git push`, Administratorbefehle, Zugriffe auf Anmeldedaten oder `.env`-Dateien und Änderungen außerhalb des Projekts. Kann die CLI nicht nachfragen, lehnt sie solche Aktionen ab. Diese Prüfungen isolieren die Shell nicht.

Sobald eine Sitzung externe Inhalte aus einer nicht vertrauenswürdigen Quelle enthält, fragen `auto-edit` und `yolo` vor weiteren Änderungen und Befehlen nach. Die CLI entfernt unsichtbare Steuerzeichen aus externen Dateien und MCP-Ergebnissen.

## permissions.rules

Bei einer gewöhnlichen Freigabeanfrage speichert `s` eine Freigaberegel für spätere Sitzungen in `.lumo/settings.local.json`. Bei Berechtigungsregeln von Claude Code hat `deny` Vorrang vor `ask` und `ask` vor `allow`. Auch mit einer Freigaberegel musst du gekennzeichnete Aktionen bestätigen.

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

Standardmäßig speichert die CLI Unterhaltungen als unverschlüsseltes JSON unter `~/.config/lumo-cli/sessions/`. Sie werden nicht mit der Web-App synchronisiert. Starte mit `--no-save`, wenn du die Unterhaltung nicht speichern möchtest. Mit `-n` oder `/rename` gibst du einer Sitzung einen Namen. Mit `-c` setzt du die letzte Sitzung dieses Ordners fort, mit `-r <session-id>` eine bestimmte Sitzung.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Das Standardformat für den Export ist Markdown. Lumo kann frühere Sitzungen dieses Ordners durchsuchen und lesen. Das Werkzeug `remember` schreibt Projektnotizen unter den üblichen Bearbeitungsrechten in `./LUMO.md`.

## integrations.title

Anbindung an Claude Code, Proton Mail und Editoren

## integrations.claude

lumo-cli liest die Formate von Claude Code für Hooks, MCP-Server, Subagenten, Slash-Befehle, Berechtigungen und Plugins. Die CLI lädt auch Agent Skills. Mit `--claude-plugins` verwendest du die in Claude Code aktivierten Plugins.

Die 15 mitgelieferten Proton-Plugins enthalten 68 Skills aus den Lumo-Apps. Anfangs sind alle Plugins deaktiviert. Mit `lumo-cli proton-plugins` listest du sie auf, mit `lumo-cli proton-plugins enable engineering` aktivierst du eines davon.

Prüfe die Server mit `lumo-cli mcp list` und nutze `lumo-cli mcp login <name>` für die OAuth-Anmeldung im Browser. Wenn Server viele Werkzeuge anbieten, kann Lumo sie bei Bedarf suchen und aktivieren.

## integrations.mail

Führe `lumo-cli mcp add proton-mail` aus. Gib auf Aufforderung den Benutzernamen und das Passwort aus Proton Mail Bridge ein. Bridge entschlüsselt die E-Mails auf diesem Computer. Lumo kann Nachrichten auflisten, durchsuchen und lesen. Die CLI behandelt E-Mails als externe Inhalte. Jeder Versand erfordert eine Freigabe, auch in `yolo`.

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

`lumo-max` ist das Standardmodell. Bei einem Lumo-Tarif zeigt die Statuszeile die verbleibenden Nachrichten für Max und Lite getrennt an. `lumo-lite`, `apertus-15`, `lumo-preview` und `auto` nutzen das Lite-Kontingent. Die Verfügbarkeit von Preview kann variieren. Schritte, die neue Bilder untersuchen, nutzen Lite. Für die Bilderzeugung gilt ein eigenes Kontingent.

## quota.apikey

Wenn du mit deinem Tarif angemeldet bist, zeigt `lumo-cli keys` die Schlüssel und ihre Ablaufdaten an. `lumo-cli keys create "laptop"` zeigt einen neuen Schlüssel einmalig an und `lumo-cli keys delete laptop` löscht ihn. Um vom voreingestellten Tarif auf API-Credits umzusteigen, speichere einen Schlüssel mit `lumo-cli login --with-api-key` und wähle ihn mit `lumo-cli --auth api-key` aus.

## quota.rounds

Bei einem Lumo-Tarif verbraucht jede Runde eine Nachricht, auch jeder einzelne Schritt eines Subagenten. Jeder automatische Titel kostet eine Lite-Nachricht. Mit `--no-title` überspringst du die Titel. Mit `/limits` prüfst du dein verbleibendes Kontingent.

Die Statuszeile zeigt die Auslastung des Kontextfensters. Standardmäßig entfernt die CLI bei 85 % Auslastung ältere Werkzeugausgaben, ohne Nachrichten zu verbrauchen. Bei Bedarf fasst sie ältere Dialoge zusammen und verbraucht dafür eine Nachricht aus dem Tarif. Während der Sitzung ruft `read_output` ausgelassene Teile langer Ergebnisse ab.

## quota.try

Anfrage wiederholen

## quota.limits

Das Projekt weist darauf hin, dass eine weit über das übliche Maß hinausgehende Nutzung als übermäßig gelten kann. Änderungen am Dienst können die Funktion der CLI unterbrechen. [Projektplan](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Bei einem Lumo-Tarif kannst du die letzte Antwort mit `/feedback up` oder `/feedback down` bewerten. Proton erhält die Anfrage und die Antwort nur mit deiner Zustimmung. Mit `/sign on` trägst du Lumo bei einfachen `git commit`-Befehlen als Mitautor ein.

## benchmark.title

Modellvergleich

## benchmark.caption

Der Benchmark vergleicht Punktzahlen, Nachrichtenanzahl und durchschnittliche Laufzeiten für sechs Konfigurationen und fünf Aufgaben.

## benchmark.results

Am 12. Dezember 2026 bewertete das Projekt fünf Aufgaben mit automatischen Prüfungen auf einer Skala von 0 bis 1. Jede Konfiguration durchlief die Programmieraufgabe einmal mit einem Limit von 20 Nachrichten und jede andere Aufgabe zweimal. Der geringe Stichprobenumfang schränkt den Vergleich ein.

| Konfiguration | Recherche | Bearbeitung | Schreiben | Programmieren | Urteilsvermögen | Mittlere Punktzahl | Nachrichten gesamt | Mittlere Laufzeit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max mit Reasoning | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite mit Reasoning | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Aufgaben, Ergebnisse und Grenzen des Benchmarks (Italienisch)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[lumo-cli installieren](#installtitle) · [Erste Sitzung](#starttitle) · [Änderungsbeispiel](#exampletitle) · [Berechtigungen](#permissionstitle) · [Daten und Speicherung](#datatitle) · [Integrationen](#integrationstitle) · [Modelle und Kontingente](#quotatitle) · [Modellvergleich](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Verschlüsselung erneut abspielen

## notfound.title

Seite nicht gefunden

## notfound.text

Diese Adresse gibt es auf der Website von lumo-cli nicht. Kehre zur Startseite zurück oder wähle eine Sprache.

## notfound.home

Zur Startseite
