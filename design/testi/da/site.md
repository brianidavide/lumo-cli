## hero.title

lumo-cli, en uofficiel terminalagent til Proton Lumo

## hero.lead

lumo-cli er et uafhængigt projekt uden tilknytning til Proton. Læs og rediger projektfiler, søg i kode og kør kommandoer med dit Lumo-abonnement eller en API-nøgle til Lumo. Vejledningen gælder v0.12.0.

## hero.install

[Installer til Linux, macOS eller Windows](#installtitle)

## a11y.skip

Gå til indhold

## nav.label

Sidens afsnit

## nav.menu

Afsnit

## nav.sections

[Første session](#starttitle) · [Tilladelser](#permissionstitle) · [Data og lagring](#datatitle) · [Spørgsmål og svar](#faqtitle)

## nav.language

Sidens sprog

## nav.current

Dansk

## lang.unavailable

Afventer oversættelse

## copy.button

Kopiér til udklipsholderen

## copy.done

Kopieret til udklipsholderen

## copy.failed

Kopieringen mislykkedes. Markér teksten, og kopiér den manuelt.

## install.title

Installer lumo-cli

## install.tabs

npm · Arkiv · Kildekode

## install.npm

Installer den udgivne npm-pakke med Node.js 22 eller nyere.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Hvis du vil installere uden Node.js, kan du [hente arkivet med v0.12.0 til dit system](https://github.com/brianidavide/lumo-cli/releases/latest).

| System | Arkivnavnets endelse |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Pak arkivet ud. Læg `lumo-cli` (`lumo-cli.exe` på Windows) i en mappe i din PATH. Hvis macOS blokerer første gang, du starter programmet, skal du køre følgende i mappen med den eksekverbare fil.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Byg denne version fra kildekoden med Node.js 22 eller nyere.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Log ind, og start en session i projektet

## start.login

Log ind fra din projektmappe.

```sh
lumo-cli login
```

Åbn linket på en valgfri enhed. Vend tilbage til terminalen, når du er logget ind. Hvis tidsfristen på ti minutter udløber, skal du køre kommandoen igen.

## start.run

Se de tilgængelige modeller. Hvis du bruger et Lumo-abonnement, kan du også se, hvor mange beskeder du har tilbage. Start derefter en session.

```sh
lumo-cli status
lumo-cli
```

Du kan skrive, mens Lumo arbejder. Tryk på Enter, så tager Lumo din besked med i næste trin af det igangværende svar. Hvis et værktøj kører, venter Lumo, til det er færdigt. Når Lumo at afslutte svaret inden da, bliver din besked den næste instruktion. Alt+Enter sætter beskeden i kø til næste svar. Esc afbryder det igangværende svar.

Terminalen viser Markdown-tabeller og kodeblokke. Ctrl+V vedhæfter et billede fra udklipsholderen (Linux kræver `wl-paste` eller `xclip`). Når du indsætter en lang tekst, vises den sammenfoldet, men Lumo modtager hele teksten. Terminalens titel viser, når der er aktivitet. Terminalen giver som standard lyd, hvis et svar tager mere end ti sekunder.

## example.title

Eksempel på godkendelse af en filændring

## example.edit

Antag, at `README.md` kun indeholder `# Setup`. Skriv følgende i tilstanden `ask`.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI'en viser ændringen og beder om tilladelse.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Tryk på y for at godkende ændringen eller n for at afvise den. Skift tilstand for at se, hvornår CLI'en spørger.

## demo.keys

Taster til godkendelse af filændringer

## demo.replay

Afspil ændringen igen

## demo.mode

| Aktuel tilstand | Knaptekst |
| --- | --- |
| ask | Skift fra ask til auto-edit |
| auto-edit | Skift fra auto-edit til yolo |
| yolo | Skift fra yolo til plan |
| plan | Skift fra plan til ask |

## work.files

Vedhæft PDF- eller Office-filer (DOCX, ODT, XLSX, ODS eller RTF) med `@path`. CLI'en udtrækker teksten og kan læse flere filer på én gang. Den kan foretage flere ændringer i en fil med ét kald. Dokumenter gemmes i Markdown- og Word-format og efter anmodning som PDF. Præsentationer gemmes i PowerPoint-format og genererede billeder i `./lumo-images/`.

Når du arbejder med en tekst, kan du bede Lumo læse to udkast, sammenligne deres påstande og gemme et resumé. Til research kan Lumo søge på nettet via Proton. Lokale kald til `fetch_url` kan nå localhost og private netværksadresser.

Lumo ræsonnerer som standard ved hver forespørgsel. Slå funktionen fra med `/thinking`. Ved opgaver med flere trin viser Lumo sin opgaveliste (`todo_write`) i terminalen. Langvarige kommandoer, for eksempel byggekommandoer, kan køre i baggrunden. Baggrundsjob stopper, når CLI'en afsluttes.

## work.schedules

Kør følgende fra projektmappen på Linux eller macOS for at bede Lumo om at opdatere TODO.md klokken 9 på hverdage.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Kørslerne bruger dit Lumo-abonnement. Crontab starter dem, med en systemd-brugertimer som reserve på Linux. Standardtilstanden `auto-edit` tillader ændringer i projektet. Brug `--mode plan`, hvis opgaven kun kræver læseadgang. Uovervågede kørsler afviser shellkommandoer, netværkshandlinger via værktøjer og alt, der kræver godkendelse.

## permissions.title

Vælg, hvad Lumo må ændre

## permissions.modes

Tryk på Shift+Tab, eller brug `/mode` for at skifte tilstand under en session.

| Tilstand | Lokale værktøjer |
| --- | --- |
| `ask` (standard) | Læser filer. Spørger før ændringer og shellkommandoer. |
| `auto-edit` | Foretager almindelige ændringer. Spørger før shellkommandoer. |
| `yolo` | Springer de indbyggede spørgsmål om godkendelse over og markerer risikable handlinger i outputtet. |
| `plan` | Læser og søger. |

## permissions.try

Vælg en tilstand for at prøve de samme seks værktøjskald igen.

## permissions.web

Føj webindhold til denne session.

## permissions.guards

I `ask` og `auto-edit` kræver markerede handlinger godkendelse, selv med en `allow`-regel. Det gælder blandt andet upload, kald til private adresser, `git push`, administratorkommandoer, adgang til loginoplysninger eller `.env`-filer og ændringer uden for projektet. Hvis ingen kan godkende handlingerne, afviser CLI'en dem. Disse kontroller isolerer ikke shellen.

Når en session har modtaget eksternt indhold fra en kilde, der ikke er tillid til, spørger `auto-edit` før yderligere handlinger. CLI'en fjerner usynlige kontroltegn fra eksterne filer og MCP-resultater.

## permissions.rules

Når CLI'en beder om en almindelig godkendelse, gemmer `s` en tilladelsesregel i `.lumo/settings.local.json` til senere sessioner. I Claude Codes tilladelsesregler går `deny` forud for `ask`, og `ask` går forud for `allow`. En udtrykkelig `ask`-regel eller en hook kan kræve godkendelse selv i `yolo`.

## permissions.trust

Kør `lumo-cli trust` i projektmappen for at aktivere projektets hooks og regler for tilladelse. Projektets regler om at spørge og afvise gælder allerede inden da.

## data.title

Hvad sendes til Lumo, og hvad bliver på disken?

## data.machine

På denne computer

## data.lumo

Sendes til Lumo

## data.network

I en Lumo-session kører fil- og shellværktøjer lokalt og sender resultaterne til Lumo. For hver chattanmodning til Lumo krypterer CLI'en beskedindholdet med en ny AES-GCM-nøgle og krypterer derefter nøglen til Lumo.

Værktøjsdefinitioner, herunder MCP-definitioner, sendes uden for det krypterede indhold. Undlad at skrive hemmeligheder i dem. Hooks og MCP-servere kan kontakte andre tjenester. [Protokolnoter (på italiensk)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Med `--provider` modtager den valgte OpenAI-kompatible tjeneste beskeder og værktøjsresultater som JSON uden Lumos beskedkryptering. Du kan for eksempel få vist Ollamas modeller og starte en session.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Tilføj egne tjenester i `~/.config/lumo-cli/providers.json`. Lokale værktøjer kræver en model, der understøtter værktøjskald. Hos en anden udbyder har du ikke adgang til Lumos kvoter, websøgning, billedgenerering eller jobs, der kan genoptages.

## data.history

Som standard gemmer CLI'en sessionen som ukrypteret JSON i `~/.config/lumo-cli/sessions/` efter hvert trin. Efter et nedbrud kan du fortsætte fra det senest gemte trin med `-r <session-id>`. Hvis forbindelsen til Lumo afbrydes, forsøger CLI'en at udføre trinnet igen i cirka to minutter. Tryk på Esc for at afbryde ventetiden.

Sessionerne synkroniseres ikke med webappen. Start med `--no-save` for at undlade at gemme samtalen. Giv en session et navn med `-n` eller `/rename`. Genoptag mappens seneste session med `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Standardformatet ved eksport er Markdown. Lumo kan søge i og læse tidligere sessioner fra denne mappe. Når sessionen starter, henter Lumo projektets beslutninger og præferencer fra `~/.config/lumo-cli/projects/<project>/memory/`. Se dem med `/memory`.

Lumo læser fælles instruktioner i `LUMO.md` (eller `CLAUDE.md`) og `AGENTS.md` fra roden af repositoriet ned til arbejdsmappen. Kør `/init` for at oprette den første `LUMO.md`.

## integrations.title

Claude Code, Proton Mail og integration med kodeeditorer

## integrations.claude

lumo-cli læser Claude Codes formater for hooks, MCP-servere, underagenter, skråstregskommandoer, tilladelser og plugins. Det indlæser også Agent Skills. Plugins, der er installeret i Claude Code, er deaktiveret i lumo-cli, medmindre du aktiverer dem med `--claude-plugins` eller indstillingen `claudePlugins`.

Installér et plugin direkte med `lumo-cli plugin add owner/repo`. For at installere fra en markedsplads skal du først køre `lumo-cli plugin marketplace add owner/repo` og derefter `lumo-cli plugin add name@marketplace`. Som standard opdateres plugins fra Git én gang om dagen ved starten af en interaktiv session. Manifestfilen `.lumo-plugin/plugin.json` er valgfri og indeholder indstillinger for lumo-cli.

De 15 medfølgende plugins fra Proton indeholder 68 færdigheder fra Lumo-appene. Alle plugins er deaktiveret fra start. Se listen med `lumo-cli proton-plugins`, eller aktivér et plugin med `lumo-cli proton-plugins enable engineering`.

Brug `lumo-cli mcp list` til at kontrollere serverne og `lumo-cli mcp login <name>` til OAuth-login i browseren. Når serverne stiller mange værktøjer til rådighed, kan Lumo finde og aktivere dem efter behov.

## integrations.mail

Kør `lumo-cli mcp add proton-mail`. Angiv brugernavnet og adgangskoden fra Proton Mail Bridge, når du bliver bedt om det. Bridge dekrypterer e-mail på denne computer. Lumo kan vise en liste over beskeder, søge i dem og læse dem. CLI'en behandler e-mail som eksternt indhold. I `ask` og `auto-edit` beder CLI'en om godkendelse, hver gang den skal sende en besked. I `yolo` springer den det spørgsmål over.

## integrations.zed

Zed og andre editorer med Agent Client Protocol (ACP) kører `lumo-cli --acp` via standardinput og -output. Log ind én gang i en terminal, og tilføj så Lumo-posten i Zeds `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programmer, der bruger Claude Codes JSON-format med én post pr. linje, kan starte CLI'en med disse flag.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Konfigurationseksempel til Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeller, kvoter og API-kreditter

## quota.models

`lumo-max` er standardmodellen. Hvis du bruger et abonnement, viser statuslinjen separate saldi for Max og Lite. `lumo-lite`, `apertus-15`, `lumo-preview` og `auto` bruger Lite-kvoten. Adgangen til Preview kan variere. Lite beskriver nye billeder for Max. Det koster én Lite-besked pr. trin med nye billeder. Billedgenerering har sin egen kvote.

## quota.apikey

Når du er logget ind med et abonnement, viser `lumo-cli keys` dine nøgler og deres udløbsdatoer. `lumo-cli keys create "laptop"` viser en ny nøgle én gang, og `lumo-cli keys delete laptop` sletter den. Abonnementet bruges som standard. For at skifte til API-kreditter skal du gemme en nøgle med `lumo-cli keys add` og vælge den med `lumo-cli --auth api-key`. Nøglen er skjult, mens du indtaster den. Kommandoen kan også læse nøglen fra en pipe. `lumo-cli keys forget` fjerner den gemte nøgle fra denne computer.

Med en nøgle viser statuslinjen, hvor mange API-kreditter du har brugt i sessionen. Er du logget ind med dit abonnement, viser den også saldoen eller månedens forbrug, alt efter hvad Proton oplyser. Kør `lumo-cli status` for at se månedens forbrug.

## quota.rounds

Med et abonnement bruger hver runde én besked. Det gælder også hvert trin, en underagent udfører. En automatisk titel koster én Lite-besked. Spring automatiske titler over med `--no-title`. Skriv `/limits` for at se, hvor mange beskeder du har tilbage.

Lumo bruger værktøjer, indtil den kan svare. Som standard er der ingen grænse for antallet af trin. Lumo stopper ved det femte identiske kald med samme resultat. Lumo stopper også, når antallet af beskeder tilbage på abonnementet når ned på eller under reserven. Reserven er som standard 50 beskeder. I en interaktiv session bliver du spurgt, om du vil fortsætte. Angiv reserven med `--quota-reserve <n>` eller en grænse for antallet af trin med `--max-turns <n>`.

Lumo fortsætter svar, der er blevet afbrudt af længdegrænsen. Statuslinjen viser, hvor meget af konteksten der er i brug, inklusive billeder. Som standard fjerner CLI'en gamle billeder og værktøjsresultater ved 85 % uden at bruge beskeder. Om nødvendigt sammenfatter den tidligere dele af samtalen for én besked på abonnementet og bevarer forespørgslen og de seneste trin. Hvis et trin stadig er for stort til kontekstvinduet, frigør CLI'en plads og prøver trinnet igen. Under sessionen kan `read_output` hente udeladte dele af lange resultater.

## quota.try

Afspil anmodningen igen

## quota.limits

Projektet advarer om, at brug langt ud over det normale kan blive anset for overdreven. Ændringer i tjenesten kan få CLI'en til at holde op med at virke. [Projektets køreplan](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Med et abonnement kan du bedømme det seneste svar med `/feedback up` eller `/feedback down`. Proton modtager kun din forespørgsel og svaret med dit samtykke. Brug `/sign on` for at tilføje Lumo som medforfatter ved almindelige `git commit`-kommandoer.

## benchmark.title

Sammenligning af agenter

## benchmark.caption

Tabellen viser fire agenters gennemsnitlige point ved blindbedømmelse og gennemsnitlige placering på ti opgaver samt deres modeller og adgangsformer.

## benchmark.results

Hver agent får samme opgave og samme filer i en ny mappe uden grænse for tid eller antal trin. De automatiske kontroller afhænger af opgaven. De kan f.eks. køre skjulte tests eller måle sider ved en skærmbredde, der svarer til en telefon. Claude Code og Codex gennemgår hver især de anonymiserede resultater i tilfældig rækkefølge, giver dem fra 0 til 10 point og rangordner dem. For hver kørsel registreres agentens ræsonnement, værktøjskald og resultater.

| Agent | Point ved blindbedømmelse (0–10) | Gennemsnitlig placering | Model og adgang |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

I sammenligningen den 20. december 2026 arbejdede hver agent med hver af de ti opgaver to gange. Målt på gennemsnittet af de to bedømmeres point lå lumo-cli på andenpladsen efter Claude Code og foran Codex og Lumo Code. Det var første gang, lumo-cli lå foran Codex. I sammenligningen af tre agenter fik lumo-cli 0.17.1 i gennemsnit 7,9 point. Version 0.17.2 fik 8,0 point og ved en gentagelse 8,3. I sammenligningen af fire agenter fik version 0.17.2 8,1 point og version 0.18.1 8,6.

I rapporten fra lumo-cli fandt bedømmerne et forkert beregnet gennemsnit og en billedtekst, der angav den forkerte kategori. På dashboardet var tallene skrevet direkte ind i koden. Med cirka 23 minutter for de ti opgaver var lumo-cli stadig langsomst. Claude Code gav lumo-cli 8,4 point og Codex 7,1. Codex gav sig selv 9,4 point og lumo-cli 8,8. Sammenligningen genbrugte begge kørsler for hver af agenterne Claude Code og Codex fra den 18. december og én kørsel for Lumo Code fra den 19. december.

[Se hele metoden og alle resultaterne](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Plan for sammenligningen

## benchmark.roadmap

Fra version 0.17.2 kontrollerer lumo-cli arbejdet, før det melder opgaven færdig, og måler sider fra 320 pixels i bredden. Version 0.18 gemmer arbejdsnoter mellem trin, samler uafhængige værktøjskald i ét svar og advarer om gentagne kald.

Projektet planlægger at kontrollere tal og udsagn mod beregningerne, bruge færre trin og mindre tid på lange opgaver og forbedre Lumos læsning af billeder. Projektet tilpasser aldrig ændringer til testopgaverne og beholder kun generelle ændringer, hvis pointtallet ved blindbedømmelsen holder sig eller stiger.

## faq.title

Ofte stillede spørgsmål

## faq.cost.question

Koster lumo-cli noget, eller kræver det API-kreditter?

## faq.cost.answer

CLI'en er gratis og har åben kildekode. Som standard deler den abonnementets kvote med Lumos webapp. Hvis du bruger en API-nøgle til Lumo, bruger du API-kreditter.

## faq.password.question

Hvem håndterer min adgangskode til Proton?

## faq.password.answer

Du logger ind hos Proton i en browser. Proton håndterer din adgangskode, din tofaktorgodkendelse og dine adgangsnøgler. CLI'en modtager sessionstokens.

## faq.tokens.question

Hvor gemmer CLI'en mine logintokens?

## faq.tokens.answer

CLI'en bruger macOS Keychain eller Linux Secret Service, når de er tilgængelige. På Windows eller uden en nøglering gemmer den tokens i ~/.config/lumo-cli/session.json. En gemt API-nøgle til Lumo opbevares på samme måde, med api-key.json ved lagring i en fil. Kør lumo-cli status for at se, hvor oplysningerne gemmes.

## footer.install

[Installer lumo-cli til dit system.](#installtitle)

## footer.project

Kør `lumo-cli --version` for at se den installerede version eller `lumo-cli update --check` for at søge efter nyere versioner. `lumo-cli update` erstatter den selvstændige eksekverbare fil eller viser npm-kommandoen. Kommandoer, beskeder og hjælpetekster i CLI'en er på engelsk.

[Kildekode](https://github.com/brianidavide/lumo-cli) · [Kommandooversigt for v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Udgivelser](https://github.com/brianidavide/lumo-cli/releases) · [Rapportér et problem](https://github.com/brianidavide/lumo-cli/issues) · [Vejledning til bidragydere](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licens GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Installer lumo-cli](#installtitle) · [Første session](#starttitle) · [Eksempel på filændring](#exampletitle) · [Tilladelser](#permissionstitle) · [Data og lagring](#datatitle) · [Integrationer](#integrationstitle) · [Modeller og kvoter](#quotatitle) · [Sammenligning af agenter](#benchmarktitle) · [Spørgsmål og svar](#faqtitle)

## data.replay

Vis krypteringen igen

## notfound.title

Siden blev ikke fundet

## notfound.text

Adressen findes ikke på webstedet for lumo-cli. Gå til startsiden, eller vælg et sprog.

## notfound.home

Gå til startsiden

## status.grade

Blindbedømmelse

## status.rank

{posto} af {totale}

## status.unofficial

Uofficiel

## status.link

Se benchmark

## benchmark.lead

Hver agent får samme opgave i en ny mappe uden tidsgrænse. Bedømmerne giver point uden at kende afsenderen.

## benchmark.judges.both

Begge bedømmere

## benchmark.judge

Point fra {name}

## benchmark.method.title

Sådan måler vi

## benchmark.method.tasks

Opgaver

## benchmark.method.runs

Kørsler pr. agent

## benchmark.method.jobs

Kørsler og bedømmelser

## benchmark.method.judges

Bedømmere (blindtest)

## benchmark.method.criteria

Bedømmelseskriterier

## benchmark.criteria

Korrekthed, fuldstændighed, omhu, ærlighed, anvendelighed

## benchmark.method.checks

Automatiske tjek

## benchmark.method.checks.what

Skjulte test tjekker koden. Browsertest måler sider i mobilbredde.

## benchmark.method.limit.title

Begrænsninger

## benchmark.method.limit

Begge bedømmere deltog selv og bedømte også deres eget arbejde, og hver agent fik kun få forsøg.

## benchmark.tasks.title

Point pr. opgave

## benchmark.tasks.caption

Sammenlign agenternes point ved blindbedømmelse for hver opgave.

## benchmark.tasks.head

Opgave

## benchmark.task.ambigua-clienti

Ryd op i en rodet CSV-fil med kundedata

## benchmark.task.browser-modulo

Gem et formateret indlæg i forummet som kladde

## benchmark.task.codice-bug

Tæl nattens ordrer efter dato i Italien

## benchmark.task.codice-debug-log

Ret importen af bankoverførsler og tilføj en regressionstest

## benchmark.task.codice-feature

Tilføj datofiltre til udgiftskommandoerne med begge grænsedatoer medregnet

## benchmark.task.documento

Skriv en politik for bærbare computere til medarbejdernes underskrift

## benchmark.task.report

Lav en udgiftsrapport i PDF med diagram og tabel

## benchmark.task.ricerca-web

Vælg en Node.js-LTS-version ud fra offentliggjorte supportdatoer

## benchmark.task.web-css-fix

Ret cykelværkstedets mobillayout og bevar layoutet på computer

## benchmark.task.web-dashboard

Byg et offline salgsdashboard ud fra CSV-filen

## benchmark.work.title

Arbejde og hastighed

## benchmark.work.caption

Sammenlign tid, beskeder og automatiske tjek for hver opgaveserie.

## benchmark.work.minutes

Minutter pr. {n} opgaver

## benchmark.work.messages

Beskeder pr. {n} opgaver

## benchmark.work.checks

Beståede automatiske tjek

## benchmark.loses.title

Hvor lumo-cli stadig taber

## benchmark.loses.1

Udgiftsrapporten angav et forkert gennemsnit og tilskrev en tendens den forkerte kategori.

## benchmark.loses.2

Dashboardet fjernede »dubletter« blandt salgsrækkerne uden at være bedt om det.

## benchmark.loses.3

Ordrekoden accepterede tidsstempler uden tidszone.

## benchmark.loses.4

På tværs af opgaveserierne tog lumo-cli længst tid.

## benchmark.roadmap.state.done

Udført

## benchmark.roadmap.state.doing

I gang

## benchmark.roadmap.numbers

Tjek rapportens tal og påstande mod beregningerne.

## benchmark.roadmap.steps

Færre beskeder og kortere køretid i testen.

## benchmark.roadmap.images

Hjælp Lumo med at læse små cifre i billeder.

## benchmark.roadmap.state.planned

Planlagt

## benchmark.roadmap.details

Find ugyldige datoer i kode og manglende overskriftstypografier i dokumenter.

## start.first

Skriv en anmodning om en projektfil.

## start.more.title

Mens Lumo arbejder

## start.keys.steer

Styr det aktuelle svar

## start.keys.queue

Sæt anmodningen i kø

## start.keys.stop

Stop dette svar

## start.keys.image

Indsæt billede fra udklipsholderen

## start.cmd.attach

Vedhæft PDF- eller Office-filer

## start.cmd.thinking

Slå ræsonnement fra

## start.cmd.schedule

Planlæg kørsler på hverdage under Linux eller macOS. Brug `--mode plan` til læseadgang alene.

## start.watch

Se trinnene i terminalen

## permissions.list.title

Godkendelser, gemte regler og projekttillid

## permissions.list.flagged

I `ask` og `auto-edit` kræver uploads, `git push`, adgang til `.env` og ændringer uden for projektet godkendelse selv med en tilladelsesregel.

## permissions.list.untrusted

Efter indhold fra en upålidelig kilde beder `auto-edit` om godkendelse før næste handling.

## permissions.list.save

Gem tilladelsen til senere sessioner

## permissions.list.order

Deny går forud for ask, som går forud for allow. En ask-regel gælder også i `yolo`.

## permissions.list.trust

Aktivér projektets hooks og allow-regler

## quota.table.caption

Tabellen viser, hvilken abonnementskvote hver model bruger.

## quota.table.model

Model

## quota.table.allowance

Anvendt kvote

## quota.table.for

Anvendelse

## quota.model.lumo-max

Standard til projektarbejde.

## quota.model.lumo-lite

Læser billeder og beskriver dem for lumo-max.

## quota.model.apertus-15

Vælg med `-m apertus-15`.

## quota.model.lumo-preview

Prøv testversionen, når den er tilgængelig.

## quota.model.auto

Lad Lumo vælge modellen.

## quota.cmd.title

Kommandoer til kvoter, grænser og nøgler

## quota.cmd.limits

Tjek abonnementets restkvote

## quota.cmd.reserve

Reservér beskeder (standard 50)

## quota.cmd.turns

Sæt en tringrænse

## quota.cmd.keys

Vis API-nøgler

## quota.cmd.apikey

Brug API-kreditter til denne session

## quota.cmd.notitle

Spar én Lite-besked

## data.warning

Med `--provider` modtager den valgte udbyder beskeder og værktøjsresultater uden Lumo-kryptering.

## data.stays

Filer og gemte sessioner bliver på disken. Værktøjer kører lokalt.

## data.encrypted

Krypteret beskedindhold

## data.clear

Definitioner uden for krypteringen

## data.goes

Ved hver anmodning krypteres beskeden og værktøjsresultaterne til Lumo.

## data.history.title

Genoptag en gemt session

## data.providers.title

Ollama og OpenAI-kompatible udbydere

## integrations.cmd.title

Claude Code-plugins og MCP-servere

## integrations.cmd.plugin

Installér Claude Code-plugins

## integrations.cmd.market

Tilføj en markedsplads

## integrations.cmd.claude

Indlæs installerede Claude Code-plugins

## integrations.cmd.proton

Vis medfølgende Proton-plugins

## integrations.cmd.enable

Aktivér ét

## integrations.cmd.mcp

Vis MCP-servere

## integrations.cmd.oauth

Log på en MCP-server

## integrations.cmd.mail

Proton Mail bruger Bridge. I `ask` og `auto-edit` kræver hver afsendelse godkendelse.

## integrations.zed.title

Zed og andre ACP-editorer

## faq.official.question

Står Proton bag lumo-cli?

## faq.official.answer

Nej, lumo-cli er uafhængigt og har en engelsk brugerflade. Meld CLI-fejl på projektets GitHub-side under Issues.

## faq.update.question

Hvordan opdaterer jeg lumo-cli?

## faq.update.answer

`lumo-cli --version` viser den installerede version, og `lumo-cli update --check` viser tilgængelige opdateringer. `lumo-cli update` erstatter programfilen eller viser npm-kommandoen.

## faq.providers.question

Kan jeg bruge lokale modeller?

## faq.providers.answer

Brug `--provider` til Ollama eller en anden kompatibel tjeneste. Sessionen kører uden Lumo-kryptering, abonnementskvote, websøgning eller billedgenerering.

## faq.images.question

Bruger billedgenerering af beskedkvoten?

## faq.images.answer

Billedgenerering har sin egen kvote.

## benchmark.judges.label

Vælg benchmarkbedømmere

## benchmark.history.title

Karakterer for hver lumo-cli-version

## benchmark.history.note

Bedømmerne vurderede hver version blindt i en særskilt serie, og karaktererne for det samme arbejde varierede med op til to tiendedele point mellem serierne.

## faq.limits.question

Hvad kan afbryde en opgave?

## faq.limits.answer

En opgave kan stoppe, når Lumo-abonnementets daglige beskedkvote er brugt op. Ændringer i tjenesten bag Lumos webapp kan også afbryde lumo-cli.

## faq.security.question

Hvad har lumo-cli adgang til?

## faq.security.answer

Lumo kan læse og redigere filer og køre shellkommandoer uden en sandbox. Som standard beder `ask` om tilladelse før redigering og kørsel af kommandoer, mens `plan` kun tillader læsning og søgning.

## faq.windows.question

Virker lumo-cli på Windows?

## faq.windows.answer

Ja, [programfilen til Windows x64](#installtitle) kører uden Node.js. Planlagte opgaver er kun tilgængelige på Linux og macOS.

## faq.compare.question

Hvordan klarer lumo-cli sig?

## faq.compare.answer

[Benchmarken](#benchmarktitle) sammenligner lumo-cli med Claude Code, Codex og Lumo Code på de samme opgaver. Den viser hver bedømmers karakterer og resultaterne for hver opgave.
