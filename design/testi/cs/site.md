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

Po přihlášení k tarifu vypíše `lumo-cli keys` klíče a data konce jejich platnosti. Příkaz `lumo-cli keys create "laptop"` zobrazí nový klíč jen jednou a `lumo-cli keys delete laptop` jej odstraní. Chcete-li místo výchozího tarifu používat kredity API, uložte klíč příkazem `lumo-cli keys add` a vyberte jej příkazem `lumo-cli --auth api-key`. Při zadávání se klíč nezobrazuje. Příkaz ho přijímá také přes rouru. Příkaz `lumo-cli keys forget` odstraní uložený klíč z tohoto počítače.

Při použití klíče ukazuje stavový řádek kredity API spotřebované v této relaci. Pokud jste zároveň přihlášeni k tarifu, zobrazí také zbývající zůstatek nebo spotřebu za měsíc podle toho, který údaj Proton poskytne. Měsíční spotřebu zjistíte příkazem `lumo-cli status`.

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

Srovnání agentů

## benchmark.caption

Tabulka u čtyř agentů uvádí průměrnou známku při hodnocení naslepo, průměrné umístění v deseti úlohách, model a způsob přístupu.

## benchmark.results

Každý agent dostane stejné zadání a stejné soubory v nové složce. Čas ani počet kroků nejsou omezené. Automatické kontroly se liší podle úlohy. Patří mezi ně například skryté testy nebo měření stránek při šířce displeje telefonu. Oba hodnotitelé, Claude Code a Codex, si každý zvlášť prohlédnou anonymizované výsledky v náhodném pořadí, udělí jim 0 až 10 bodů a sestaví vlastní pořadí. Při každém běhu se také zaznamenává postup uvažování agenta, volání nástrojů a jejich výsledky.

| Agent | Známka naslepo (0–10) | Průměrné umístění | Model a přístup |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

Ve srovnání z 20. prosince 2026 řešil každý agent každou z deseti úloh dvakrát. Podle průměru známek obou hodnotitelů se lumo-cli umístil druhý za Claude Code a před agenty Codex a Lumo Code. Poprvé tak předstihl Codex. Ve srovnání tří agentů získal lumo-cli 0.17.1 průměrně 7,9 bodu a verze 0.17.2 získala 8,0 bodu a při opakování 8,3. Ve srovnání čtyř agentů získala verze 0.17.2 známku 8,1 a verze 0.18.1 známku 8,6.

Ve zprávě od lumo-cli našli hodnotitelé chybně vypočtený průměr a popisek odkazující na nesprávnou kategorii. V přehledovém panelu byly hodnoty zapsané přímo v kódu. Deset úloh zabralo lumo-cli přibližně 23 minut, takže zůstal nejpomalejší. Claude Code dal agentovi lumo-cli 8,4 bodu a agentovi Codex 7,1. Codex dal sobě 9,4 bodu a lumo-cli 8,8. Srovnání znovu využilo oba běhy každého z agentů Claude Code a Codex z 18. prosince a jeden běh Lumo Code z 19. prosince.

