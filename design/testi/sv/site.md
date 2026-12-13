## hero.title

lumo-cli, en inofficiell terminalagent för Proton Lumo

## hero.lead

lumo-cli är ett oberoende projekt utan koppling till Proton. Läs och redigera projektfiler, sök i kod och kör kommandon med ditt Lumo-abonnemang eller en API-nyckel för Lumo. Guiden gäller v0.12.0.

## hero.install

[Installera för Linux, macOS eller Windows](#installtitle)

## a11y.skip

Hoppa till innehållet

## nav.label

Avsnitt på sidan

## nav.menu

Avsnitt

## nav.sections

[Första sessionen](#starttitle) · [Behörigheter](#permissionstitle) · [Data och lagring](#datatitle) · [Vanliga frågor](#faqtitle)

## nav.language

Sidans språk

## nav.current

Svenska

## lang.unavailable

Väntar på översättning

## copy.button

Kopiera till urklipp

## copy.done

Kopierat till urklipp

## copy.failed

Kopieringen misslyckades. Markera och kopiera texten manuellt.

## install.title

Installera lumo-cli

## install.tabs

npm · Arkiv · Källkod

## install.npm

Installera det publicerade npm-paketet med Node.js 22 eller senare.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Om du vill installera utan Node.js kan du [ladda ner arkivet för v0.12.0 för ditt system](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| System | Arkivnamnets slut |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Packa upp arkivet. Lägg `lumo-cli` (`lumo-cli.exe` i Windows) i en katalog som ingår i PATH. Om macOS blockerar den första starten, kör följande kommando i katalogen med den körbara filen.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Bygg den här versionen från källkoden med Node.js 22 eller senare.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Logga in och starta en session i projektet

## start.login

Logga in från din projektkatalog.

```sh
lumo-cli login
```

Öppna länken på valfri enhet. Gå tillbaka till terminalen när du har loggat in. Om tidsgränsen på tio minuter går ut, kör kommandot igen.

## start.run

Kontrollera vilka modeller du har tillgång till. Om du använder ett Lumo-abonnemang ser du också hur många meddelanden du har kvar. Starta sedan en session.

```sh
lumo-cli status
lumo-cli
```

Medan Lumo svarar kan du trycka på Enter för att skicka en rättelse när det aktiva verktyget är klart. Om svaret redan är klart blir rättelsen din nästa instruktion. Alt+Enter köar text till nästa svar. Esc avbryter det pågående svaret.

Ctrl+V bifogar en bild från urklipp (på Linux krävs `wl-paste` eller `xclip`). Långa inklistrade texter visas hopfällda men når Lumo i sin helhet. Terminalens titel visar när arbete pågår. Som standard ljuder terminalsignalen om ett svar tar mer än tio sekunder.

## example.title

Exempel på hur du godkänner en filändring

## example.edit

Anta att `README.md` bara innehåller `# Setup`. Skriv följande i läget `ask`.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI:t visar ändringen och ber om godkännande.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Tryck på y för att godkänna ändringen eller n för att avvisa den. Byt läge för att se när CLI:t frågar.

## demo.keys

Tangenter för att godkänna filändringar

## demo.replay

Spela upp ändringen igen

## demo.mode

| Aktuellt läge | Knapptext |
| --- | --- |
| ask | Byt från ask till auto-edit |
| auto-edit | Byt från auto-edit till yolo |
| yolo | Byt från yolo till plan |
| plan | Byt från plan till ask |

## work.files

Bifoga PDF-filer eller Office-filer (DOCX, ODT, XLSX, ODS eller RTF) med `@path`. CLI:t hämtar ut texten och kan läsa flera filer samtidigt. Det kan göra flera ändringar i en fil med ett enda anrop. Dokument sparas i Markdown- och Word-format och på begäran som PDF. Presentationer sparas i PowerPoint-format och genererade bilder hamnar i `./lumo-images/`.

Lumo söker på webben via Proton. Lokala anrop till `fetch_url` kan nå localhost och kräver godkännande för privata adresser.

## work.schedules

Kör följande i projektkatalogen på Linux eller macOS för att be Lumo uppdatera TODO.md klockan 9 på vardagar.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Körningarna använder ditt Lumo-abonnemang. Crontab startar dem. På Linux används en systemd-timer för användaren som reserv. Standardläget `auto-edit` tillåter ändringar i projektet. Använd `--mode plan` för skrivskyddat arbete. Obevakade körningar avvisar skalkommandon, nätverksåtgärder med verktyg och allt som kräver godkännande.

## permissions.title

Välj vad Lumo får ändra

## permissions.modes

Tryck på Shift+Tab eller använd `/mode` för att byta läge under en session.

| Läge | Lokala verktyg |
| --- | --- |
| `ask` (standard) | Läser filer. Frågar före ändringar och skalkommandon. |
| `auto-edit` | Gör vanliga ändringar. Frågar före skalkommandon. |
| `yolo` | Kör vanliga verktyg utan att fråga. |
| `plan` | Läser och söker. |

## permissions.try

Välj ett läge för att prova samma sex verktygsanrop igen.

## permissions.web

Lägg till webbinnehåll i den här sessionen.

## permissions.guards

Även i `yolo` kräver flaggade åtgärder godkännande. Det gäller till exempel uppladdningar, `git push`, administratörskommandon, åtkomst till inloggningsuppgifter eller `.env`-filer och ändringar utanför projektet. Om CLI:t inte kan fråga avvisar det åtgärden. Kontrollerna isolerar inte skalet.

När en session tar emot externt innehåll som inte är betrott kräver `auto-edit` och `yolo` godkännande före fler ändringar och kommandon. CLI:t tar bort osynliga styrtecken från externa filer och MCP-resultat.

## permissions.rules

Vid en vanlig begäran om godkännande sparar `s` en tillåtelseregel i `.lumo/settings.local.json` för kommande sessioner. I behörighetsreglerna för Claude Code går `deny` före `ask` och `ask` före `allow`. Även med en tillåtelseregel kräver en flaggad åtgärd godkännande.

## permissions.trust

Kör `lumo-cli trust` i projektkatalogen för att aktivera projektets hookar och tillåtelseregler. Projektets regler för att fråga eller neka gäller redan innan dess.

## data.title

Vad skickas till Lumo och vad sparas på disken?

## data.machine

På den här datorn

## data.lumo

Skickas till Lumo

## data.network

I en Lumo-session körs fil- och skalverktygen lokalt och skickar resultaten till Lumo. För varje chattanrop till Lumo krypterar CLI:t meddelandets innehåll med en ny AES-GCM-nyckel och krypterar sedan nyckeln för Lumo.

Verktygsdefinitioner, även för MCP, skickas utanför det krypterade innehållet. Lägg inga hemligheter i dem. Hookar och MCP-servrar kan kontakta andra tjänster. [Protokollanteckningar (på italienska)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Med `--provider` tar den valda OpenAI-kompatibla tjänsten emot meddelanden och verktygsresultat som JSON utan Lumos meddelandekryptering. Så här kan du till exempel lista modellerna i Ollama och starta en session.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Lägg egna tjänster i `~/.config/lumo-cli/providers.json`. Lokala verktyg kräver en modell som stöder verktygsanrop. Med en annan leverantör har du inte tillgång till Lumos kvoter, webbsökning, bildgenerering eller jobb som kan återupptas.

## data.history

Som standard sparar CLI:t konversationer lokalt som okrypterad JSON i `~/.config/lumo-cli/sessions/`. De synkroniseras inte med webbappen. Starta med `--no-save` om du vill låta bli att spara konversationen. Namnge en session med `-n` eller `/rename`. Återuppta den senaste sessionen i katalogen med `-c` eller ange `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Standardformatet för export är Markdown. Lumo kan söka i och läsa tidigare sessioner i den här katalogen. Verktyget `remember` skriver projektanteckningar till `./LUMO.md` med de vanliga behörigheterna för filändringar.

## integrations.title

Claude Code, Proton Mail och integrationer med kodredigerare

## integrations.claude

lumo-cli läser Claude Codes format för hookar, MCP-servrar, underagenter, snedstreckskommandon, behörigheter och insticksprogram. Det läser också in Agent Skills. Använd `--claude-plugins` för att läsa in insticksprogram som är aktiverade i Claude Code.

De 15 medföljande insticksprogrammen från Proton innehåller 68 färdigheter från Lumo-apparna. Alla insticksprogram är avstängda från början. Lista dem med `lumo-cli proton-plugins` eller aktivera ett med `lumo-cli proton-plugins enable engineering`.

Kontrollera servrarna med `lumo-cli mcp list` och använd `lumo-cli mcp login <name>` för OAuth-inloggning i webbläsaren. När servrar erbjuder många verktyg kan Lumo hitta och aktivera dem vid behov.

## integrations.mail

Kör `lumo-cli mcp add proton-mail`. Ange användarnamnet och lösenordet från Proton Mail Bridge när du blir tillfrågad. Bridge dekrypterar e-posten på den här datorn. Lumo kan lista, söka efter och läsa meddelanden. CLI:t behandlar e-post som externt innehåll. Att skicka e-post kräver alltid godkännande, även i `yolo`.

## integrations.zed

Zed och andra redigerare med stöd för Agent Client Protocol (ACP) kör `lumo-cli --acp` via standard in och standard ut. Logga in en gång i terminalen och lägg sedan till Lumo-posten i Zeds `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Program som använder Claude Codes radseparerade JSON-format kan starta CLI:t med följande flaggor.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Konfigurationsexempel för Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeller, kvoter och API-krediter

## quota.models

`lumo-max` är standardmodellen. Med ett abonnemang visar statusraden separata saldon för Max och Lite. `lumo-lite`, `apertus-15`, `lumo-preview` och `auto` använder Lite-kvoten. Tillgången till Preview kan variera. Steg som granskar nya bilder använder Lite. Bildgenerering har en egen kvot.

## quota.apikey

Om du är inloggad med ett abonnemang listar `lumo-cli keys` dina nycklar och deras utgångsdatum. `lumo-cli keys create "laptop"` visar en ny nyckel en enda gång, och `lumo-cli keys delete laptop` tar bort den. Abonnemanget används som standard. För att byta till API-krediter, spara en nyckel med `lumo-cli login --with-api-key` och välj den med `lumo-cli --auth api-key`.

## quota.rounds

Med ett abonnemang förbrukar varje omgång ett meddelande. Det gäller även varje steg som en underagent utför. En automatisk titel kostar ett Lite-meddelande. Hoppa över automatiska titlar med `--no-title`. Skriv `/limits` för att se hur många meddelanden du har kvar.

Statusraden visar hur stor del av kontextutrymmet som används. Som standard rensar CLI:t äldre verktygsresultat vid 85 % utan att förbruka meddelanden. Vid behov sammanfattar det äldre delar av samtalet till en kostnad av ett meddelande från abonnemanget. Under sessionen kan `read_output` hämta utelämnade delar av långa resultat.

## quota.try

Spela upp begäran igen

## quota.limits

Projektet varnar för att användning som vida överstiger det normala kan räknas som överdriven. Ändringar i tjänsten kan göra att CLI:t slutar fungera. [Projektets färdplan](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Med ett abonnemang kan du betygsätta det senaste svaret med `/feedback up` eller `/feedback down`. Proton får bara din fråga och svaret om du samtycker. Använd `/sign on` för att lägga till Lumo som medförfattare när du kör vanliga `git commit`-kommandon.

## benchmark.title

Jämförelse av modeller

## benchmark.caption

Testet jämför poäng, antal meddelanden och genomsnittlig tid för sex konfigurationer och fem uppgifter.

## benchmark.results

Den 12 december 2026 poängsatte projektet fem uppgifter från 0 till 1 med automatiska kontroller. Varje konfiguration körde programmeringsuppgiften en gång, med en gräns på 20 meddelanden, och de andra uppgifterna två gånger var. Det lilla underlaget begränsar jämförelsen.

| Konfiguration | Informationssökning | Redigering | Skrivande | Programmering | Omdöme | Medelpoäng | Meddelanden totalt | Medeltid |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max med resonemang | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite med resonemang | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Uppgifter, resultat och begränsningar (på italienska)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

## faq.title

Vanliga frågor

## faq.cost.question

Kostar lumo-cli något eller krävs det API-krediter?

## faq.cost.answer

CLI:t är gratis och har öppen källkod. Som standard delar det abonnemangets kvot med Lumos webbapp. Om du använder en API-nyckel för Lumo förbrukar du API-krediter.

## faq.password.question

Vem hanterar mitt Proton-lösenord?

## faq.password.answer

Du loggar in hos Proton i en webbläsare. Proton hanterar ditt lösenord, din tvåfaktorsautentisering och dina lösenordsnycklar. CLI:t tar emot sessionstoken.

## faq.tokens.question

Var sparar CLI:t mina inloggningstoken?

## faq.tokens.answer

CLI:t använder macOS Keychain eller Linux Secret Service när de är tillgängliga. I Windows eller utan nyckelring sparas inloggningstoken i ~/.config/lumo-cli/session.json. En sparad API-nyckel för Lumo lagras på samma sätt, med api-key.json vid fillagring. Kör lumo-cli status för att se var uppgifterna lagras.

## footer.install

[Installera lumo-cli för ditt system.](#installtitle)

## footer.project

Kör `lumo-cli --version` för att se vilken version du har installerad eller `lumo-cli update --check` för att söka efter nyare versioner. `lumo-cli update` ersätter den fristående körbara filen eller visar npm-kommandot. Kommandon, meddelanden och hjälptexter i CLI:t är på engelska.

[Källkod](https://github.com/brianidavide/lumo-cli) · [Kommandoreferens för v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Utgåvor](https://github.com/brianidavide/lumo-cli/releases) · [Rapportera ett problem](https://github.com/brianidavide/lumo-cli/issues) · [Guide för medverkande](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licens GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Installera lumo-cli](#installtitle) · [Första sessionen](#starttitle) · [Exempel på filändring](#exampletitle) · [Behörigheter](#permissionstitle) · [Data och lagring](#datatitle) · [Integrationer](#integrationstitle) · [Modeller och kvoter](#quotatitle) · [Modelljämförelse](#benchmarktitle) · [Vanliga frågor](#faqtitle)

## data.replay

Visa krypteringen igen

## notfound.title

Sidan kunde inte hittas

## notfound.text

Adressen finns inte på webbplatsen för lumo-cli. Gå till startsidan eller välj ett språk.

## notfound.home

Gå till startsidan
