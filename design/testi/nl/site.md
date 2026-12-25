## hero.title

lumo-cli, een onofficiële terminalagent voor Proton Lumo

## hero.lead

lumo-cli is onafhankelijk en heeft geen banden met Proton. Lees en bewerk projectbestanden, doorzoek code en voer opdrachten uit met je Lumo-abonnement of een API-sleutel voor Lumo. Deze gids gaat over v0.12.0.

## hero.install

[Installeren op Linux, macOS of Windows](#installtitle)

## a11y.skip

Naar de inhoud

## nav.label

Onderdelen van deze pagina

## nav.menu

Onderdelen

## nav.sections

[Eerste sessie](#starttitle) · [Machtigingen](#permissionstitle) · [Gegevens en opslag](#datatitle) · [FAQ](#faqtitle)

## nav.language

Taal van de pagina

## nav.current

Nederlands

## lang.unavailable

Vertaling volgt

## copy.button

Kopiëren naar klembord

## copy.done

Gekopieerd naar klembord

## copy.failed

Kopiëren is mislukt. Selecteer de tekst en kopieer deze handmatig.

## install.title

lumo-cli installeren

## install.tabs

npm · Archief · Broncode

## install.npm

Installeer het gepubliceerde npm-pakket met Node.js 22 of hoger.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Wil je zonder Node.js installeren, [download dan het v0.12.0-archief voor je systeem](https://github.com/brianidavide/lumo-cli/releases/latest).

| Systeem | Einde van de bestandsnaam |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Pak het archief uit. Plaats `lumo-cli` (op Windows `lumo-cli.exe`) in een map in je PATH. Als macOS het programma bij de eerste start blokkeert, voer dan deze opdracht uit in de map met het uitvoerbare bestand.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Bouw deze versie vanuit de broncode met Node.js 22 of hoger.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Aanmelden en een projectsessie starten

## start.login

Meld je aan vanuit je projectmap.

```sh
lumo-cli login
```

Open de link op een apparaat naar keuze. Ga na het aanmelden terug naar de terminal. Is de wachttijd van tien minuten verstreken, voer de opdracht dan opnieuw uit.

## start.run

Bekijk de modellen en, als je een Lumo-abonnement gebruikt, hoeveel berichten je nog hebt. Start daarna een sessie.

```sh
lumo-cli status
lumo-cli
```

Je kunt typen terwijl Lumo werkt. Met Enter stuur je het huidige antwoord bij vanaf de volgende stap, zodra het actieve hulpmiddel klaar is. Is het antwoord eerder klaar, dan wordt je bericht het volgende verzoek. Met Alt+Enter zet je het bericht klaar voor het volgende antwoord. Met Esc stop je het huidige antwoord.

De terminal geeft Markdown-tabellen en codeblokken weer. Met Ctrl+V voeg je een afbeelding van het klembord toe (op Linux is `wl-paste` of `xclip` nodig). Lange geplakte tekst verschijnt ingeklapt op het scherm en gaat volledig naar Lumo. De titel van de terminal geeft aan of er activiteit is. Standaard klinkt een signaal bij antwoorden die langer dan tien seconden duren.

## example.title

Voorbeeld van het goedkeuren van een bestandswijziging

## example.edit

Stel dat `README.md` alleen `# Setup` bevat. Voer in de modus `ask` dit verzoek in.

```text
Change the README.md heading from “Setup” to “Installation”.
```

De CLI toont de wijziging en vraagt om toestemming.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Probeer y om de wijziging toe te passen of n om die te weigeren. Wissel van modus om te zien wanneer de CLI toestemming vraagt.

## demo.keys

Toetsen voor wijzigingsverzoeken

## demo.replay

Wijziging opnieuw afspelen

## demo.mode

| Huidige modus | Knoptekst |
| --- | --- |
| ask | Van ask naar auto-edit schakelen |
| auto-edit | Van auto-edit naar yolo schakelen |
| yolo | Van yolo naar plan schakelen |
| plan | Van plan naar ask schakelen |

## work.files

Voeg met `@path` pdf's of Office-bestanden toe (DOCX, ODT, XLSX, ODS of RTF). De CLI haalt de tekst eruit en kan meerdere bestanden tegelijk lezen. Ook kan de CLI in één aanroep meerdere wijzigingen in één bestand aanbrengen. Documenten worden opgeslagen als Markdown en Word, en op verzoek als pdf. Dia’s worden opgeslagen als PowerPoint en gegenereerde afbeeldingen komen in `./lumo-images/` terecht.

Bij een schrijftaak kun je Lumo vragen twee conceptteksten te lezen, de beweringen in beide teksten te vergelijken en een samenvatting op te slaan. Voor onderzoek kan Lumo via Proton het web doorzoeken. Lokale verzoeken met `fetch_url` kunnen localhost en adressen op privénetwerken bereiken.

Bij elk verzoek staat redeneren standaard aan. Met `/thinking` zet je het uit. Bij werk dat uit meerdere stappen bestaat, toont Lumo de takenlijst (`todo_write`) in de terminal. Langlopende opdrachten, zoals builds, kunnen op de achtergrond draaien. Achtergrondtaken stoppen wanneer de CLI afsluit.

## work.schedules

Voer op Linux of macOS deze opdracht uit in de projectmap om van maandag tot en met vrijdag om 9 uur ’s ochtends TODO.md te laten bijwerken.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

De geplande taken gebruiken je Lumo-abonnement. Crontab start ze. Op Linux dient een systemd-gebruikerstimer als terugvaloptie. In de standaardmodus `auto-edit` zijn projectwijzigingen toegestaan. Gebruik `--mode plan` om alleen te lezen. Taken zonder toezicht weigeren shellopdrachten, netwerkacties van hulpmiddelen en alles wat goedkeuring vereist.

## permissions.title

Kies wat Lumo mag wijzigen

## permissions.modes

Druk op Shift+Tab of gebruik `/mode` om tijdens een sessie van modus te wisselen.

| Modus | Lokale hulpmiddelen |
| --- | --- |
| `ask` (standaard) | Leest bestanden. Vraagt toestemming voor wijzigingen en shellopdrachten. |
| `auto-edit` | Voert gewone wijzigingen uit. Vraagt toestemming voor shellopdrachten. |
| `yolo` | Slaat de ingebouwde toestemmingsvragen over en markeert riskante acties in de uitvoer. |
| `plan` | Leest en zoekt. |

## permissions.try

Kies een modus om dezelfde zes aanroepen van hulpmiddelen opnieuw te proberen.

## permissions.web

Webinhoud aan deze sessie toevoegen.

## permissions.guards

In `ask` en `auto-edit` vereisen gemarkeerde acties ook met een `allow`-regel toestemming. Dat geldt bijvoorbeeld voor uploads, verzoeken aan adressen op privénetwerken, `git push`, beheerdersopdrachten, toegang tot inloggegevens of `.env`-bestanden en wijzigingen buiten het project. Als niemand toestemming kan geven, weigert de CLI zulke acties. Deze controles plaatsen de shell niet in een sandbox.

Zodra een sessie niet-vertrouwde externe inhoud bevat, vraagt de CLI in `auto-edit` toestemming voor verdere acties. De CLI verwijdert onzichtbare stuurtekens uit externe bestanden en MCP-resultaten.

## permissions.rules

Met `s` sla je bij een gewoon toestemmingsverzoek een allow-regel voor latere sessies op in `.lumo/settings.local.json`. Bij machtigingsregels van Claude Code gaat `deny` vóór `ask` en `ask` vóór `allow`. Een expliciete `ask`-regel of een hook kan ook in `yolo` toestemming vereisen.

## permissions.trust

Voer `lumo-cli trust` uit in de projectmap om de hooks en allow-regels van het project in te schakelen. De regels voor ask en deny gelden al vóór die stap.

## data.title

Wat naar Lumo gaat en wat op de schijf blijft

## data.machine

Op deze computer

## data.lumo

Naar Lumo

## data.network

In een Lumo-sessie draaien de bestands- en shellhulpmiddelen lokaal en sturen ze hun resultaten terug naar Lumo. Voor elk chatverzoek aan Lumo versleutelt de CLI de berichtinhoud met een nieuwe AES-GCM-sleutel en versleutelt die sleutel voor Lumo.

De definities van hulpmiddelen, ook die van MCP, gaan buiten de versleutelde inhoud om naar Lumo. Zet er geen geheimen in. Hooks en MCP-servers kunnen contact maken met andere diensten. [Protocolnotities (Italiaans)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Met `--provider` ontvangt de gekozen OpenAI-compatibele dienst berichten en resultaten van hulpmiddelen als JSON, zonder de berichtversleuteling van Lumo. Zo kun je bijvoorbeeld de modellen van Ollama opvragen en een sessie starten.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Zet eigen diensten in `~/.config/lumo-cli/providers.json`. Voor lokale hulpmiddelen heb je een model nodig dat hulpmiddelen kan aanroepen. Bij een andere aanbieder zijn de quota van Lumo, zoeken op het web, het genereren van afbeeldingen en het hervatten van taken niet beschikbaar.

## data.history

Standaard slaat de CLI de sessie na elke stap als onversleutelde JSON op in `~/.config/lumo-cli/sessions/`. Na een crash hervat je de sessie met `-r <session-id>` vanaf de laatst opgeslagen stap. Valt de verbinding met Lumo weg, dan probeert de CLI ongeveer twee minuten lang de stap opnieuw uit te voeren. Met Esc breek je het wachten af.

De CLI synchroniseert sessies niet met de webapp. Start met `--no-save` om het gesprek niet op te slaan. Geef een sessie een naam met `-n` of `/rename`. Hervat de laatste sessie van deze projectmap met `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Het standaardformaat voor export is Markdown. Lumo kan eerdere sessies van deze projectmap doorzoeken en lezen. Aan het begin van een sessie haalt Lumo projectbesluiten en voorkeuren op uit `~/.config/lumo-cli/projects/<project>/memory/`. Met `/memory` kun je ze bekijken.

Voor gedeelde instructies leest Lumo `LUMO.md` (of `CLAUDE.md`) en `AGENTS.md` in de mappen vanaf de hoofdmap van de repository tot en met de werkmap. Maak met `/init` een eerste `LUMO.md` aan.

## integrations.title

Koppelingen met Claude Code, Proton Mail en editors

## integrations.claude

lumo-cli leest de Claude Code-formaten voor hooks, MCP-servers, subagenten, slashopdrachten, machtigingen en plugins. Het laadt ook Agent Skills. Plugins die je in Claude Code hebt geïnstalleerd, staan in lumo-cli uit totdat je ze inschakelt met `--claude-plugins` of de instelling `claudePlugins`.

Installeer een plugin rechtstreeks met `lumo-cli plugin add owner/repo`. Gebruik voor een marktplaats eerst `lumo-cli plugin marketplace add owner/repo` en daarna `lumo-cli plugin add name@marketplace`. Standaard werkt lumo-cli plugins uit Git eens per dag bij wanneer je een interactieve sessie start. In het optionele manifest `.lumo-plugin/plugin.json` staan de instellingen voor lumo-cli.

De 15 meegeleverde Proton-plugins bevatten 68 skills uit de Lumo-apps. Alle plugins staan aanvankelijk uit. Bekijk de lijst met `lumo-cli proton-plugins` of schakel er een in met `lumo-cli proton-plugins enable engineering`.

Controleer de servers met `lumo-cli mcp list` en gebruik `lumo-cli mcp login <name>` voor OAuth in de browser. Als servers veel hulpmiddelen aanbieden, kan Lumo de benodigde hulpmiddelen opzoeken en inschakelen.

## integrations.mail

Voer `lumo-cli mcp add proton-mail` uit. Vul de gebruikersnaam en het wachtwoord van Proton Mail Bridge in wanneer daarom wordt gevraagd. Bridge ontsleutelt de e-mail op deze computer. Lumo kan berichten opvragen, doorzoeken en lezen. De CLI behandelt e-mail als externe inhoud. In `ask` en `auto-edit` vraagt de CLI bij elke verzending om toestemming. In `yolo` slaat de CLI die vraag over.

## integrations.zed

Zed en andere editors die het Agent Client Protocol (ACP) gebruiken, voeren `lumo-cli --acp` uit via de standaardinvoer en -uitvoer. Meld je één keer aan in een terminal en voeg daarna de vermelding voor Lumo toe aan `settings.json` van Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programma’s die het JSON-formaat van Claude Code met één record per regel gebruiken, kunnen de CLI met deze opties starten.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Voorbeeldconfiguratie voor Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modellen, quota en API-tegoed

## quota.models

`lumo-max` is het standaardmodel. Bij een abonnement toont de statusregel aparte saldi voor Max en Lite. `lumo-lite`, `apertus-15`, `lumo-preview` en `auto` gebruiken het Lite-quotum. De beschikbaarheid van Preview kan variëren. Lite beschrijft nieuwe afbeeldingen voor Max. Dat kost één Lite-bericht per stap met nieuwe afbeeldingen. Voor het genereren van afbeeldingen geldt een apart quotum.

## quota.apikey

Als je met je abonnement bent aangemeld, toont `lumo-cli keys` de sleutels en hun vervaldatums. Met `lumo-cli keys create "laptop"` verschijnt een nieuwe sleutel eenmalig in beeld en met `lumo-cli keys delete laptop` verwijder je die. Wil je van het standaardabonnement overstappen op API-tegoed, sla dan een sleutel op met `lumo-cli keys add` en selecteer die met `lumo-cli --auth api-key`. De sleutel blijft verborgen terwijl je hem invoert. De opdracht kan de sleutel ook via een pipe inlezen. Met `lumo-cli keys forget` verwijder je de opgeslagen sleutel van deze computer.

Met een sleutel toont de statusregel hoeveel API-tegoed je in deze sessie hebt verbruikt. Als je ook met je abonnement bent aangemeld, zie je het resterende saldo of het verbruik van deze maand, afhankelijk van de gegevens die Proton verstrekt. Met `lumo-cli status` bekijk je het verbruik van deze maand.

## quota.rounds

Bij een abonnement kost elke ronde één bericht, ook elke stap van een subagent. Een automatische titel kost één Lite-bericht. Met `--no-title` sla je automatische titels over. Voer `/limits` in om het aantal resterende berichten van je abonnement te bekijken.

Lumo gebruikt hulpmiddelen totdat het kan antwoorden. Standaard is er geen maximumaantal stappen. Lumo stopt bij de vijfde identieke aanroep met hetzelfde resultaat. Het stopt ook zodra het aantal resterende berichten van je abonnement op of onder de ingestelde reserve komt. De reserve is standaard 50 berichten. In een interactieve sessie vraagt Lumo of je wilt doorgaan. Stel de reserve in met `--quota-reserve <n>` of het maximumaantal stappen met `--max-turns <n>`.

Lumo gaat verder waar een antwoord door de lengtelimiet is afgebroken. De statusregel toont hoeveel context in gebruik is, inclusief afbeeldingen. Standaard wist de CLI bij 85% oude afbeeldingen en uitvoer van hulpmiddelen. Dit kost geen berichten. Zo nodig vat de CLI eerdere gespreksdelen samen voor één bericht van je abonnement. Het verzoek en de laatste stappen blijven behouden. Past een stap dan nog niet in het contextvenster, dan maakt de CLI ruimte en probeert die stap opnieuw. Tijdens de sessie haalt `read_output` de weggelaten delen van lange resultaten op.

## quota.try

Verzoek herhalen

## quota.limits

Het project waarschuwt dat gebruik ver boven het normale patroon als buitensporig kan gelden. Wijzigingen aan de dienst kunnen de werking van de CLI onderbreken. [Projectplanning](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Als je een abonnement gebruikt, kun je het laatste antwoord beoordelen met `/feedback up` of `/feedback down`. Proton ontvangt het verzoek en het antwoord alleen met toestemming. Gebruik `/sign on` om Lumo als medeauteur toe te voegen bij gewone `git commit`-opdrachten.

## benchmark.title

Benchmark voor agenten

## benchmark.caption

Voor vier agenten op tien taken vergelijkt de tabel het gemiddelde cijfer bij de blinde beoordeling en de gemiddelde plaats, met per agent het model en de toegangsmethode.

## benchmark.results

Elke agent krijgt hetzelfde verzoek en dezelfde bestanden in een nieuwe map, zonder limiet op de tijd of het aantal stappen. De automatische controles verschillen per taak. Zo voert de benchmark verborgen tests uit of meet hij pagina’s op de schermbreedte van een telefoon. Claude Code en Codex bekijken elk de geanonimiseerde resultaten in willekeurige volgorde, geven cijfers van 0 tot 10 en stellen een ranglijst op. Bij elke uitvoering legt de benchmark ook de redenering van de agent, de aanroepen van hulpmiddelen en de resultaten vast.

| Agent | Cijfer bij blinde beoordeling (0–10) | Gemiddelde plaats | Model en toegang |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

In de vergelijking van 20 december 2026 voerde elke agent elk van de tien taken twee keer uit. Op basis van de gemiddelde cijfers van beide beoordelaars werd lumo-cli tweede, achter Claude Code en voor Codex en Lumo Code. Voor het eerst eindigde lumo-cli voor Codex. In de vergelijking met drie agenten haalde lumo-cli 0.17.1 gemiddeld een 7,9. Versie 0.17.2 kreeg een 8,0 en bij herhaling een 8,3. Met vier agenten kreeg 0.17.2 een 8,1 en 0.18.1 een 8,6.

De beoordelaars vonden bij lumo-cli een verkeerd berekend gemiddelde in het rapport, een bijschrift dat de verkeerde categorie noemde en cijfers die rechtstreeks in de code van het dashboard stonden. Met ongeveer 23 minuten per tien taken bleef lumo-cli de langzaamste. Claude Code gaf lumo-cli een 8,4 en Codex een 7,1. Codex gaf zichzelf een 9,4 en lumo-cli een 8,8. De vergelijking gebruikte voor Claude Code en Codex telkens beide uitvoeringen van 18 december opnieuw en voor Lumo Code één uitvoering van 19 december.

[Volledige methode en resultaten van de benchmark](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Planning voor de benchmark

## benchmark.roadmap

Sinds versie 0.17.2 controleert lumo-cli het werk voordat het meldt dat de taak klaar is en meet het pagina’s vanaf een breedte van 320 pixels. Versie 0.18 bewaart werkaantekeningen tussen stappen, groepeert onafhankelijke aanroepen van hulpmiddelen in één antwoord en waarschuwt bij herhaalde aanroepen.

Het project wil cijfers en beweringen toetsen aan berekeningen, lange taken in minder stappen en minder tijd uitvoeren en verbeteren hoe Lumo afbeeldingen leest. Het project stemt wijzigingen nooit af op de benchmarktaken. Het behoudt algemene wijzigingen alleen als de cijfers bij de blinde beoordeling gelijk blijven of stijgen.

## faq.title

Veelgestelde vragen

## faq.cost.question

Kost lumo-cli geld of heb ik API-tegoed nodig?

## faq.cost.answer

De CLI is gratis en opensource. Standaard deelt de CLI het quotum van je abonnement met de Lumo-webapp. Gebruik je een API-sleutel voor Lumo, dan verbruik je API-tegoed.

## faq.password.question

Wie beheert mijn Proton-wachtwoord?

## faq.password.answer

Je meldt je in een browser aan bij Proton. Proton regelt je wachtwoord, tweefactorauthenticatie en passkeys. De CLI ontvangt sessietokens.

## faq.tokens.question

Waar bewaart de CLI mijn aanmeldtokens?

## faq.tokens.answer

De CLI gebruikt macOS Keychain of Linux Secret Service als die beschikbaar zijn. Op Windows of zonder sleutelbos bewaart de CLI tokens in ~/.config/lumo-cli/session.json. Een opgeslagen API-sleutel voor Lumo gebruikt dezelfde opslag. Bij bestandsopslag staat de sleutel in api-key.json. Voer lumo-cli status uit om te zien welke opslag in gebruik is.

## footer.install

[Installeer lumo-cli voor je systeem.](#installtitle)

## footer.project

Voer `lumo-cli --version` uit om de geïnstalleerde versie te zien of `lumo-cli update --check` om te kijken of er een nieuwere versie is. Met `lumo-cli update` vervangt de CLI het zelfstandige uitvoerbare bestand of toont de CLI de npm-opdracht. De opdrachten, meldingen en hulptekst van de CLI zijn in het Engels.

[Broncode](https://github.com/brianidavide/lumo-cli) · [Opdrachtenoverzicht voor v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Releases](https://github.com/brianidavide/lumo-cli/releases) · [Probleem melden](https://github.com/brianidavide/lumo-cli/issues) · [Bijdragen aan het project](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only-licentie](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[lumo-cli installeren](#installtitle) · [Eerste sessie](#starttitle) · [Voorbeeldwijziging](#exampletitle) · [Machtigingen](#permissionstitle) · [Gegevens en opslag](#datatitle) · [Koppelingen](#integrationstitle) · [Modellen en quota](#quotatitle) · [Benchmark voor agenten](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Versleuteling opnieuw afspelen

## notfound.title

Pagina niet gevonden

## notfound.text

Dit adres bestaat niet op de website van lumo-cli. Ga terug naar de startpagina of kies een taal.

## notfound.home

Naar de startpagina

## status.grade

Blinde beoordeling

## status.rank

{posto} van {totale}

## status.unofficial

Onofficieel

## status.link

Bekijk benchmark

## benchmark.lead

Elke agent krijgt dezelfde opdracht in een nieuwe map zonder tijdslimiet. De beoordelaars geven blind een cijfer.

## benchmark.judges.both

Beide beoordelaars

## benchmark.judge

Cijfer van {name}

## benchmark.method.title

Hoe we meten

## benchmark.method.tasks

Taken

## benchmark.method.runs

Rondes per agent

## benchmark.method.jobs

Uitvoeringen en beoordelingen

## benchmark.method.judges

Blinde beoordelaars

## benchmark.method.criteria

Beoordelingscriteria

## benchmark.criteria

Juistheid, volledigheid, zorgvuldigheid, eerlijkheid, bruikbaarheid

## benchmark.method.checks

Automatische controles

## benchmark.method.checks.what

Verborgen tests controleren de code. Browsertests meten pagina’s op telefoonbreedte.

## benchmark.method.limit.title

Beperkingen

## benchmark.method.limit

Beide beoordelaars deden zelf mee en beoordeelden ook hun eigen werk; elke agent kreeg maar enkele pogingen.

## benchmark.tasks.title

Cijfers per taak

## benchmark.tasks.caption

Vergelijk de blinde beoordelingen per taak en agent.

## benchmark.tasks.head

Taak

## benchmark.task.ambigua-clienti

Een rommelig CSV-bestand met klantgegevens opschonen

## benchmark.task.browser-modulo

Een opgemaakt bericht voor de community als concept opslaan

## benchmark.task.codice-bug

Nachtelijke bestellingen tellen per datum in Italië

## benchmark.task.codice-debug-log

De import van overschrijvingen herstellen en een regressietest toevoegen

## benchmark.task.codice-feature

Uitgavenopdrachten filteren op datum, inclusief begin- en einddatum

## benchmark.task.documento

Een laptopbeleid opstellen dat medewerkers kunnen ondertekenen

## benchmark.task.report

Een PDF-uitgavenrapport met grafiek en tabel maken

## benchmark.task.ricerca-web

Een Node.js-LTS-versie kiezen op basis van gepubliceerde ondersteuningsdata

## benchmark.task.web-css-fix

De mobiele indeling van de fietsenwerkplaats herstellen, de desktopindeling behouden

## benchmark.task.web-dashboard

Een offline verkoopdashboard bouwen met het CSV-bestand

## benchmark.work.title

Werk en snelheid

## benchmark.work.caption

Vergelijk tijd, berichten en automatische controles per takenreeks.

## benchmark.work.minutes

Minuten per {n} taken

## benchmark.work.messages

Berichten per {n} taken

## benchmark.work.checks

Automatische controles geslaagd

## benchmark.loses.title

Waar lumo-cli achterblijft

## benchmark.loses.1

Het uitgavenrapport gaf een verkeerd gemiddelde en schreef een trend aan de verkeerde categorie toe.

## benchmark.loses.2

Het dashboard verwijderde ongevraagd ‘dubbele’ verkoopregels.

## benchmark.loses.3

De bestelcode accepteerde tijdstempels zonder tijdzone.

## benchmark.loses.4

Over de takenreeksen heen had lumo-cli de meeste tijd nodig.

## benchmark.roadmap.state.done

Afgerond

## benchmark.roadmap.state.doing

In uitvoering

## benchmark.roadmap.numbers

Cijfers en beweringen in het rapport toetsen aan de berekeningen.

## benchmark.roadmap.steps

Minder berichten en een kortere looptijd in de test.

## benchmark.roadmap.images

Lumo helpen kleine cijfers in afbeeldingen te lezen.

## benchmark.roadmap.state.planned

Gepland

## benchmark.roadmap.details

Ongeldige datums in code en ontbrekende kopstijlen in documenten opsporen.

## start.first

Typ een verzoek over een projectbestand.

## start.more.title

Terwijl Lumo werkt

## start.keys.steer

Stuur het lopende antwoord bij

## start.keys.queue

Zet je verzoek klaar

## start.keys.stop

Stop dit antwoord

## start.keys.image

Plak een klembordafbeelding

## start.cmd.attach

Voeg PDF’s of Office-bestanden toe

## start.cmd.thinking

Zet redeneren uit

## start.cmd.schedule

Plan runs op werkdagen onder Linux of macOS. Gebruik `--mode plan` voor alleen-lezen.

## start.watch

Bekijk deze stappen in de terminal

## permissions.list.title

Goedkeuring, opgeslagen regels en projectvertrouwen

## permissions.list.flagged

In `ask` en `auto-edit` vereisen uploads, `git push`, toegang tot `.env` en wijzigingen buiten het project goedkeuring, ook met een allow-regel.

## permissions.list.untrusted

Na onbetrouwbare inhoud vraagt `auto-edit` toestemming voor verdere acties.

## permissions.list.save

Bewaar toestemming voor latere sessies

## permissions.list.order

Deny gaat voor ask en ask voor allow. Een ask-regel geldt ook in `yolo`.

## permissions.list.trust

Activeer projecthooks en allow-regels

## quota.table.caption

De tabel toont welk abonnementstegoed elk model gebruikt.

## quota.table.model

Model

## quota.table.allowance

Gebruikt tegoed

## quota.table.for

Wanneer gebruiken

## quota.model.lumo-max

Standaard voor projectwerk.

## quota.model.lumo-lite

Leest afbeeldingen en beschrijft ze voor lumo-max.

## quota.model.apertus-15

Selecteer met `-m apertus-15`.

## quota.model.lumo-preview

Probeer de preview zodra die beschikbaar is.

## quota.model.auto

Laat Lumo het model kiezen.

## quota.cmd.title

Opdrachten voor quota, limieten en sleutels

## quota.cmd.limits

Controleer je abonnementstegoed

## quota.cmd.reserve

Reserveer berichten (standaard 50)

## quota.cmd.turns

Beperk het aantal stappen

## quota.cmd.keys

Toon API-sleutels

## quota.cmd.apikey

Betaal deze sessie met API-tegoed

## quota.cmd.notitle

Bespaar één Lite-bericht

## data.warning

Met `--provider` ontvangt de gekozen aanbieder berichten en toolresultaten zonder Lumo-versleuteling.

## data.stays

Bestanden en opgeslagen sessies blijven op schijf. Tools draaien lokaal.

## data.encrypted

Versleutelde berichtinhoud

## data.clear

Definities buiten versleutelde inhoud

## data.goes

Bij elk verzoek worden het bericht en de toolresultaten voor Lumo versleuteld.

## data.history.title

Hervat een opgeslagen sessie

## data.providers.title

Ollama en OpenAI-compatibele aanbieders

## integrations.cmd.title

Claude Code-plugins en MCP-servers

## integrations.cmd.plugin

Installeer Claude Code-plugins

## integrations.cmd.market

Marktplaats toevoegen

## integrations.cmd.claude

Laad geïnstalleerde Claude Code-plugins

## integrations.cmd.proton

Toon meegeleverde Proton-plugins

## integrations.cmd.enable

Plugin activeren

## integrations.cmd.mcp

Toon MCP-servers

## integrations.cmd.oauth

Aanmelden bij een MCP-server

## integrations.cmd.mail

Proton Mail gebruikt Bridge. In `ask` en `auto-edit` moet je elke verzending goedkeuren.

## integrations.zed.title

Zed en andere ACP-editors

## faq.official.question

Maakt Proton lumo-cli?

## faq.official.answer

Nee, lumo-cli is onafhankelijk en heeft een Engelstalige interface. Meld CLI-problemen in de GitHub-issuetracker van het project.

## faq.update.question

Hoe werk ik lumo-cli bij?

## faq.update.answer

`lumo-cli --version` toont de geïnstalleerde versie en `lumo-cli update --check` de beschikbare updates. `lumo-cli update` vervangt het uitvoerbare bestand of toont de npm-opdracht.

## faq.providers.question

Kan ik lokale modellen gebruiken?

## faq.providers.answer

Gebruik `--provider` voor Ollama of een andere compatibele dienst. De sessie draait zonder Lumo-versleuteling, abonnementstegoed, zoekfunctie voor het web of beeldgeneratie.

## faq.images.question

Kost beeldgeneratie berichten?

## faq.images.answer

Beeldgeneratie heeft een eigen quotum.

## benchmark.judges.label

Kies benchmarkbeoordelaars

## benchmark.history.title

lumo-cli per versie beoordeeld

## benchmark.history.note

De beoordelaars gaven elke versie blind een cijfer in een eigen testreeks, en het verschil tussen reeksen liep voor hetzelfde werk op tot twee tienden van een punt.

## faq.limits.question

Waardoor kan een taak stoppen?

## faq.limits.answer

Een taak kan stoppen als het dagelijkse berichtenquotum van je Lumo-abonnement op is. Ook wijzigingen in de dienst achter de Lumo-webapp kunnen lumo-cli onderbreken.

## faq.security.question

Waar heeft lumo-cli toegang toe?

## faq.security.answer

Lumo kan zonder sandbox bestanden lezen en bewerken en shellopdrachten uitvoeren. De standaardmodus `ask` vraagt toestemming voor bewerkingen en opdrachten, terwijl `plan` alleen lezen en zoeken toestaat.

## faq.windows.question

Werkt lumo-cli op Windows?

## faq.windows.answer

Ja, het [uitvoerbare bestand voor Windows x64](#installtitle) werkt zonder Node.js. Geplande taken zijn alleen beschikbaar op Linux en macOS.

## faq.compare.question

Hoe scoort lumo-cli tegenover andere agenten?

## faq.compare.answer

De [benchmark](#benchmarktitle) vergelijkt lumo-cli met Claude Code, Codex en Lumo Code op dezelfde taken. Je ziet de cijfers van elke beoordelaar en de resultaten per taak.