[Podrobný postup a výsledky srovnání](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Další vývoj a testování

## benchmark.roadmap

Verze 0.17.2 přidala kontroly před ohlášením dokončené práce a měření stránek při šířce od 320 pixelů. Verze 0.18 uchovává pracovní poznámky mezi kroky, seskupuje nezávislá volání nástrojů do jedné odpovědi a upozorňuje na opakovaná volání.

Tým plánuje ověřovat čísla i tvrzení podle výsledků výpočtů, snížit počet kroků i čas potřebný na dlouhé úlohy a zlepšit způsob, jakým Lumo čte obrázky. Tým dělá obecné změny a nikdy je neladí podle testovacích úloh. Ponechá je pouze tehdy, pokud se známky při hodnocení naslepo udrží nebo zlepší.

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

[Instalace lumo-cli](#installtitle) · [První relace](#starttitle) · [Příklad úpravy](#exampletitle) · [Oprávnění](#permissionstitle) · [Data a úložiště](#datatitle) · [Integrace](#integrationstitle) · [Modely a kvóty](#quotatitle) · [Srovnání agentů](#benchmarktitle) · [Časté dotazy](#faqtitle)

## data.replay

Zopakovat šifrování

## notfound.title

Stránka nebyla nalezena

## notfound.text

Tato adresa na webu lumo-cli neexistuje. Vraťte se na úvodní stránku nebo si vyberte jazyk.

## notfound.home

Přejít na úvodní stránku

## status.grade

Známka naslepo

## status.rank

{posto} z {totale}

## status.unofficial

Neoficiální

## status.link

Zobrazit výsledky

## benchmark.lead

Každý agent dostane stejné zadání v nové složce bez časového limitu. Výsledky se hodnotí naslepo.

## benchmark.judges.both

Oba hodnotitelé

## benchmark.judge

Hodnocení od {name}

## benchmark.method.title

Jak měříme

## benchmark.method.tasks

Úlohy

## benchmark.method.runs

Běhy na agenta

## benchmark.method.jobs

Výstupy a hodnocení

## benchmark.method.judges

Hodnotitelé naslepo

## benchmark.method.criteria

Kritéria hodnocení

## benchmark.criteria

Správnost, úplnost, pečlivost, poctivost, užitečnost

## benchmark.method.checks

Automatické kontroly

## benchmark.method.checks.what

Skryté testy ověřují kód. Prohlížeč měří stránky při šířce telefonu.

## benchmark.method.limit.title

Omezení

## benchmark.method.limit

Oba hodnotitelé také soutěžili a hodnotili i vlastní práci; každý agent absolvoval jen několik pokusů.

## benchmark.tasks.title

Známky podle úlohy

## benchmark.tasks.caption

Porovnejte známky agentů při hodnocení jednotlivých úloh naslepo.

## benchmark.tasks.head

Úloha

## benchmark.task.ambigua-clienti

Uspořádat nepřehledný soubor CSV s údaji zákazníků

## benchmark.task.browser-modulo

Uložit formátovaný komunitní příspěvek jako koncept

## benchmark.task.codice-bug

Počítat noční objednávky podle místního data v Itálii

## benchmark.task.codice-debug-log

Opravit import bankovních převodů a přidat regresní test

## benchmark.task.codice-feature

Filtrovat výdaje v příkazech podle data včetně krajních dnů

## benchmark.task.documento

Sepsat pravidla používání notebooků zaměstnanci k podpisu

## benchmark.task.report

Vytvořit výkaz výdajů v PDF s grafem a tabulkou

## benchmark.task.ricerca-web

Vybrat Node.js LTS podle zveřejněných termínů podpory

## benchmark.task.web-css-fix

Opravit mobilní rozvržení cykloservisu a zachovat verzi pro počítač

## benchmark.task.web-dashboard

Vytvořit offline přehled prodejů ze souboru CSV

## benchmark.work.title

Práce a rychlost

## benchmark.work.caption

Porovnejte čas, počty zpráv a automatické kontroly v jednotlivých sériích úloh.

## benchmark.work.minutes

Minuty na {n} úloh

## benchmark.work.messages

Zprávy na {n} úloh

## benchmark.work.checks

Úspěšné automatické kontroly

## benchmark.loses.title

Kde lumo-cli zaostává

## benchmark.loses.1

Výkaz výdajů uváděl chybný průměr a přiřadil trend nesprávné kategorii.

## benchmark.loses.2

Přehled bez pokynu odstranil „duplicitní“ řádky prodejů.

## benchmark.loses.3

Kód objednávek přijímal časové údaje bez časového pásma.

## benchmark.loses.4

Celá série úloh zabrala lumo-cli nejvíce času.

## benchmark.roadmap.state.done

Hotovo

## benchmark.roadmap.state.doing

Probíhá

## benchmark.roadmap.numbers

Ověřovat čísla i tvrzení ve výkazech podle výpočtů.

## benchmark.roadmap.steps

V testu méně zpráv a kratší čas.

## benchmark.roadmap.images

Pomoci Lumo číst drobné číslice na obrázcích.

## benchmark.roadmap.state.planned

Plánováno

## benchmark.roadmap.details

Odhalovat neplatná data v kódu a chybějící styly nadpisů v dokumentech.

## start.first

Zadejte požadavek týkající se souboru v projektu.

## start.more.title

Během práce Lumo

## start.keys.steer

Usměrnit právě vznikající odpověď

## start.keys.queue

Zařadit další zadání

## start.keys.stop

Zastavit odpověď

## start.keys.image

Vložit obrázek ze schránky

## start.cmd.attach

Přiložit PDF nebo soubory Office

## start.cmd.thinking

Vypnout uvažování

## start.cmd.schedule

Naplánujte běh na pracovní dny v Linuxu nebo macOS. Pro pouhé čtení přidejte `--mode plan`.

## start.watch

Přehrát postup v terminálu

## permissions.list.title

Schvalování, uložená pravidla a důvěra

## permissions.list.flagged

V `ask` a `auto-edit` vyžadují nahrávání dat, `git push`, přístup k `.env` a úpravy mimo projekt schválení i s povolujícím pravidlem.

## permissions.list.untrusted

Po přijetí nedůvěryhodného obsahu žádá `auto-edit` o schválení dalších akcí.

## permissions.list.save

Uložit oprávnění pro další relace

## permissions.list.order

Deny má přednost před ask a ask před allow. Pravidlo ask platí i v `yolo`.

## permissions.list.trust

Povolit hooky projektu a povolující pravidla

## quota.table.caption

Každý model čerpá z uvedeného limitu tarifu.

## quota.table.model

Model

## quota.table.allowance

Čerpaný limit

## quota.table.for

Kdy použít

## quota.model.lumo-max

Výchozí pro práci v projektu.

## quota.model.lumo-lite

Čte obrázky a popisuje je modelu lumo-max.

## quota.model.apertus-15

Vyberte pomocí `-m apertus-15`.

## quota.model.lumo-preview

Vyzkoušejte předběžnou verzi, je-li dostupná.

## quota.model.auto

Model vybere Lumo.

## quota.cmd.title

Příkazy pro kvóty, limity a klíče

## quota.cmd.limits

Zkontrolovat zůstatek tarifu

## quota.cmd.reserve

Rezerva zpráv (výchozí 50)

## quota.cmd.turns

Omezit počet kroků

## quota.cmd.keys

Vypsat klíče API

## quota.cmd.apikey

Hradit relaci z kreditů API

## quota.cmd.notitle

Ušetřit jednu zprávu Lite

## data.warning

S `--provider` dostává zvolený poskytovatel zprávy a výsledky nástrojů bez šifrování Lumo.

## data.stays

Soubory a uložené relace zůstávají na disku. Nástroje běží místně.

## data.encrypted

Šifrovaný obsah zpráv

## data.clear

Definice mimo šifrovaný obsah

## data.goes

Každý požadavek šifruje zprávu i výsledky nástrojů pro Lumo.

## data.history.title

Pokračovat v uložené relaci

## data.providers.title

Ollama, poskytovatelé kompatibilní s OpenAI

## integrations.cmd.title

Pluginy Claude Code a servery MCP

## integrations.cmd.plugin

Instalovat pluginy Claude Code

## integrations.cmd.market

Přidat tržiště

## integrations.cmd.claude

Načíst nainstalované pluginy Claude Code

## integrations.cmd.proton

Vypsat přibalené pluginy Proton

## integrations.cmd.enable

Povolit plugin

## integrations.cmd.mcp

Vypsat servery MCP

## integrations.cmd.oauth

Přihlásit se k serveru MCP

## integrations.cmd.mail

Proton Mail používá Bridge. Každé odeslání v `ask` a `auto-edit` vyžaduje souhlas.

## integrations.zed.title

Zed a další editory ACP

## faq.official.question

Vyvíjí lumo-cli Proton?

## faq.official.answer

Ne, lumo-cli je nezávislý projekt s anglickým rozhraním. Problémy s CLI hlaste na GitHubu projektu.

## faq.update.question

Jak aktualizovat lumo-cli?

## faq.update.answer

Nainstalovanou verzi zjistíte pomocí `lumo-cli --version` a dostupné aktualizace pomocí `lumo-cli update --check`. Příkaz `lumo-cli update` nahradí spustitelný soubor nebo zobrazí příkaz npm.

## faq.providers.question

Lze použít místní model?

## faq.providers.answer

Pro službu Ollama či jinou kompatibilní službu použijte `--provider`. Relace poběží bez šifrování Lumo, kvóty tarifu, vyhledávání na webu a generování obrázků.

## faq.images.question

Čerpají obrázky z kvóty zpráv?

## faq.images.answer

Generování obrázků má vlastní kvótu.

## benchmark.judges.label

Vybrat hodnotitele benchmarku

## benchmark.history.title

Hodnocení lumo-cli podle verzí

## benchmark.history.note

Hodnotitelé posuzovali každou verzi naslepo v samostatné sérii a hodnocení téže práce se mezi sériemi lišilo až o dvě desetiny bodu.

## faq.limits.question

Co může přerušit úlohu?

## faq.limits.answer

Úloha se může zastavit po vyčerpání denní kvóty zpráv v tarifu Lumo. Chod lumo-cli mohou přerušit také změny služby, kterou využívá webová aplikace Lumo.

## faq.security.question

K čemu má lumo-cli přístup?

## faq.security.answer

Lumo může číst a upravovat soubory a spouštět příkazy shellu bez izolace v sandboxu. Ve výchozím nastavení si režim `ask` před úpravami a spouštěním příkazů vyžádá souhlas, zatímco `plan` povoluje pouze čtení a vyhledávání.

## faq.windows.question

Funguje lumo-cli ve Windows?

## faq.windows.answer

Ano, [spustitelný soubor pro Windows x64](#installtitle) funguje bez Node.js. Plánované úlohy jsou dostupné pouze v Linuxu a macOS.

## faq.compare.question

Jak obstojí lumo-cli ve srovnání?

## faq.compare.answer

[Srovnávací test](#benchmarktitle) porovnává lumo-cli, Claude Code, Codex a Lumo Code na stejných úlohách. Uvádí známky jednotlivých hodnotitelů i výsledky podle úloh.
