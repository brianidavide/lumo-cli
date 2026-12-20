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

Om du vill installera utan Node.js kan du [ladda ner arkivet för v0.12.0 för ditt system](https://github.com/brianidavide/lumo-cli/releases/latest).

| System | Arkivnamnets slut |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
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

Du kan skriva medan Lumo arbetar. Tryck på Enter för att styra det pågående svaret från nästa steg. Om ett verktyg körs får det först köra klart. Om svaret hinner bli klart använder Lumo meddelandet som din nästa instruktion. Alt+Enter lägger meddelandet i kö till nästa svar. Esc avbryter det pågående svaret.

Terminalen visar Markdown-tabeller och kodblock. Ctrl+V bifogar en bild från urklipp (på Linux krävs `wl-paste` eller `xclip`). Långa inklistrade texter visas hopfällda men når Lumo i sin helhet. Terminalens titel visar när arbete pågår. Som standard ljuder terminalsignalen om ett svar tar mer än tio sekunder.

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

När du skriver kan du be Lumo läsa två utkast, jämföra påståendena och spara en sammanfattning. När du söker information kan Lumo söka på webben via Proton. Lokala anrop till `fetch_url` kan nå localhost och privata nätverksadresser.

Som standard använder Lumo resonemang för varje begäran. Stäng av det med `/thinking`. Vid arbete i flera steg visar Lumo sin uppgiftslista (`todo_write`) i terminalen. Långvariga kommandon, till exempel för att bygga ett projekt, kan köras i bakgrunden. Bakgrundsjobben stoppas när CLI:t avslutas.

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
| `yolo` | Hoppar över de inbyggda frågorna om godkännande och markerar riskfyllda åtgärder i utskriften. |
| `plan` | Läser och söker. |

## permissions.try

Välj ett läge för att prova samma sex verktygsanrop igen.

## permissions.web

Lägg till webbinnehåll i den här sessionen.

## permissions.guards

I `ask` och `auto-edit` kräver flaggade åtgärder godkännande även om det finns en `allow`-regel. Det gäller till exempel uppladdningar, anrop till privata adresser, `git push`, administratörskommandon, åtkomst till inloggningsuppgifter eller `.env`-filer och ändringar utanför projektet. Om ingen kan godkänna åtgärden avvisar CLI:t den. Kontrollerna isolerar inte skalet.

När en session har tagit emot externt innehåll som inte är betrott frågar `auto-edit` innan fler åtgärder utförs. CLI:t tar bort osynliga styrtecken från externa filer och MCP-resultat.

## permissions.rules

Vid en vanlig begäran om godkännande sparar `s` en tillåtelseregel i `.lumo/settings.local.json` för kommande sessioner. I behörighetsreglerna för Claude Code går `deny` före `ask` och `ask` före `allow`. En uttrycklig `ask`-regel eller en hook kan kräva godkännande även i `yolo`.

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

Som standard sparar CLI:t sessionen som okrypterad JSON i `~/.config/lumo-cli/sessions/` efter varje steg. Efter en krasch kan du fortsätta från det senast sparade steget med `-r <session-id>`. Om anslutningen till Lumo bryts försöker CLI:t köra steget igen i ungefär två minuter. Tryck på Esc för att avbryta väntan.

Sessionerna synkroniseras inte med webbappen. Starta med `--no-save` om du vill låta bli att spara konversationen. Namnge en session med `-n` eller `/rename`. Återuppta den senaste sessionen i den här katalogen med `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Standardformatet för export är Markdown. Lumo kan söka i och läsa tidigare sessioner i den här katalogen. När en session startar hämtar Lumo projektets sparade beslut och preferenser från `~/.config/lumo-cli/projects/<project>/memory/`. Visa dem med `/memory`.

Lumo läser gemensamma instruktioner i `LUMO.md` (eller `CLAUDE.md`) och `AGENTS.md` från kodförrådets rot ner till arbetskatalogen. Kör `/init` för att skapa en första `LUMO.md`.

## integrations.title

Claude Code, Proton Mail och integrationer med kodredigerare

## integrations.claude

lumo-cli läser Claude Codes format för hookar, MCP-servrar, underagenter, snedstreckskommandon, behörigheter och insticksprogram. Det läser också in Agent Skills. Insticksprogram som du har installerat i Claude Code är avstängda i lumo-cli tills du aktiverar dem med `--claude-plugins` eller inställningen `claudePlugins`.

Installera ett insticksprogram direkt med `lumo-cli plugin add owner/repo`. För att installera från en marknadsplats kör du först `lumo-cli plugin marketplace add owner/repo` och sedan `lumo-cli plugin add name@marketplace`. Som standard uppdateras insticksprogram från Git en gång om dagen när en interaktiv session startar. Inställningar för lumo-cli kan anges i den valfria manifestfilen `.lumo-plugin/plugin.json`.

De 15 medföljande insticksprogrammen från Proton innehåller 68 färdigheter från Lumo-apparna. Alla insticksprogram är avstängda från början. Lista dem med `lumo-cli proton-plugins` eller aktivera ett med `lumo-cli proton-plugins enable engineering`.

Kontrollera servrarna med `lumo-cli mcp list` och använd `lumo-cli mcp login <name>` för OAuth-inloggning i webbläsaren. När servrar erbjuder många verktyg kan Lumo hitta och aktivera dem vid behov.

## integrations.mail

Kör `lumo-cli mcp add proton-mail`. Ange användarnamnet och lösenordet från Proton Mail Bridge när du blir tillfrågad. Bridge dekrypterar e-posten på den här datorn. Lumo kan lista, söka efter och läsa meddelanden. CLI:t behandlar e-post som externt innehåll. I `ask` och `auto-edit` ber CLI:t om godkännande varje gång det ska skicka e-post. I `yolo` hoppar det över den frågan.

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

`lumo-max` är standardmodellen. Med ett abonnemang visar statusraden separata saldon för Max och Lite. `lumo-lite`, `apertus-15`, `lumo-preview` och `auto` använder Lite-kvoten. Tillgången till Preview kan variera. Lite beskriver nya bilder för Max. Det kostar ett Lite-meddelande per steg som innehåller nya bilder. Bildgenerering har en egen kvot.

## quota.apikey

Om du är inloggad med ett abonnemang listar `lumo-cli keys` dina nycklar och deras utgångsdatum. `lumo-cli keys create "laptop"` visar en ny nyckel en enda gång, och `lumo-cli keys delete laptop` tar bort den. Abonnemanget används som standard. Vill du byta till API-krediter sparar du en nyckel med `lumo-cli keys add` och väljer den med `lumo-cli --auth api-key`. Nyckeln visas inte när du skriver in den. Kommandot kan också läsa nyckeln via en pipe. Med `lumo-cli keys forget` tar du bort den sparade nyckeln från den här datorn.

När du använder en nyckel visar statusraden hur många API-krediter du har förbrukat under sessionen. Om du också är inloggad med abonnemanget visas antingen återstående saldo eller månadens förbrukning, beroende på vilka uppgifter Proton lämnar. Kör `lumo-cli status` för att se månadens förbrukning.

## quota.rounds

Med ett abonnemang förbrukar varje omgång ett meddelande. Det gäller även varje steg som en underagent utför. En automatisk titel kostar ett Lite-meddelande. Hoppa över automatiska titlar med `--no-title`. Skriv `/limits` för att se hur många meddelanden du har kvar.

Lumo använder verktyg tills det kan svara. Som standard finns ingen gräns för antalet steg. Lumo stannar om det gör samma anrop en femte gång med samma resultat. Det stannar också om antalet meddelanden som återstår i abonnemanget är lika med eller lägre än reserven (50 som standard). I en interaktiv session frågar Lumo om du vill fortsätta. Ange reserven med `--quota-reserve <n>` eller en steggräns med `--max-turns <n>`.

Lumo fortsätter på svar som har avbrutits vid längdgränsen. Statusraden visar hur stor del av kontextutrymmet som används, inklusive bilder. Som standard rensar CLI:t äldre bilder och verktygsresultat vid 85 % utan att förbruka meddelanden. Vid behov sammanfattar det äldre delar av samtalet och behåller din begäran och de senaste stegen. Sammanfattningen kostar ett meddelande från abonnemanget. Om ett steg ändå inte ryms i kontextfönstret frigör CLI:t utrymme och försöker igen. Under sessionen kan `read_output` hämta utelämnade delar av långa resultat.

## quota.try

Spela upp begäran igen

## quota.limits

Projektet varnar för att användning som vida överstiger det normala kan räknas som överdriven. Ändringar i tjänsten kan göra att CLI:t slutar fungera. [Projektets färdplan](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Med ett abonnemang kan du betygsätta det senaste svaret med `/feedback up` eller `/feedback down`. Proton får bara din fråga och svaret om du samtycker. Använd `/sign on` för att lägga till Lumo som medförfattare när du kör vanliga `git commit`-kommandon.

## benchmark.title

Jämförelse av agenter

## benchmark.caption

Tabellen visar fyra agenters genomsnittliga betyg vid blindbedömning och deras genomsnittliga placering på tio uppgifter, samt vilka modeller och åtkomstsätt de använde.

## benchmark.results

Varje agent får samma instruktion och filer i en ny mapp, utan gräns för tid eller antal steg. De automatiska kontrollerna varierar med uppgiften. De kan exempelvis köra dolda tester eller mäta webbsidor vid mobilbredd. Claude Code och Codex granskar var för sig de anonymiserade resultaten i slumpmässig ordning, sätter betyg från 0 till 10 och rangordnar dem. Vid varje körning registreras också agentens resonemang, verktygsanrop och resultat.

| Agent | Betyg vid blindbedömning (0–10) | Genomsnittlig placering | Modell och åtkomst |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

I jämförelsen den 20 december 2026 gjorde varje agent tio uppgifter två gånger vardera. Sett till medelvärdet av de båda bedömarnas betyg kom lumo-cli på andra plats, efter Claude Code och före Codex och Lumo Code. Det var första gången lumo-cli placerade sig före Codex. I jämförelsen med tre agenter fick lumo-cli 0.17.1 i genomsnitt 7,9. Version 0.17.2 fick 8,0 och vid nästa körning 8,3. Med fyra agenter fick 0.17.2 betyget 8,1 och 0.18.1 fick 8,6.

Bedömarna hittade ett felaktigt medelvärde i rapporten från lumo-cli, en bildtext som angav fel kategori och hårdkodade siffror i en översiktsvy. Med cirka 23 minuter för tio uppgifter var lumo-cli fortfarande långsammast. Claude Code gav lumo-cli 8,4 och Codex 7,1. Codex gav sig självt 9,4 och lumo-cli 8,8. Jämförelsen återanvände båda körningarna från den 18 december för såväl Claude Code som Codex, och en körning från den 19 december för Lumo Code.

[Metod och fullständiga resultat](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Färdplan för jämförelsen

## benchmark.roadmap

Version 0.17.2 införde kontroller innan agenten meddelar att arbetet är klart och mätningar av webbsidor från 320 pixlars bredd. Version 0.18 sparar arbetsanteckningar mellan stegen, samlar oberoende verktygsanrop i samma svar och varnar för upprepade anrop.

Projektet planerar att kontrollera siffror och påståenden mot beräkningarna, minska antalet steg och tidsåtgången för långa uppgifter och förbättra Lumos bildtolkning. Projektet anpassar aldrig ändringarna till testuppgifterna och behåller generella ändringar bara om betygen vid blindbedömning är oförändrade eller högre.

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

[Installera lumo-cli](#installtitle) · [Första sessionen](#starttitle) · [Exempel på filändring](#exampletitle) · [Behörigheter](#permissionstitle) · [Data och lagring](#datatitle) · [Integrationer](#integrationstitle) · [Modeller och kvoter](#quotatitle) · [Jämförelse av agenter](#benchmarktitle) · [Vanliga frågor](#faqtitle)

## data.replay

Visa krypteringen igen

## notfound.title

Sidan kunde inte hittas

## notfound.text

Adressen finns inte på webbplatsen för lumo-cli. Gå till startsidan eller välj ett språk.

## notfound.home

Gå till startsidan
