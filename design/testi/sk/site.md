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

Po prihlásení cez plán Lumo vypíše `lumo-cli keys` kľúče a dátumy skončenia ich platnosti. Príkaz `lumo-cli keys create "laptop"` zobrazí nový kľúč iba raz a `lumo-cli keys delete laptop` ho odstráni. Ak chcete namiesto predvoleného plánu Lumo použiť kredity API, uložte kľúč príkazom `lumo-cli login --with-api-key` a vyberte ho príkazom `lumo-cli --auth api-key`.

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

Porovnávací test modelov

## benchmark.caption

Test porovnáva skóre, počty správ a priemerné časy šiestich konfigurácií v piatich úlohách.

## benchmark.results

Dňa 12. decembra 2026 projekt automaticky vyhodnotil päť úloh na stupnici od 0 do 1. V každej konfigurácii prebehla programovacia úloha raz s limitom 20 správ a každá ďalšia úloha dvakrát. Malý počet meraní obmedzuje možnosti porovnania.

| Konfigurácia | Rešerš | Úpravy textu | Písanie | Programovanie | Úsudok | Priemerné skóre | Správy spolu | Priemerný čas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max s uvažovaním | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite s uvažovaním | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Úlohy, výsledky a obmedzenia testu (po taliansky)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Inštalácia lumo-cli](#installtitle) · [Prvá relácia](#starttitle) · [Príklad úpravy](#exampletitle) · [Oprávnenia](#permissionstitle) · [Údaje a úložisko](#datatitle) · [Integrácie](#integrationstitle) · [Modely a kvóty](#quotatitle) · [Porovnávací test](#benchmarktitle) · [Časté otázky](#faqtitle)

## data.replay

Zopakovať šifrovanie

## notfound.title

Stránka sa nenašla

## notfound.text

Táto adresa na webe lumo-cli neexistuje. Vráťte sa na úvodnú stránku alebo si vyberte jazyk.

## notfound.home

Prejsť na úvodnú stránku
