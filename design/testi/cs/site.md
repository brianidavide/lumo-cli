## hero.title

lumo-cli, neoficiální agent pro práci s Proton Lumo v terminálu

## hero.lead

lumo-cli je nezávislý projekt bez vazby na společnost Proton. S tarifem Lumo nebo klíčem k API Lumo můžete číst a upravovat soubory projektu, prohledávat kód a spouštět příkazy. Tato příručka popisuje verzi v0.12.0.

## hero.install

[Instalace pro Linux, macOS nebo Windows](#installtitle)

## a11y.skip

Přejít na obsah

## nav.label

Části stránky

## nav.menu

Sekce

## nav.sections

[První relace](#starttitle) · [Oprávnění](#permissionstitle) · [Data a úložiště](#datatitle) · [Časté dotazy](#faqtitle)

## nav.language

Jazyk stránky

## nav.current

Čeština

## lang.unavailable

Překlad zatím není k dispozici

## copy.button

Zkopírovat do schránky

## copy.done

Zkopírováno do schránky

## copy.failed

Kopírování se nezdařilo. Vyberte text a zkopírujte ho ručně.

## install.title

Instalace lumo-cli

## install.tabs

npm · Archiv · Zdrojový kód

## install.npm

K instalaci publikovaného balíčku npm použijte Node.js 22 nebo novější.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Pro instalaci bez Node.js si [stáhněte archiv verze v0.12.0 pro svůj systém](https://github.com/brianidavide/lumo-cli/releases/latest).

| Systém | Konec názvu archivu |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Rozbalte archiv. Soubor `lumo-cli` (ve Windows `lumo-cli.exe`) umístěte do některého z adresářů v PATH. Pokud macOS zablokuje první spuštění, spusťte v adresáři se spustitelným souborem následující příkaz.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Tuto verzi sestavíte ze zdrojového kódu pomocí Node.js 22 nebo novější verze.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Přihlášení a zahájení relace v projektu

## start.login

Přihlaste se ze složky projektu.

```sh
lumo-cli login
```

Otevřete odkaz na libovolném zařízení. Po přihlášení se vraťte do terminálu. Pokud desetiminutová lhůta pro přihlášení vyprší, spusťte příkaz znovu.

## start.run

Zkontrolujte dostupné modely a u tarifu Lumo také zbývající počet zpráv. Pak spusťte relaci.

```sh
lumo-cli status
lumo-cli
```

Zprávu můžete psát, zatímco Lumo pracuje. Stisknutím Enter upřesníte zadání pro aktuální odpověď. Lumo zprávu zohlední v dalším kroku, jakmile nástroj dokončí práci. Pokud odpověď skončí dřív, zpráva se použije jako další zadání. Alt+Enter zařadí zprávu do fronty pro příští odpověď. Esc zastaví právě vytvářenou odpověď.

Terminál zobrazuje tabulky a bloky kódu ve formátu Markdown. Ctrl+V přiloží obrázek ze schránky (v Linuxu je potřeba `wl-paste` nebo `xclip`). Dlouhý vložený text se na obrazovce sbalí, ale do Lumo se odešle celý. Z názvu okna terminálu poznáte, zda CLI pracuje. Pokud odpověď trvá déle než deset sekund, ve výchozím nastavení zazní zvukový signál.

## example.title

Příklad schválení změny souboru

## example.edit

Předpokládejme, že soubor `README.md` obsahuje jen `# Setup`. V režimu `ask` zadejte tento požadavek.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI zobrazí změnu a požádá o schválení.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Klávesou y změnu schválíte, klávesou n ji odmítnete. Přepněte režim a vyzkoušejte, kdy CLI žádá o schválení.

## demo.keys

Klávesy pro schvalování změn

## demo.replay

Zopakovat úpravu

## demo.mode

| Aktuální režim | Popisek tlačítka |
| --- | --- |
| ask | Přepnout z ask na auto-edit |
| auto-edit | Přepnout z auto-edit na yolo |
| yolo | Přepnout z yolo na plan |
| plan | Přepnout z plan na ask |

## work.files

Pomocí `@path` přiložíte PDF nebo kancelářské soubory (DOCX, ODT, XLSX, ODS či RTF). CLI z nich získá text a může číst několik souborů najednou. Jedním voláním může provést několik úprav v jednom souboru. Dokumenty ukládá ve formátech Markdown a Word, na požádání také v PDF. Prezentace ukládá ve formátu PowerPoint a vygenerované obrázky do `./lumo-images/`.

Při psaní můžete Lumo požádat, aby přečetlo dvě pracovní verze textu, porovnalo jejich tvrzení a uložilo shrnutí. Při rešerši může Lumo prohledávat web prostřednictvím služby Proton. Místní požadavky `fetch_url` mají přístup k localhostu i k privátním síťovým adresám.

Ve výchozím nastavení Lumo při každém požadavku používá režim uvažování. Vypnete ho příkazem `/thinking`. U úloh s více kroky Lumo v terminálu zobrazí seznam úkolů (`todo_write`). Dlouhotrvající příkazy, například pro sestavení projektu, mohou běžet na pozadí. Při ukončení CLI se úlohy na pozadí zastaví.

## work.schedules

V Linuxu nebo macOS spusťte tento příkaz ve složce projektu. Naplánuje odeslání žádosti o aktualizaci TODO.md na devátou hodinu ráno od pondělí do pátku.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Naplánované úlohy využívají váš tarif Lumo. Spouští je crontab, v Linuxu ho může zastoupit uživatelský časovač systemd. Výchozí režim `auto-edit` dovoluje úpravy projektu. Pro práci pouze ke čtení použijte `--mode plan`. Bez obsluhy CLI odmítne příkazy shellu, síťové operace nástrojů a vše, co vyžaduje schválení.

## permissions.title

Určete, co smí Lumo změnit

## permissions.modes

Během relace můžete změnit režim stisknutím Shift+Tab nebo příkazem `/mode`.

| Režim | Místní nástroje |
| --- | --- |
| `ask` (výchozí) | Čte soubory. Před úpravami a příkazy shellu žádá o schválení. |
| `auto-edit` | Provádí běžné úpravy. Před příkazy shellu žádá o schválení. |
| `yolo` | Přeskakuje vestavěné výzvy ke schválení a ve výstupu označuje rizikové akce. |
| `plan` | Čte a vyhledává. |

## permissions.try

Vyberte režim a znovu vyzkoušejte stejných šest volání nástrojů.

## permissions.web

Přidat obsah z webu do této relace.

## permissions.guards

V režimech `ask` a `auto-edit` vyžadují označené akce schválení i tehdy, když platí pravidlo `allow`. Patří mezi ně například odesílání souborů, požadavky na privátní adresy, `git push`, příkazy správce, přístup k přihlašovacím údajům či souborům `.env` a úpravy mimo projekt. Pokud akci nemá kdo schválit, CLI ji odmítne. Samotné kontroly shell neizolují.

Jakmile se do relace dostane nedůvěryhodný obsah zvenčí, režim `auto-edit` žádá o schválení dalších akcí. Ze souborů mimo projekt a z výsledků MCP odstraňuje CLI neviditelné řídicí znaky.

## permissions.rules

Při běžné žádosti o schválení uložíte klávesou `s` do `.lumo/settings.local.json` pravidlo pro povolení akce i v dalších relacích. V pravidlech oprávnění Claude Code má `deny` přednost před `ask` a `ask` před `allow`. Výslovné pravidlo `ask` nebo hook mohou vyžadovat schválení i v režimu `yolo`.

## permissions.trust

Spuštěním `lumo-cli trust` ve složce projektu aktivujete jeho hooky a pravidla allow. Pravidla ask a deny v projektu platí už předtím.

## data.title

Co se odesílá do Lumo a co zůstává na disku

## data.machine

Na tomto počítači

## data.lumo

Odesílá se do Lumo

## data.network

V relaci Lumo běží nástroje pro práci se soubory a shellem místně a výsledky vracejí do Lumo. CLI při každém požadavku v chatu Lumo zašifruje obsah zpráv novým klíčem AES-GCM. Samotný klíč pak zašifruje pro Lumo.

Definice nástrojů včetně definic MCP se odesílají mimo zašifrovaný obsah. Nevkládejte do nich tajné údaje. Hooky a servery MCP mohou kontaktovat další služby. [Poznámky k protokolu (italsky)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

S volbou `--provider` dostává vybraná služba kompatibilní s OpenAI zprávy a výsledky nástrojů ve formátu JSON bez šifrování zpráv používaného v Lumo. Takto například vypíšete modely Ollama a spustíte relaci.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Vlastní služby zapište do `~/.config/lumo-cli/providers.json`. Místní nástroje vyžadují model, který podporuje volání nástrojů. U jiného poskytovatele nejsou k dispozici kvóty Lumo, vyhledávání na webu, generování obrázků ani obnovení přerušených úloh.

## data.history

Ve výchozím nastavení ukládá CLI relaci po každém kroku jako nešifrovaný JSON do `~/.config/lumo-cli/sessions/`. Po pádu můžete pomocí `-r <session-id>` pokračovat od posledního uloženého kroku. Pokud se přeruší spojení s Lumo, CLI se asi dvě minuty pokouší krok zopakovat. Čekání ukončíte klávesou Esc.

Relace se nesynchronizují s webovou aplikací. Pokud konverzaci nechcete uložit, spusťte CLI s volbou `--no-save`. Relaci pojmenujete pomocí `-n` nebo `/rename`. Volba `-c` obnoví poslední relaci v této složce.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Výchozím formátem exportu je Markdown. Lumo může prohledávat a číst dřívější relace v této složce. Na začátku relace načte rozhodnutí a předvolby projektu z `~/.config/lumo-cli/projects/<project>/memory/`. Zobrazíte je příkazem `/memory`.

Sdílené pokyny čte Lumo ze souborů `LUMO.md` (nebo `CLAUDE.md`) a `AGENTS.md` v adresářích od kořene repozitáře až po pracovní složku. Příkazem `/init` vytvoříte první soubor `LUMO.md`.

## integrations.title

Propojení s Claude Code, Proton Mail a editory

## integrations.claude

lumo-cli čte formáty Claude Code pro hooky, servery MCP, dílčí agenty, příkazy začínající lomítkem, oprávnění a pluginy. Načítá také Agent Skills. Pluginy nainstalované v Claude Code zůstanou v lumo-cli vypnuté, dokud je nepovolíte volbou `--claude-plugins` nebo nastavením `claudePlugins`.

Plugin nainstalujete přímo příkazem `lumo-cli plugin add owner/repo`. Pro instalaci z tržiště spusťte `lumo-cli plugin marketplace add owner/repo` a poté `lumo-cli plugin add name@marketplace`. Pluginy nainstalované z Gitu se ve výchozím nastavení aktualizují jednou denně při spuštění interaktivní relace. Nastavení pluginu pro lumo-cli lze uložit do volitelného manifestu `.lumo-plugin/plugin.json`.

Součástí CLI je 15 pluginů Proton s celkem 68 dovednostmi z aplikací Lumo. Zpočátku jsou všechny pluginy vypnuté. Seznam zobrazíte příkazem `lumo-cli proton-plugins`. Příkazem `lumo-cli proton-plugins enable engineering` jeden z nich zapnete.

Příkazem `lumo-cli mcp list` zkontrolujete servery. Příkazem `lumo-cli mcp login <name>` se přihlásíte přes OAuth v prohlížeči. Pokud servery nabízejí mnoho nástrojů, Lumo je může vyhledat a zapnout podle potřeby.

## integrations.mail

Spusťte `lumo-cli mcp add proton-mail`. Na výzvu zadejte uživatelské jméno a heslo z Proton Mail Bridge. Bridge dešifruje poštu na tomto počítači. Lumo může zprávy vypisovat, vyhledávat a číst. CLI zachází s poštou jako s obsahem zvenčí. V režimech `ask` a `auto-edit` žádá CLI o schválení při každém odeslání. V režimu `yolo` tuto výzvu přeskočí.

## integrations.zed

Zed a další editory s podporou Agent Client Protocol (ACP) spouštějí `lumo-cli --acp` přes standardní vstup a výstup. Jednou se přihlaste v terminálu a potom do souboru `settings.json` editoru Zed přidejte položku pro Lumo.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programy, které používají formát Claude Code se záznamy JSON oddělenými novým řádkem, mohou spustit CLI s těmito přepínači.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Ukázka konfigurace pro Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modely, kvóty a kredity API

## quota.models

Výchozím modelem je `lumo-max`. U tarifu Lumo ukazuje stavový řádek zvlášť zbývající počet zpráv pro Max a Lite. Modely `lumo-lite`, `apertus-15`, `lumo-preview` a režim `auto` čerpají z kvóty Lite. Dostupnost modelu Preview se může měnit. Lite popisuje nové obrázky pro Max. Za každý krok s novými obrázky se odečte jedna zpráva Lite. Generování obrázků má samostatnou kvótu.

## quota.apikey

Po přihlášení k tarifu vypíše `lumo-cli keys` klíče a data konce jejich platnosti. Příkaz `lumo-cli keys create "laptop"` zobrazí nový klíč jen jednou a `lumo-cli keys delete laptop` jej odstraní. Chcete-li místo výchozího tarifu používat kredity API, uložte klíč příkazem `lumo-cli login --with-api-key` a vyberte jej příkazem `lumo-cli --auth api-key`.

## quota.rounds

V rámci tarifu se za každé kolo odečte jedna zpráva, a to i za každý krok dílčího agenta. Automatický název stojí jednu zprávu Lite. Vytváření názvů vypnete volbou `--no-title`. Zbývající počet zpráv v tarifu zjistíte příkazem `/limits`.

Lumo používá nástroje, dokud nezíská vše potřebné k odpovědi. Ve výchozím nastavení je počet kroků neomezený. Lumo se zastaví při pátém shodném volání se stejným výsledkem nebo když počet zbývajících zpráv v tarifu klesne na úroveň rezervy či pod ni. Výchozí rezerva je 50 zpráv. V interaktivní relaci se CLI zeptá, zda má pokračovat. Rezervu nastavíte volbou `--quota-reserve <n>` a počet kroků můžete omezit volbou `--max-turns <n>`.

Lumo pokračuje v odpovědích, které přerušil limit délky. Stavový řádek ukazuje využití kontextu včetně obrázků. Při dosažení výchozí hranice 85 % CLI odstraní staré obrázky a výstupy nástrojů, aniž by se odečetla zpráva. V případě potřeby shrne starší část konverzace za jednu zprávu z tarifu a ponechá zadání i poslední kroky. Pokud se krok do kontextového okna stále nevejde, CLI uvolní místo a zkusí ho znovu. Během relace můžete pomocí `read_output` načíst vynechané části dlouhých výsledků.

## quota.try

Zopakovat požadavek

## quota.limits

Projekt upozorňuje, že využití výrazně přesahující běžnou míru může služba považovat za nadměrné. Změny ve službě mohou přerušit fungování CLI. [Plán vývoje projektu](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Pokud používáte tarif, můžete poslední odpověď ohodnotit příkazem `/feedback up` nebo `/feedback down`. Proton obdrží zadání a odpověď pouze s vaším souhlasem. Příkazem `/sign on` přidáte Lumo jako spoluautora u běžných příkazů `git commit`.

## benchmark.title

Srovnávací test modelů

## benchmark.caption

Test porovnává skóre, počty zpráv a průměrné časy šesti konfigurací v pěti úlohách.

## benchmark.results

Dne 12. prosince 2026 projekt automaticky vyhodnotil pět úloh na stupnici od 0 do 1. V každé konfiguraci proběhla programovací úloha jednou s limitem 20 zpráv a každá další úloha dvakrát. Malý počet měření omezuje možnosti srovnání.

| Konfigurace | Rešerše | Úpravy textu | Psaní | Programování | Úsudek | Průměrné skóre | Zprávy celkem | Průměrný čas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max s uvažováním | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite s uvažováním | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Úlohy, výsledky a omezení testu (italsky)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

## faq.title

Časté dotazy

## faq.cost.question

Platí se za lumo-cli nebo potřebuji kredity API?

## faq.cost.answer

CLI je zdarma a má otevřený zdrojový kód. Ve výchozím nastavení čerpá ze stejné kvóty jako webová aplikace Lumo v rámci vašeho tarifu. Při použití klíče k API Lumo se odečítají kredity API.

## faq.password.question

Kdo zpracovává moje heslo k účtu Proton?

## faq.password.answer

K účtu Proton se přihlašujete v prohlížeči. Heslo, dvoufaktorové ověření i přístupové klíče zpracovává Proton. CLI obdrží tokeny relace.

## faq.tokens.question

Kam CLI ukládá moje přihlašovací tokeny?

## faq.tokens.answer

Pokud je k dispozici macOS Keychain nebo Linux Secret Service, CLI použije toto úložiště. Ve Windows nebo bez klíčenky ukládá tokeny do ~/.config/lumo-cli/session.json. Klíč k API Lumo ukládá CLI do stejného úložiště. Pokud používá soubory, klíč zapíše do api-key.json. Použité úložiště zjistíte příkazem lumo-cli status.

## footer.install

[Nainstalujte si lumo-cli pro svůj systém.](#installtitle)

## footer.project

Nainstalovanou verzi zjistíte příkazem `lumo-cli --version`. Dostupnost novější verze ověříte příkazem `lumo-cli update --check`. Příkaz `lumo-cli update` nahradí samostatný spustitelný soubor nebo vypíše příkaz pro npm. Příkazy, zprávy a nápověda CLI jsou v angličtině.

[Zdrojový kód](https://github.com/brianidavide/lumo-cli) · [Přehled příkazů v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Vydané verze](https://github.com/brianidavide/lumo-cli/releases) · [Nahlásit problém](https://github.com/brianidavide/lumo-cli/issues) · [Jak přispět](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licence GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalace lumo-cli](#installtitle) · [První relace](#starttitle) · [Příklad úpravy](#exampletitle) · [Oprávnění](#permissionstitle) · [Data a úložiště](#datatitle) · [Integrace](#integrationstitle) · [Modely a kvóty](#quotatitle) · [Srovnávací test](#benchmarktitle) · [Časté dotazy](#faqtitle)

## data.replay

Zopakovat šifrování

## notfound.title

Stránka nebyla nalezena

## notfound.text

Tato adresa na webu lumo-cli neexistuje. Vraťte se na úvodní stránku nebo si vyberte jazyk.

## notfound.home

Přejít na úvodní stránku
