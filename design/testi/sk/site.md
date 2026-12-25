## hero.title

lumo-cli, neoficiálny agent na prácu s Proton Lumo v termináli

## hero.lead

lumo-cli je nezávislý projekt bez väzby na spoločnosť Proton. S plánom Lumo alebo kľúčom k API Lumo môžete čítať a upravovať súbory projektu, prehľadávať kód a spúšťať príkazy. Táto príručka opisuje verziu v0.12.0.

## hero.install

[Inštalácia pre Linux, macOS alebo Windows](#installtitle)

## a11y.skip

Prejsť na obsah

## nav.label

Časti stránky

## nav.menu

Sekcie

## nav.sections

[Prvá relácia](#starttitle) · [Oprávnenia](#permissionstitle) · [Údaje a úložisko](#datatitle) · [Časté otázky](#faqtitle)

## nav.language

Jazyk stránky

## nav.current

Slovenčina

## lang.unavailable

Preklad zatiaľ nie je k dispozícii

## copy.button

Skopírovať do schránky

## copy.done

Skopírované do schránky

## copy.failed

Kopírovanie zlyhalo. Označte text a skopírujte ho ručne.

## install.title

Inštalácia lumo-cli

## install.tabs

npm · Archív · Zdrojový kód

## install.npm

Na inštaláciu zverejneného balíka npm použite Node.js 22 alebo novší.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Ak chcete program nainštalovať bez Node.js, [stiahnite si archív verzie v0.12.0 pre svoj systém](https://github.com/brianidavide/lumo-cli/releases/latest).

| Systém | Koniec názvu archívu |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Rozbaľte archív. Súbor `lumo-cli` (vo Windows `lumo-cli.exe`) umiestnite do niektorého z adresárov v PATH. Ak macOS zablokuje prvé spustenie, v adresári so spustiteľným súborom zadajte tento príkaz.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Túto verziu zostavíte zo zdrojového kódu pomocou Node.js 22 alebo novšej verzie.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Prihlásenie a spustenie relácie v projekte

## start.login

Prihláste sa z priečinka projektu.

```sh
lumo-cli login
```

Otvorte odkaz na ľubovoľnom zariadení. Po prihlásení sa vráťte do terminálu. Ak uplynie desaťminútová lehota na prihlásenie, spustite príkaz znova.

## start.run

Skontrolujte dostupné modely a pri pláne Lumo aj zostávajúci počet správ. Potom spustite reláciu.

```sh
lumo-cli status
lumo-cli
```

Môžete písať, aj keď Lumo ešte pracuje. Stlačte Enter a Lumo pri ďalšom kroku zohľadní vašu správu. Ak práve beží nástroj, Lumo najprv počká na jeho dokončenie. Ak Lumo dokončí odpoveď skôr, správa sa použije ako ďalšie zadanie. Alt+Enter zaradí správu do frontu na ďalšiu odpoveď. Esc zastaví aktuálnu odpoveď.

Terminál zobrazuje tabuľky a bloky kódu vo formáte Markdown. Ctrl+V priloží obrázok zo schránky (v Linuxe je potrebný `wl-paste` alebo `xclip`). Dlhý vložený text sa na obrazovke zbalí, ale do Lumo sa odošle celý. Z názvu okna terminálu zistíte, či CLI pracuje. Ak odpoveď trvá dlhšie ako desať sekúnd, v predvolenom nastavení zaznie zvukový signál.

## example.title

Príklad schválenia zmeny súboru

## example.edit

Predpokladajme, že súbor `README.md` obsahuje iba `# Setup`. V režime `ask` zadajte túto požiadavku.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI zobrazí zmenu a požiada o schválenie.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Klávesom y zmenu schválite, klávesom n ju odmietnete. Prepnite režim a vyskúšajte, kedy CLI žiada o schválenie.

## demo.keys

Klávesy na schvaľovanie zmien

## demo.replay

Zopakovať úpravu

## demo.mode

| Aktuálny režim | Označenie tlačidla |
| --- | --- |
| ask | Prepnúť z ask na auto-edit |
| auto-edit | Prepnúť z auto-edit na yolo |
| yolo | Prepnúť z yolo na plan |
| plan | Prepnúť z plan na ask |

## work.files

Pomocou `@path` priložíte PDF alebo kancelárske súbory (DOCX, ODT, XLSX, ODS či RTF). CLI z nich získa text a dokáže čítať niekoľko súborov naraz. Jedným volaním môže vykonať viacero úprav v jednom súbore. Dokumenty ukladá vo formátoch Markdown a Word, na požiadanie aj v PDF. Prezentácie ukladá vo formáte PowerPoint a vygenerované obrázky do `./lumo-images/`.

Pri písaní môžete požiadať Lumo, aby prečítalo dva koncepty, porovnalo ich tvrdenia a uložilo zhrnutie. Pri výskume môže Lumo prehľadávať web prostredníctvom služby Proton. Lokálne požiadavky `fetch_url` majú prístup k localhostu aj k súkromným sieťovým adresám.

Uvažovanie je predvolene zapnuté pri každej požiadavke. Vypnete ho príkazom `/thinking`. Pri práci s viacerými krokmi zobrazuje Lumo v termináli zoznam úloh (`todo_write`). Dlhotrvajúce príkazy, napríklad zostavenie projektu, môžu bežať na pozadí. Pri ukončení CLI sa úlohy na pozadí zastavia.

## work.schedules

V Linuxe alebo macOS spustite tento príkaz v priečinku projektu. Naplánuje odoslanie požiadavky na aktualizáciu TODO.md na deviatu hodinu ráno od pondelka do piatka.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Naplánované úlohy využívajú váš plán Lumo. Spúšťa ich crontab, v Linuxe ho môže zastúpiť používateľský časovač systemd. Predvolený režim `auto-edit` povoľuje úpravy projektu. Na prácu iba na čítanie použite `--mode plan`. Bez obsluhy CLI odmietne príkazy shellu, sieťové operácie nástrojov a všetko, čo vyžaduje schválenie.

## permissions.title

Určte, čo smie Lumo zmeniť

## permissions.modes

Počas relácie môžete zmeniť režim stlačením Shift+Tab alebo príkazom `/mode`.

| Režim | Lokálne nástroje |
| --- | --- |
| `ask` (predvolený) | Číta súbory. Pred úpravami a príkazmi shellu žiada o schválenie. |
| `auto-edit` | Vykonáva bežné úpravy. Pred príkazmi shellu žiada o schválenie. |
| `yolo` | Preskakuje vstavané výzvy na schválenie a vo výstupe označuje rizikové akcie. |
| `plan` | Číta a vyhľadáva. |

## permissions.try

Vyberte režim a znova vyskúšajte rovnakých šesť volaní nástrojov.

## permissions.web

Pridať obsah z webu do tejto relácie.

## permissions.guards

V režimoch `ask` a `auto-edit` vyžadujú označené akcie schválenie aj pri pravidle `allow`. Patrí k nim napríklad odosielanie súborov, požiadavky na súkromné adresy, `git push`, príkazy správcu, prístup k prihlasovacím údajom či súborom `.env` a úpravy mimo projektu. Ak akciu nemá kto schváliť, CLI ju odmietne. Samotné kontroly shell neizolujú.

Keď sa do relácie dostane nedôveryhodný obsah zvonka, režim `auto-edit` vyžaduje pred ďalšími akciami schválenie. CLI odstraňuje neviditeľné riadiace znaky z externých súborov a z výsledkov MCP.

## permissions.rules

Pri bežnej žiadosti o schválenie uložíte klávesom `s` do `.lumo/settings.local.json` pravidlo na povolenie akcie aj v ďalších reláciách. V pravidlách oprávnení Claude Code má `deny` prednosť pred `ask` a `ask` pred `allow`. Výslovné pravidlo `ask` alebo hook môže vyžadovať schválenie aj v režime `yolo`.

## permissions.trust

Spustením `lumo-cli trust` v priečinku projektu aktivujete jeho hooky a pravidlá allow. Pravidlá ask a deny v projekte platia aj predtým.

## data.title

Čo sa odosiela do Lumo a čo zostáva na disku

## data.machine

Na tomto počítači

## data.lumo

Odosiela sa do Lumo

## data.network

V relácii Lumo bežia nástroje na prácu so súbormi a shellom lokálne a výsledky vracajú do Lumo. CLI pri každej požiadavke v chate Lumo zašifruje obsah správ novým kľúčom AES-GCM. Samotný kľúč potom zašifruje pre Lumo.

Definície nástrojov vrátane definícií MCP sa odosielajú mimo zašifrovaného obsahu. Nevkladajte do nich tajné údaje. Hooky a servery MCP môžu kontaktovať ďalšie služby. [Poznámky k protokolu (po taliansky)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

S voľbou `--provider` dostáva vybraná služba kompatibilná s OpenAI správy a výsledky nástrojov vo formáte JSON bez šifrovania správ používaného v Lumo. Takto napríklad vypíšete modely Ollama a spustíte reláciu.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Vlastné služby zapíšte do `~/.config/lumo-cli/providers.json`. Lokálne nástroje vyžadujú model, ktorý podporuje volanie nástrojov. U iného poskytovateľa nie sú k dispozícii kvóty Lumo, vyhľadávanie na webe, generovanie obrázkov ani obnovenie prerušených úloh.

## data.history

CLI predvolene ukladá reláciu po každom kroku ako nešifrovaný JSON do `~/.config/lumo-cli/sessions/`. Po páde programu pokračujete od posledného uloženého kroku pomocou `-r <session-id>`. Ak sa preruší spojenie s Lumo, CLI sa približne dve minúty pokúša krok zopakovať. Čakanie ukončíte klávesom Esc.

Relácie sa nesynchronizujú s webovou aplikáciou. Ak konverzáciu nechcete uložiť, spustite CLI s voľbou `--no-save`. Reláciu pomenujete pomocou `-n` alebo `/rename`. Voľba `-c` obnoví poslednú reláciu v tomto priečinku.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Predvoleným formátom exportu je Markdown. Lumo môže prehľadávať a čítať predchádzajúce relácie v tomto priečinku. Na začiatku relácie načíta rozhodnutia a preferencie pre projekt z `~/.config/lumo-cli/projects/<project>/memory/`. Zobrazíte ich príkazom `/memory`.

Lumo číta spoločné pokyny zo súborov `LUMO.md` (alebo `CLAUDE.md`) a `AGENTS.md` od koreňa repozitára až po pracovný priečinok. Príkazom `/init` vytvoríte prvý súbor `LUMO.md`.

## integrations.title

Prepojenie s Claude Code, Proton Mail a editormi

## integrations.claude

lumo-cli číta formáty Claude Code pre hooky, servery MCP, čiastkových agentov, príkazy začínajúce lomkou, oprávnenia a pluginy. Načítava aj Agent Skills. Pluginy nainštalované v Claude Code sú v lumo-cli vypnuté, kým ich nezapnete voľbou `--claude-plugins` alebo nastavením `claudePlugins`.

Plugin nainštalujete priamo príkazom `lumo-cli plugin add owner/repo`. Ak ho chcete nainštalovať z katalógu, spustite `lumo-cli plugin marketplace add owner/repo` a potom `lumo-cli plugin add name@marketplace`. Pluginy nainštalované z Gitu sa predvolene aktualizujú raz denne pri spustení interaktívnej relácie. Nastavenia pre lumo-cli môžete uviesť vo voliteľnom súbore manifestu `.lumo-plugin/plugin.json`.

Súčasťou CLI je 15 pluginov Proton so 68 zručnosťami z aplikácií Lumo. Spočiatku sú všetky pluginy vypnuté. Zoznam zobrazíte príkazom `lumo-cli proton-plugins`. Príkazom `lumo-cli proton-plugins enable engineering` jeden z nich zapnete.

Príkazom `lumo-cli mcp list` skontrolujete servery. Príkazom `lumo-cli mcp login <name>` sa prihlásite cez OAuth v prehliadači. Ak servery ponúkajú veľa nástrojov, Lumo ich môže vyhľadať a zapnúť podľa potreby.

## integrations.mail

Spustite `lumo-cli mcp add proton-mail`. Na výzvu zadajte používateľské meno a heslo z Proton Mail Bridge. Bridge dešifruje poštu na tomto počítači. Lumo môže správy vypisovať, vyhľadávať a čítať. CLI zaobchádza s poštou ako s obsahom zvonka. V režimoch `ask` a `auto-edit` žiada CLI o schválenie pri každom odoslaní. V režime `yolo` túto výzvu preskočí.

## integrations.zed

Zed a ďalšie editory s podporou Agent Client Protocol (ACP) spúšťajú `lumo-cli --acp` cez štandardný vstup a výstup. Raz sa prihláste v termináli a potom do súboru `settings.json` editora Zed pridajte položku pre Lumo.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programy, ktoré používajú formát Claude Code so záznamami JSON oddelenými novým riadkom, môžu spustiť CLI s týmito prepínačmi.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Ukážka konfigurácie pre Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modely, kvóty a kredity API

## quota.models

Predvoleným modelom je `lumo-max`. Pri pláne Lumo zobrazuje stavový riadok zvlášť zostávajúci počet správ pre Max a Lite. Modely `lumo-lite`, `apertus-15`, `lumo-preview` a režim `auto` čerpajú z kvóty Lite. Dostupnosť modelu Preview sa môže meniť. Lite opisuje nové obrázky pre Max. Každý krok s novými obrázkami stojí jednu správu Lite. Generovanie obrázkov má samostatnú kvótu.

## quota.apikey

Po prihlásení cez plán Lumo vypíše `lumo-cli keys` kľúče a dátumy skončenia ich platnosti. Príkaz `lumo-cli keys create "laptop"` zobrazí nový kľúč iba raz a `lumo-cli keys delete laptop` ho odstráni. Ak chcete namiesto predvoleného plánu Lumo použiť kredity API, uložte kľúč príkazom `lumo-cli keys add` a vyberte ho príkazom `lumo-cli --auth api-key`. Pri zadávaní sa kľúč nezobrazuje. Príkaz ho prijme aj cez rúru. Príkaz `lumo-cli keys forget` odstráni uložený kľúč z tohto počítača.

Pri použití kľúča zobrazuje stavový riadok počet kreditov API spotrebovaných v tejto relácii. Po prihlásení cez plán zobrazí aj zostatok alebo mesačnú spotrebu podľa toho, ktorý údaj Proton poskytne. Mesačnú spotrebu zistíte príkazom `lumo-cli status`.

## quota.rounds

V rámci plánu Lumo sa za každé kolo odpočíta jedna správa, a to aj za každý krok čiastkového agenta. Automatický názov stojí jednu správu Lite. Vytváranie názvov vypnete voľbou `--no-title`. Zostávajúci počet správ v pláne zistíte príkazom `/limits`.

Lumo používa nástroje, kým nedokáže odpovedať. Počet krokov nie je predvolene obmedzený. Lumo sa zastaví pri piatom rovnakom volaní s rovnakým výsledkom alebo keď počet zostávajúcich správ v pláne klesne na úroveň rezervy (predvolene 50) alebo pod ňu. V interaktívnej relácii sa CLI opýta, či má pokračovať. Rezervu nastavíte voľbou `--quota-reserve <n>` a maximálny počet krokov voľbou `--max-turns <n>`.

Ak odpoveď dosiahne limit dĺžky, Lumo v nej pokračuje. Stavový riadok ukazuje využitie kontextu vrátane obrázkov. Pri dosiahnutí predvolenej hranice 85 % CLI odstráni staré obrázky a výstupy nástrojov bez odpočítania správy. V prípade potreby zhrnie staršiu časť konverzácie za jednu správu z plánu a ponechá zadanie aj posledné kroky. Ak sa krok stále nezmestí do kontextového okna, CLI uvoľní miesto a skúsi ho znova. Počas relácie môžete pomocou `read_output` načítať vynechané časti dlhých výsledkov.

## quota.try

Zopakovať požiadavku

## quota.limits

Projekt upozorňuje, že používanie výrazne presahujúce bežnú mieru môže služba považovať za nadmerné. Zmeny v službe môžu prerušiť fungovanie CLI. [Plán vývoja projektu](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Ak používate plán Lumo, môžete poslednú odpoveď ohodnotiť príkazom `/feedback up` alebo `/feedback down`. Proton dostane zadanie a odpoveď iba s vaším súhlasom. Príkazom `/sign on` pridáte Lumo ako spoluautora pri bežných príkazoch `git commit`.

## benchmark.title

Porovnanie agentov

## benchmark.caption

Tabuľka porovnáva priemerné hodnotenie naslepo a priemerné poradie štyroch agentov v desiatich úlohách a uvádza ich modely a spôsob prístupu.

## benchmark.results

Každý agent dostane rovnaké zadanie a súbory v novom priečinku. Čas ani počet krokov nie sú obmedzené. Automatické kontroly sa líšia podľa úlohy. Napríklad spúšťajú skryté testy alebo merajú stránky pri šírke obrazovky telefónu. Claude Code a Codex si každý samostatne prezrú anonymizované výsledky v náhodnom poradí, pridelia im 0 až 10 bodov a určia poradie. Pri každom behu sa zaznamenáva aj postup uvažovania agenta, volania nástrojov a ich výsledky.

| Agent | Hodnotenie naslepo (0–10) | Priemerné poradie | Model a prístup |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

V porovnaní z 20. decembra 2026 riešil každý agent každú z desiatich úloh dvakrát. Podľa priemeru bodov od oboch hodnotiteľov sa lumo-cli umiestnil na druhom mieste za Claude Code a pred agentmi Codex a Lumo Code. Codex predstihol prvýkrát. V porovnaní troch agentov dosiahol lumo-cli 0.17.1 priemer 7,9 bodu. Verzia 0.17.2 získala 8,0 bodu a pri opakovaní 8,3 bodu. V porovnaní štyroch agentov získala verzia 0.17.2 hodnotenie 8,1 bodu a verzia 0.18.1 hodnotenie 8,6 bodu.

Hodnotitelia našli v správe od lumo-cli nesprávny priemer, v popise nesprávne uvedenú kategóriu a v prehľade čísla zapísané priamo v kóde. Na desať úloh potreboval lumo-cli približne 23 minút a zostal najpomalší. Claude Code ohodnotil lumo-cli vyššie ako Codex (8,4 oproti 7,1). Codex ohodnotil seba vyššie ako lumo-cli (9,4 oproti 8,8). V porovnaní sa opäť použili výsledky oboch behov každého z agentov Claude Code a Codex z 18. decembra a jedného behu Lumo Code z 19. decembra.

[Podrobný postup a výsledky porovnania](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Plán ďalších testov

## benchmark.roadmap

Od verzie 0.17.2 lumo-cli kontroluje výsledok pred oznámením, že prácu dokončil, a meria stránky už pri šírke 320 pixelov. Verzia 0.18 uchováva pracovné poznámky medzi krokmi, spája nezávislé volania nástrojov do jednej odpovede a upozorňuje na opakované volania.

Projekt plánuje porovnávať čísla a tvrdenia o údajoch s výsledkami výpočtov, znížiť počet krokov aj čas potrebný na dlhé úlohy a zlepšiť spôsob, akým Lumo číta obrázky. Projekt nikdy neprispôsobuje zmeny úlohám testu. Všeobecné zmeny ponechá iba vtedy, ak hodnotenie naslepo zostane rovnaké alebo sa zlepší.

## faq.title

Časté otázky

## faq.cost.question

Platí sa za lumo-cli alebo potrebujem kredity API?

## faq.cost.answer

CLI je bezplatné a má otvorený zdrojový kód. V predvolenom nastavení čerpá z rovnakej kvóty ako webová aplikácia Lumo v rámci vášho plánu. Pri použití kľúča k API Lumo sa odpočítavajú kredity API.

## faq.password.question

Kto spracúva moje heslo k účtu Proton?

## faq.password.answer

Do účtu Proton sa prihlasujete v prehliadači. Heslo, dvojfaktorové overenie aj prístupové kľúče spracúva Proton. CLI dostane tokeny relácie.

## faq.tokens.question

Kam CLI ukladá moje prihlasovacie tokeny?

## faq.tokens.answer

Ak je k dispozícii macOS Keychain alebo Linux Secret Service, CLI použije toto úložisko. Vo Windows alebo bez kľúčenky ukladá tokeny do ~/.config/lumo-cli/session.json. Kľúč k API Lumo ukladá CLI do rovnakého úložiska. Ak používa súbory, kľúč zapíše do api-key.json. Použité úložisko zistíte príkazom lumo-cli status.

## footer.install

[Nainštalujte si lumo-cli pre svoj systém.](#installtitle)

## footer.project

Nainštalovanú verziu zistíte príkazom `lumo-cli --version`. Dostupnosť novšej verzie overíte príkazom `lumo-cli update --check`. Príkaz `lumo-cli update` nahradí samostatný spustiteľný súbor alebo vypíše príkaz pre npm. Príkazy, správy a pomocník CLI sú v angličtine.

[Zdrojový kód](https://github.com/brianidavide/lumo-cli) · [Prehľad príkazov v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Vydané verzie](https://github.com/brianidavide/lumo-cli/releases) · [Nahlásiť problém](https://github.com/brianidavide/lumo-cli/issues) · [Ako prispieť](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licencia GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Inštalácia lumo-cli](#installtitle) · [Prvá relácia](#starttitle) · [Príklad úpravy](#exampletitle) · [Oprávnenia](#permissionstitle) · [Údaje a úložisko](#datatitle) · [Integrácie](#integrationstitle) · [Modely a kvóty](#quotatitle) · [Porovnanie agentov](#benchmarktitle) · [Časté otázky](#faqtitle)

## data.replay

Zopakovať šifrovanie

## notfound.title

Stránka sa nenašla

## notfound.text

Táto adresa na webe lumo-cli neexistuje. Vráťte sa na úvodnú stránku alebo si vyberte jazyk.

## notfound.home

Prejsť na úvodnú stránku

## status.grade

Hodnotenie naslepo

## status.rank

{posto} z {totale}

## status.unofficial

Neoficiálny

## status.link

Zobraziť výsledky

## benchmark.lead

Každý agent dostane rovnaké zadanie v novom priečinku bez časového limitu. Výsledky sa hodnotia naslepo.

## benchmark.judges.both

Obaja hodnotitelia

## benchmark.judge

Hodnotenie od {name}

## benchmark.method.title

Ako meriame

## benchmark.method.tasks

Úlohy

## benchmark.method.runs

Behy na agenta

## benchmark.method.jobs

Výstupy a hodnotenia

## benchmark.method.judges

Hodnotitelia naslepo

## benchmark.method.criteria

Kritériá hodnotenia

## benchmark.criteria

Správnosť, úplnosť, dôslednosť, poctivosť, užitočnosť

## benchmark.method.checks

Automatické kontroly

## benchmark.method.checks.what

Skryté testy overujú kód. Prehliadač meria stránky pri šírke telefónu.

## benchmark.method.limit.title

Obmedzenia

## benchmark.method.limit

Obaja hodnotitelia tiež súťažili a hodnotili aj vlastnú prácu; každý agent absolvoval len niekoľko pokusov.

## benchmark.tasks.title

Hodnotenie podľa úloh

## benchmark.tasks.caption

Porovnajte hodnotenia agentov naslepo pri jednotlivých úlohách.

## benchmark.tasks.head

Úloha

## benchmark.task.ambigua-clienti

Usporiadať neprehľadný súbor CSV s údajmi zákazníkov

## benchmark.task.browser-modulo

Uložiť formátovaný komunitný príspevok ako koncept

## benchmark.task.codice-bug

Počítať nočné objednávky podľa miestneho dátumu v Taliansku

## benchmark.task.codice-debug-log

Opraviť import bankových prevodov a doplniť regresný test

## benchmark.task.codice-feature

Filtrovať výdavky v príkazoch podľa dátumu vrátane hraničných dní

## benchmark.task.documento

Spísať pravidlá používania notebookov zamestnancami na podpis

## benchmark.task.report

Vytvoriť výkaz výdavkov v PDF s grafom a tabuľkou

## benchmark.task.ricerca-web

Vybrať Node.js LTS podľa zverejnených termínov podpory

## benchmark.task.web-css-fix

Opraviť mobilné rozloženie stránky cykloservisu a zachovať počítačovú verziu

## benchmark.task.web-dashboard

Vytvoriť offline prehľad predaja zo súboru CSV

## benchmark.work.title

Práca a rýchlosť

## benchmark.work.caption

Porovnajte čas, počty správ a automatické kontroly v jednotlivých sériách úloh.

## benchmark.work.minutes

Minúty na {n} úloh

## benchmark.work.messages

Správy na {n} úloh

## benchmark.work.checks

Úspešné automatické kontroly

## benchmark.loses.title

Kde lumo-cli zaostáva

## benchmark.loses.1

Výkaz výdavkov uviedol nesprávny priemer a priradil trend nesprávnej kategórii.

## benchmark.loses.2

Prehľad bez pokynu odstránil „duplicitné“ riadky predaja.

## benchmark.loses.3

Kód objednávok prijímal časové údaje bez časového pásma.

## benchmark.loses.4

Séria úloh trvala lumo-cli najdlhšie.

## benchmark.roadmap.state.done

Hotovo

## benchmark.roadmap.state.doing

Prebieha

## benchmark.roadmap.numbers

Overovať čísla a tvrdenia vo výkazoch podľa výpočtov.

## benchmark.roadmap.steps

V teste menej správ a kratší čas.

## benchmark.roadmap.images

Pomôcť Lumo čítať drobné číslice na obrázkoch.

## benchmark.roadmap.state.planned

Plánované

## benchmark.roadmap.details

Odhaľovať neplatné dátumy v kóde a chýbajúce štýly nadpisov v dokumentoch.

## start.first

Zadajte požiadavku týkajúcu sa súboru v projekte.

## start.more.title

Kým Lumo pracuje

## start.keys.steer

Usmerniť práve vznikajúcu odpoveď

## start.keys.queue

Zaradiť ďalšie zadanie

## start.keys.stop

Zastaviť odpoveď

## start.keys.image

Vložiť obrázok zo schránky

## start.cmd.attach

Priložiť PDF alebo súbory Office

## start.cmd.thinking

Vypnúť uvažovanie

## start.cmd.schedule

Naplánujte spúšťanie cez pracovné dni na Linuxe alebo macOS. Na samotné čítanie pridajte `--mode plan`.

## start.watch

Pozrieť postup v termináli

## permissions.list.title

Schvaľovanie, uložené pravidlá a dôvera

## permissions.list.flagged

V `ask` a `auto-edit` vyžadujú nahrávanie dát, `git push`, prístup k `.env` a úpravy mimo projektu súhlas aj pri povoľujúcom pravidle.

## permissions.list.untrusted

Po prijatí nedôveryhodného obsahu žiada `auto-edit` o schválenie ďalších akcií.

## permissions.list.save

Uložiť povolenie pre ďalšie relácie

## permissions.list.order

Deny má prednosť pred ask a ask pred allow. Pravidlo ask platí aj v `yolo`.

## permissions.list.trust

Povoliť hooky projektu a povoľujúce pravidlá

## quota.table.caption

Každý model čerpá z uvedenej kvóty plánu.

## quota.table.model

Model

## quota.table.allowance

Čerpaný limit

## quota.table.for

Kedy použiť

## quota.model.lumo-max

Predvolený na prácu v projekte.

## quota.model.lumo-lite

Číta obrázky a opisuje ich modelu lumo-max.

## quota.model.apertus-15

Vyberte pomocou `-m apertus-15`.

## quota.model.lumo-preview

Vyskúšajte predbežnú verziu, ak je dostupná.

## quota.model.auto

Model vyberie Lumo.

## quota.cmd.title

Príkazy pre kvóty, limity a kľúče

## quota.cmd.limits

Skontrolovať zostatok plánu

## quota.cmd.reserve

Rezerva správ (predvolene 50)

## quota.cmd.turns

Obmedziť počet krokov

## quota.cmd.keys

Vypísať kľúče API

## quota.cmd.apikey

Hradiť reláciu z kreditov API

## quota.cmd.notitle

Ušetriť jednu správu Lite

## data.warning

S `--provider` dostáva vybraný poskytovateľ správy a výsledky nástrojov bez šifrovania Lumo.

## data.stays

Súbory a uložené relácie zostávajú na disku. Nástroje bežia lokálne.

## data.encrypted

Šifrovaný obsah správ

## data.clear

Definície mimo šifrovaného obsahu

## data.goes

Každá požiadavka šifruje správu a výsledky nástrojov pre Lumo.

## data.history.title

Pokračovať v uloženej relácii

## data.providers.title

Ollama, poskytovatelia kompatibilní s OpenAI

## integrations.cmd.title

Doplnky Claude Code a servery MCP

## integrations.cmd.plugin

Inštalovať doplnky Claude Code

## integrations.cmd.market

Pridať trhovisko

## integrations.cmd.claude

Načítať nainštalované doplnky Claude Code

## integrations.cmd.proton

Vypísať pribalené doplnky Proton

## integrations.cmd.enable

Povoliť doplnok

## integrations.cmd.mcp

Vypísať servery MCP

## integrations.cmd.oauth

Prihlásiť sa na server MCP

## integrations.cmd.mail

Proton Mail používa Bridge. Každé odoslanie v `ask` a `auto-edit` vyžaduje súhlas.

## integrations.zed.title

Zed a ďalšie editory ACP

## faq.official.question

Vyvíja lumo-cli Proton?

## faq.official.answer

Nie, lumo-cli je nezávislý projekt s anglickým rozhraním. Problémy s CLI nahláste na GitHube projektu.

## faq.update.question

Ako aktualizovať lumo-cli?

## faq.update.answer

Nainštalovanú verziu zistíte cez `lumo-cli --version` a dostupné aktualizácie cez `lumo-cli update --check`. Príkaz `lumo-cli update` nahradí spustiteľný súbor alebo zobrazí príkaz npm.

## faq.providers.question

Dá sa použiť lokálny model?

## faq.providers.answer

Pre Ollama alebo inú kompatibilnú službu použite `--provider`. Relácia pobeží bez šifrovania Lumo, kvóty plánu, vyhľadávania na webe a generovania obrázkov.

## faq.images.question

Čerpajú obrázky z kvóty správ?

## faq.images.answer

Generovanie obrázkov má vlastnú kvótu.

## benchmark.judges.label

Vybrať hodnotiteľov benchmarku

## benchmark.history.title

Hodnotenie verzií lumo-cli

## benchmark.history.note

Hodnotitelia posudzovali každú verziu naslepo v samostatnej sérii a hodnotenia rovnakej práce sa medzi sériami líšili až o dve desatiny bodu.

## faq.limits.question

Čo môže prerušiť úlohu?

## faq.limits.answer

Úloha sa môže zastaviť po vyčerpaní dennej kvóty správ v pláne Lumo. Chod lumo-cli môžu prerušiť aj zmeny v službe, ktorú používa webová aplikácia Lumo.

## faq.security.question

K čomu má lumo-cli prístup?

## faq.security.answer

Lumo môže čítať a upravovať súbory a spúšťať príkazy shellu bez izolovaného prostredia. Predvolený režim `ask` žiada potvrdenie pred úpravou súborov a spustením príkazov, kým režim `plan` umožňuje iba čítanie a vyhľadávanie.

## faq.windows.question

Funguje lumo-cli v systéme Windows?

## faq.windows.answer

Áno, [spustiteľný súbor pre Windows x64](#installtitle) funguje bez Node.js. Plánované úlohy sú dostupné iba v systémoch Linux a macOS.

## faq.compare.question

Ako obstojí lumo-cli medzi ostatnými agentmi?

## faq.compare.answer

[Benchmark](#benchmarktitle) porovnáva lumo-cli s nástrojmi Claude Code, Codex a Lumo Code pri rovnakých úlohách. Uvádza známky jednotlivých hodnotiteľov a výsledky podľa úloh.
