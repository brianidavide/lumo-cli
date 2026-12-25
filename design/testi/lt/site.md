## hero.title

lumo-cli – neoficialus terminalo agentas darbui su Proton Lumo

## hero.lead

lumo-cli yra nepriklausomas projektas, nesusijęs su Proton. Turėdami Lumo planą arba Lumo API raktą galite skaityti ir redaguoti projekto failus, ieškoti kode ir vykdyti komandas. Šis vadovas skirtas v0.12.0 versijai.

## hero.install

[Diegimas „Linux“, „macOS“ arba „Windows“ sistemoje](#installtitle)

## a11y.skip

Pereiti prie turinio

## nav.label

Puslapio skyriai

## nav.menu

Skyriai

## nav.sections

[Pirmasis seansas](#starttitle) · [Leidimai](#permissionstitle) · [Duomenys ir saugojimas](#datatitle) · [DUK](#faqtitle)

## nav.language

Puslapio kalba

## nav.current

Lietuvių

## lang.unavailable

Vertimas dar nepaskelbtas

## copy.button

Kopijuoti į iškarpinę

## copy.done

Nukopijuota į iškarpinę

## copy.failed

Nukopijuoti nepavyko. Pažymėkite tekstą ir nukopijuokite jį patys.

## install.title

lumo-cli diegimas

## install.tabs

npm · Archyvas · Pirminis kodas

## install.npm

Įdiekite paskelbtą npm paketą naudodami Node.js 22 arba naujesnę versiją.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Norėdami įdiegti be Node.js, [atsisiųskite savo sistemai skirtą v0.12.0 archyvą](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistema | Archyvo pavadinimo pabaiga |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Išpakuokite archyvą. Įkelkite `lumo-cli` („Windows“ sistemoje – `lumo-cli.exe`) į vieną iš PATH nurodytų aplankų. Jei „macOS“ neleidžia pirmą kartą paleisti programos, vykdomojo failo aplanke įvykdykite šią komandą.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Šiai versijai sukompiliuoti iš pirminio kodo naudokite Node.js 22 arba naujesnę versiją.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Prisijungimas ir projekto seanso pradžia

## start.login

Prisijunkite iš projekto aplanko.

```sh
lumo-cli login
```

Atverkite nuorodą bet kuriame įrenginyje. Prisijungę grįžkite į terminalą. Jei po dešimties minučių baigiasi CLI skirtas laukimo laikas, pakartokite komandą.

## start.run

Patikrinkite, kokie modeliai prieinami. Jei naudojate Lumo planą, patikrinkite ir likusį žinučių skaičių. Tada pradėkite seansą.

```sh
lumo-cli status
lumo-cli
```

Kol Lumo rengia atsakymą, galite rašyti. Paspauskite Enter, kad kitame žingsnyje Lumo atsižvelgtų į jūsų žinutę. Jei tuo metu veikia įrankis, Lumo palauks, kol jis baigs darbą. Jei atsakymas baigiamas anksčiau, žinutė tampa kita užklausa. Alt+Enter įrašo žinutę į eilę kitam atsakymui. Esc sustabdo rengiamą atsakymą.

Terminalas atvaizduoja Markdown lenteles ir kodo blokus. Paspaudus Ctrl+V pridedamas paveikslas iš iškarpinės („Linux“ sistemoje reikia `wl-paste` arba `xclip`). Ilgą įklijuotą tekstą terminalas rodo suskleistą, o Lumo gauna jį visą. Iš terminalo lango antraštės matyti, kada vyksta darbas. Pagal numatytąsias nuostatas, jei atsakymo rengimas trunka ilgiau nei dešimt sekundžių, suskamba signalas.

## example.title

Kaip patvirtinti failo pakeitimą

## example.edit

Tarkime, faile `README.md` yra tik eilutė `# Setup`. Pasirinkę režimą `ask` įveskite šią užklausą.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI parodo pakeitimą ir prašo leidimo.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Paspauskite y, kad pritaikytumėte pakeitimą, arba n, kad jį atmestumėte. Perjungę režimą pamatysite, kada CLI prašo leidimo.

## demo.keys

Pakeitimo patvirtinimo klavišai

## demo.replay

Pakartoti pakeitimą

## demo.mode

| Dabartinis režimas | Mygtuko pavadinimas |
| --- | --- |
| ask | Perjungti iš ask į auto-edit |
| auto-edit | Perjungti iš auto-edit į yolo |
| yolo | Perjungti iš yolo į plan |
| plan | Perjungti iš plan į ask |

## work.files

Su `@path` pridėkite PDF arba biuro dokumentus (DOCX, ODT, XLSX, ODS ar RTF). CLI iš jų ištraukia tekstą ir gali skaityti kelis failus iš karto. Vienu įrankio iškvietimu galima atlikti kelis pakeitimus tame pačiame faile. Dokumentai įrašomi Markdown ir Word formatais, o paprašius – ir PDF formatu. Skaidrės įrašomos PowerPoint formatu, o sugeneruoti paveikslai – į aplanką `./lumo-images/`.

Rengdami tekstą, galite paprašyti Lumo perskaityti du juodraščius, palyginti jų teiginius ir įrašyti santrauką. Tyrimams reikalingos informacijos Lumo gali ieškoti internete per Proton. Vietinės `fetch_url` užklausos gali pasiekti localhost ir privačiojo tinklo adresus.

Pagal numatytąsias nuostatas samprotavimas įjungtas visoms užklausoms. Jį išjungsite komanda `/thinking`. Kai darbą sudaro keli žingsniai, Lumo terminale rodo užduočių sąrašą (`todo_write`). Ilgai trunkančias komandas, pavyzdžiui, projekto kompiliavimą, galima vykdyti fone. Uždarius CLI, foninės užduotys sustoja.

## work.schedules

„Linux“ arba „macOS“ sistemoje projekto aplanke įvykdykite šią komandą, kad darbo dienomis 9 val. ryto būtų siunčiama užklausa atnaujinti TODO.md.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Užduotys vykdomos naudojant jūsų Lumo planą. Jas paleidžia crontab. „Linux“ sistemoje atsarginis variantas yra systemd naudotojo laikmatis. Numatytasis režimas `auto-edit` leidžia redaguoti projekto failus. Jei reikia tik skaityti, naudokite `--mode plan`. Be naudotojo priežiūros CLI atsisako vykdyti apvalkalo komandas, įrankių veiksmus tinkle ir visus veiksmus, kuriems reikia patvirtinimo.

## permissions.title

Pasirinkite, ką Lumo gali keisti

## permissions.modes

Norėdami seanso metu perjungti režimą, paspauskite Shift+Tab arba naudokite `/mode`.

| Režimas | Vietiniai įrankiai |
| --- | --- |
| `ask` (numatytasis) | Skaito failus. Prieš juos keisdama ar vykdydama apvalkalo komandas, CLI prašo leidimo. |
| `auto-edit` | Atlieka įprastus pakeitimus. Prieš vykdydama apvalkalo komandas, CLI prašo leidimo. |
| `yolo` | Praleidžia įtaisytąsias patvirtinimo užklausas ir išvestyje pažymi rizikingus veiksmus. |
| `plan` | Skaito ir ieško. |

## permissions.try

Pasirinkite režimą ir dar kartą išbandykite tuos pačius šešis įrankių iškvietimus.

## permissions.web

Pridėti į šį seansą turinio iš interneto.

## permissions.guards

Režimais `ask` ir `auto-edit` pažymėtus veiksmus reikia patvirtinti, net jei galioja `allow` taisyklė. Tarp jų – duomenų įkėlimas, užklausos privačiais adresais, `git push`, administratoriaus komandos, prieiga prie prisijungimo duomenų ar `.env` failų ir failų keitimas už projekto ribų. Jei nėra kam jų patvirtinti, CLI atsisako juos vykdyti. Šios patikros neizoliuoja apvalkalo.

Kai į seansą patenka nepatikimo išorinio turinio, režimu `auto-edit` CLI prašo leidimo prieš tolesnius veiksmus. Iš išorinių failų ir MCP rezultatų CLI pašalina nematomus valdymo ženklus.

## permissions.rules

Gavę įprastą patvirtinimo užklausą, paspauskite `s`, kad faile `.lumo/settings.local.json` išsaugotumėte leidžiančią taisyklę vėlesniems seansams. Claude Code leidimų taisyklėse `deny` turi pirmenybę prieš `ask`, o `ask` – prieš `allow`. Aiškiai nurodyta `ask` taisyklė arba įvykių apdorojimo procedūra gali reikalauti patvirtinimo net ir režimu `yolo`.

## permissions.trust

Projekto aplanke įvykdykite `lumo-cli trust`, kad įjungtumėte jo įvykių apdorojimo procedūras ir leidžiančias taisykles. Projekto ask ir deny taisyklės galioja ir iki tol.

## data.title

Ką gauna Lumo ir kas lieka diske

## data.machine

Šiame kompiuteryje

## data.lumo

Siunčiama į Lumo

## data.network

Per Lumo seansą failų ir apvalkalo įrankiai veikia vietoje ir siunčia rezultatus į Lumo. Kiekvienai Lumo pokalbio užklausai CLI užšifruoja žinučių turinį nauju AES-GCM raktu ir užšifruoja patį raktą Lumo paslaugai.

Įrankių aprašai, įskaitant MCP aprašus, nepatenka į šifruojamą užklausos turinį. Nerašykite į juos slaptų duomenų. Įvykių apdorojimo procedūros ir MCP serveriai gali susisiekti su kitomis paslaugomis. [Protokolo aprašas (italų kalba)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Pasirinkus `--provider`, nurodyta su OpenAI suderinama paslauga gauna žinutes ir įrankių rezultatus JSON formatu be Lumo žinučių šifravimo. Pavyzdžiui, peržiūrėkite Ollama modelių sąrašą ir pradėkite seansą.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Savo paslaugas nurodykite faile `~/.config/lumo-cli/providers.json`. Vietiniams įrankiams reikia modelio, palaikančio įrankių iškvietimą. Pasirinkus kitą teikėją, neveikia Lumo kvotos, paieška internete, paveikslų generavimas ir galimybė tęsti nutrūkusias užduotis.

## data.history

Pagal numatytąsias nuostatas po kiekvieno žingsnio CLI įrašo seansą nešifruotu JSON formatu aplanke `~/.config/lumo-cli/sessions/`. Jei programa netikėtai nutraukė darbą, su `-r <session-id>` galite tęsti seansą nuo paskutinio įrašyto žingsnio. Nutrūkus ryšiui su Lumo, CLI maždaug dvi minutes bando pakartoti žingsnį. Paspaudę Esc nutrauksite laukimą.

Seansai nesinchronizuojami su žiniatinklio programa. Jei nenorite įrašyti pokalbio, pradėkite seansą su `--no-save`. Seansą pavadinkite naudodami `-n` arba `/rename`. Su `-c` tęskite paskutinį šio aplanko seansą.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Numatytasis eksporto formatas yra Markdown. Lumo gali ieškoti ankstesniuose šio aplanko seansuose ir juos skaityti. Seanso pradžioje Lumo iš `~/.config/lumo-cli/projects/<project>/memory/` nuskaito ankstesnius projekto sprendimus ir nuostatas. Juos peržiūrėsite komanda `/memory`.

Bendrąsias instrukcijas Lumo skaito iš `LUMO.md` (arba `CLAUDE.md`) ir `AGENTS.md` failų, pradėdamas nuo saugyklos šakninio aplanko ir baigdamas darbiniu aplanku. Pirmąjį `LUMO.md` failą sukursite komanda `/init`.

## integrations.title

Integracija su Claude Code, Proton Mail ir redaktoriais

## integrations.claude

lumo-cli skaito Claude Code formatų įvykių apdorojimo procedūras, MCP serverių aprašus, pagalbinių agentų, pasvirojo brūkšnio komandų, leidimų ir papildinių nustatymus. Ji taip pat įkelia Agent Skills. Claude Code įdiegti papildiniai programoje lumo-cli lieka išjungti. Juos galite įjungti parinktimi `--claude-plugins` arba nuostata `claudePlugins`.

Norėdami įdiegti papildinį tiesiogiai, įvykdykite `lumo-cli plugin add owner/repo`. Jei diegiate iš papildinių katalogo, pirmiausia įvykdykite `lumo-cli plugin marketplace add owner/repo`, tada `lumo-cli plugin add name@marketplace`. Pagal numatytąsias nuostatas iš Git įdiegti papildiniai atnaujinami kartą per dieną, kai pradedamas interaktyvus seansas. Papildinio nuostatas, skirtas lumo-cli, galima įrašyti į neprivalomą manifesto failą `.lumo-plugin/plugin.json`.

Kartu pateikiamuose 15 Proton papildinių yra 68 gebėjimai iš Lumo programų. Iš pradžių visi papildiniai išjungti. Jų sąrašą parodys `lumo-cli proton-plugins`. Papildinį galima įjungti komanda `lumo-cli proton-plugins enable engineering`.

Serveriams patikrinti naudokite `lumo-cli mcp list`, o norėdami prisijungti naršyklėje per OAuth – `lumo-cli mcp login <name>`. Jei serveriai siūlo daug įrankių, Lumo gali prireikus juos rasti ir įjungti.

## integrations.mail

Įvykdykite `lumo-cli mcp add proton-mail`. Kai bus paprašyta, įveskite Proton Mail Bridge pateiktą naudotojo vardą ir slaptažodį. Bridge iššifruoja paštą šiame kompiuteryje. Lumo gali pateikti laiškų sąrašą, juose ieškoti ir juos skaityti. CLI laiškus laiko išoriniu turiniu. Režimais `ask` ir `auto-edit` prieš siųsdama laišką CLI kaskart prašo patvirtinimo. Režimu `yolo` šią užklausą ji praleidžia.

## integrations.zed

Zed ir kiti Agent Client Protocol (ACP) palaikantys redaktoriai paleidžia `lumo-cli --acp` ir bendrauja per standartinę įvestį ir išvestį. Vieną kartą prisijunkite terminale, tada pridėkite Lumo įrašą į Zed failą `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programos, naudojančios Claude Code JSON formatą, kuriame įrašai atskiriami naujomis eilutėmis, gali paleisti CLI su šiomis parinktimis.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Reasonance konfigūracijos pavyzdys](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeliai, kvota ir API kreditai

## quota.models

Numatytasis modelis yra `lumo-max`. Naudojant planą, būsenos eilutėje atskirai rodomi Max ir Lite žinučių likučiai. Modeliai `lumo-lite`, `apertus-15`, `lumo-preview` ir `auto` naudoja Lite kvotą. Preview prieinamumas gali keistis. Lite aprašo naujus paveikslus modeliui Max. Kiekvienam žingsniui su naujais paveikslais sunaudojama viena Lite žinutė. Paveikslams generuoti skirta atskira kvota.

## quota.apikey

Prisijungus su planu, `lumo-cli keys` parodo raktus ir jų galiojimo pabaigos datas. Komanda `lumo-cli keys create "laptop"` vieną kartą parodo naują raktą, o `lumo-cli keys delete laptop` jį pašalina. Norėdami vietoj numatytojo plano naudoti API kreditus, įrašykite raktą su `lumo-cli keys add` ir pasirinkite jį naudodami `lumo-cli --auth api-key`. Įvedamas raktas nerodomas. Komandai raktą taip pat galima perduoti konvejeriu. Komanda `lumo-cli keys forget` pašalina įrašytą raktą iš šio kompiuterio.

Naudojant raktą, būsenos eilutėje rodoma, kiek API kreditų išleista per šį seansą. Prisijungus su planu, joje taip pat rodomas kreditų likutis arba per mėnesį išleistų kreditų skaičius, atsižvelgiant į tai, kokius duomenis pateikia Proton. Mėnesio išlaidas patikrinkite komanda `lumo-cli status`.

## quota.rounds

Kiekvienas vykdymo ciklas sunaudoja vieną plano žinutę. Tai galioja ir kiekvienam pagalbinio agento žingsniui. Automatinei antraštei sukurti reikia vienos Lite žinutės. Naudokite `--no-title`, jei antraštės nereikia. Įvedę `/limits` patikrinsite, kiek plane liko žinučių.

Lumo naudoja įrankius tol, kol galės atsakyti. Pagal numatytąsias nuostatas žingsnių skaičius neribojamas. Lumo sustoja, kai penktas toks pat įrankio iškvietimas duoda tą patį rezultatą. Darbas taip pat sustoja, kai likusių plano žinučių skaičius pasiekia nustatytą atsargą (pagal numatytąsias nuostatas – 50) arba nukrinta žemiau jos. Interaktyviame seanse Lumo klausia, ar tęsti. Žinučių atsargą nustatykite su `--quota-reserve <n>`, o žingsnių ribą – su `--max-turns <n>`.

Lumo pratęsia atsakymus, nutrūkusius dėl ilgio ribos. Būsenos eilutė rodo, kokia konteksto dalis užimta, įskaitant paveikslus. Pasiekusi numatytąją 85 % ribą, CLI pašalina senus paveikslus ir įrankių rezultatus nenaudodama žinučių. Prireikus ji apibendrina ankstesnį pokalbį už vieną plano žinutę ir išsaugo užklausą bei paskutinius žingsnius. Jei žingsnis vis tiek netelpa į konteksto langą, CLI atlaisvina vietos ir jį pakartoja. Seanso metu su `read_output` galima gauti praleistas ilgų rezultatų dalis.

## quota.try

Pakartoti užklausą

## quota.limits

Projekto autoriai įspėja, kad įprastą mastą gerokai viršijantis naudojimas gali būti laikomas pertekliniu. Paslaugos pakeitimai gali sutrikdyti CLI darbą. [Projekto planas](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Jei naudojate planą, paskutinį atsakymą įvertinkite su `/feedback up` arba `/feedback down`. Proton gauna užklausą ir atsakymą tik jums sutikus. Naudokite `/sign on`, kad paprastose `git commit` komandose Lumo būtų nurodytas kaip bendraautoris.

## benchmark.title

Agentų palyginimas

## benchmark.caption

Lentelėje pateikti keturių agentų dešimties užduočių aklojo vertinimo balų ir užimtų vietų vidurkiai, naudoti modeliai ir prieigos būdai.

## benchmark.results

Kiekvienas agentas gauna tą pačią užklausą ir tuos pačius failus naujame aplanke. Laikas ir žingsnių skaičius neribojami. Automatinės patikros priklauso nuo užduoties. Pavyzdžiui, vykdomi paslėpti testai arba matuojami puslapiai telefono pločio ekrane. Claude Code ir Codex atskirai atsitiktine tvarka peržiūri darbus nežinodami jų autorių, skiria nuo 0 iki 10 balų ir paskirsto vietas. Kaskart taip pat įrašomi agento samprotavimai, įrankių iškvietimai ir rezultatai.

| Agentas | Aklojo vertinimo balas (0–10) | Vidutinė vieta | Modelis ir prieiga |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

2026 m. gruodžio 20 d. palyginimas apėmė dešimt užduočių. Kiekvienas agentas kiekvieną užduotį atliko po du kartus. Pagal abiejų vertintojų balų vidurkį lumo-cli užėmė antrą vietą po Claude Code, aplenkusi Codex ir Lumo Code. Tai pirmas kartas, kai lumo-cli aplenkė Codex. Lyginant tris agentus, lumo-cli 0.17.1 vidutiniškai gavo 7,9 balo, o 0.17.2 – 8,0 balo ir 8,3 balo pakartojus bandymą. Lyginant keturis agentus, 0.17.2 gavo 8,1 balo, o 0.18.1 – 8,6 balo.

Vertintojai lumo-cli ataskaitoje rado klaidingą vidurkį, o iliustracijos apraše buvo nurodyta ne ta kategorija. Suvestinės skaičiai buvo įrašyti tiesiai į kodą. Dešimčiai užduočių lumo-cli ir toliau sugaišo daugiausia laiko – apie 23 minutes. Claude Code skyrė lumo-cli 8,4 balo, o Codex – 7,1. Codex sau skyrė 9,4 balo, o lumo-cli – 8,8. Palyginimui pakartotinai panaudoti abiejų gruodžio 18 d. Claude Code bandymų, abiejų tos pačios dienos Codex bandymų ir vieno gruodžio 19 d. Lumo Code bandymo rezultatai.

[Išsamus palyginimo metodikos ir rezultatų aprašas](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Tolesnių darbų planas

## benchmark.roadmap

Nuo 0.17.2 versijos lumo-cli patikrina darbą prieš pranešdama, kad jį baigė, ir matuoja puslapius nuo 320 pikselių pločio. 0.18 versija išsaugo darbo užrašus tarp žingsnių, nepriklausomus įrankių iškvietimus sugrupuoja viename atsakyme ir įspėja apie pasikartojančius iškvietimus.

Projekto autoriai planuoja pagal skaičiavimus tikrinti skaičius ir teiginius, mažinti ilgų užduočių žingsnių skaičių bei trukmę ir tobulinti Lumo gebėjimą skaityti vaizdus. Pakeitimų autoriai niekada nederina prie palyginimo užduočių. Bendro pobūdžio pakeitimus jie palieka tik tada, kai aklojo vertinimo balai išlieka tokie patys arba pagerėja.

## faq.title

Dažniausiai užduodami klausimai

## faq.cost.question

Ar lumo-cli yra mokama, ar jai reikia API kreditų?

## faq.cost.answer

CLI yra nemokama atvirojo kodo programa. Pagal numatytąsias nuostatas CLI ir Lumo žiniatinklio programa naudoja tą pačią plano kvotą. Naudojant Lumo API raktą išskaičiuojami API kreditai.

## faq.password.question

Kas tvarko mano Proton slaptažodį?

## faq.password.answer

Prie Proton prisijungiate naršyklėje. Proton tvarko jūsų slaptažodį, dviejų veiksnių tapatumo patvirtinimą ir prieigos raktus. CLI gauna seanso atpažinimo ženklus.

## faq.tokens.question

Kur CLI saugo mano prisijungimo atpažinimo ženklus?

## faq.tokens.answer

Jei prieinama macOS Keychain arba Linux Secret Service saugykla, CLI ją naudoja. „Windows“ sistemoje arba kai raktinės nėra, CLI įrašo atpažinimo ženklus į ~/.config/lumo-cli/session.json. Įrašytam Lumo API raktui naudojama ta pati saugykla, o saugant faile naudojamas api-key.json. Norėdami patikrinti, kuri saugykla naudojama, įvykdykite lumo-cli status.

## footer.install

[Įdiekite lumo-cli savo sistemoje.](#installtitle)

## footer.project

Įvykdykite `lumo-cli --version`, kad sužinotumėte įdiegtą versiją, arba `lumo-cli update --check`, kad patikrintumėte, ar yra naujesnė. Komanda `lumo-cli update` pakeičia atskirai įdiegtą vykdomąjį failą arba parodo npm komandą. CLI komandos, pranešimai ir žinynas pateikiami anglų kalba.

[Pirminis kodas](https://github.com/brianidavide/lumo-cli) · [v0.12.0 komandų žinynas](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Laidos](https://github.com/brianidavide/lumo-cli/releases) · [Pranešti apie problemą](https://github.com/brianidavide/lumo-cli/issues) · [Kaip prisidėti](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only licencija](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Įdiegti lumo-cli](#installtitle) · [Pirmasis seansas](#starttitle) · [Pakeitimo pavyzdys](#exampletitle) · [Leidimai](#permissionstitle) · [Duomenys ir saugojimas](#datatitle) · [Integracija](#integrationstitle) · [Modeliai ir kvota](#quotatitle) · [Agentų palyginimas](#benchmarktitle) · [DUK](#faqtitle)

## data.replay

Pakartoti šifravimą

## notfound.title

Puslapio rasti nepavyko

## notfound.text

Tokio adreso lumo-cli svetainėje nėra. Grįžkite į pradžios puslapį arba pasirinkite kalbą.

## notfound.home

Į pradžios puslapį

## status.grade

Aklasis balas

## status.rank

{posto} iš {totale}

## status.unofficial

Neoficialus

## status.link

Žiūrėti palyginimą

## benchmark.lead

Kiekvienas agentas gauna tą pačią užklausą naujame aplanke be laiko apribojimų. Vertintojai balus skiria nežinodami autorių.

## benchmark.judges.both

Abu vertintojai

## benchmark.judge

Vertintojo {name} balas

## benchmark.method.title

Vertinimo metodika

## benchmark.method.tasks

Užduotys

## benchmark.method.runs

Bandymų agentui

## benchmark.method.jobs

Darbai ir vertinimai

## benchmark.method.judges

Aklieji vertintojai

## benchmark.method.criteria

Vertinimo kriterijai

## benchmark.criteria

Teisingumas, išsamumas, kruopštumas, sąžiningumas, naudingumas

## benchmark.method.checks

Automatinės patikros

## benchmark.method.checks.what

Paslėpti testai tikrina kodą. Naršyklėje puslapiai matuojami telefono ekrano pločiu.

## benchmark.method.limit.title

Ribotumai

## benchmark.method.limit

Abu vertintojai patys varžėsi ir vertino ir savo darbą, o kiekvienas agentas atliko vos kelis bandymus.

## benchmark.tasks.title

Balai pagal užduotį

## benchmark.tasks.caption

Palyginkite agentų aklojo vertinimo balus pagal užduotį.

## benchmark.tasks.head

Užduotis

## benchmark.task.ambigua-clienti

Sutvarkyti netvarkingą CSV failą su klientų duomenimis

## benchmark.task.browser-modulo

Išsaugoti suformatuotą bendruomenės įrašą kaip juodraštį

## benchmark.task.codice-bug

Suskaičiuoti naktinius užsakymus pagal datą Italijos laiku

## benchmark.task.codice-debug-log

Pataisyti banko pavedimų importą ir pridėti regresijos testą

## benchmark.task.codice-feature

Pridėti išlaidų komandoms pradžios ir pabaigos datas įtraukiančius filtrus

## benchmark.task.documento

Parašyti nešiojamųjų kompiuterių naudojimo taisykles darbuotojams pasirašyti

## benchmark.task.report

Parengti PDF išlaidų ataskaitą su diagrama ir lentele

## benchmark.task.ricerca-web

Pasirinkti Node.js LTS laidą pagal paskelbtas palaikymo datas

## benchmark.task.web-css-fix

Pataisyti dviračių dirbtuvių mobiliąją svetainę išsaugant kompiuterio rodinį

## benchmark.task.web-dashboard

Iš CSV sukurti be interneto veikiančią pardavimo suvestinę

## benchmark.work.title

Darbas ir sparta

## benchmark.work.caption

Palyginkite užduočių serijų trukmę, pranešimų skaičių ir automatines patikras.

## benchmark.work.minutes

Minutės (užduotys: {n})

## benchmark.work.messages

Pranešimai (užduotys: {n})

## benchmark.work.checks

Sėkmingos automatinės patikros

## benchmark.loses.title

Kur lumo-cli dar atsilieka

## benchmark.loses.1

Išlaidų ataskaitoje vidurkis buvo klaidingas, o tendencija priskirta kitai kategorijai.

## benchmark.loses.2

Iš pardavimo suvestinės be nurodymo pašalintos „pasikartojančios“ eilutės.

## benchmark.loses.3

Užsakymų kodas priėmė laiko žymas be laiko juostos.

## benchmark.loses.4

Užduočių serijas lumo-cli atliko lėčiausiai.

## benchmark.roadmap.state.done

Atlikta

## benchmark.roadmap.state.doing

Vykdoma

## benchmark.roadmap.numbers

Tikrinti ataskaitos skaičius ir teiginius pagal skaičiavimus.

## benchmark.roadmap.steps

Teste prireikė mažiau pranešimų ir laiko.

## benchmark.roadmap.images

Padėti Lumo perskaityti smulkius skaitmenis vaizduose.

## benchmark.roadmap.state.planned

Planuojama

## benchmark.roadmap.details

Aptikti netinkamas datas kode ir trūkstamus antraščių stilius dokumentuose.

## start.first

Įveskite užklausą apie projekto failą.

## start.more.title

Kol Lumo dirba

## start.keys.steer

Pakreipkite rengiamą atsakymą kita linkme

## start.keys.queue

Eilėn įrašykite kitą užklausą

## start.keys.stop

Sustabdykite šį atsakymą

## start.keys.image

Įklijuokite vaizdą iš iškarpinės

## start.cmd.attach

Pridėkite PDF arba Office failus

## start.cmd.thinking

Išjunkite samprotavimą

## start.cmd.schedule

Suplanuokite vykdymą darbo dienomis Linux arba macOS sistemoje. Tik skaitymui pridėkite `--mode plan`.

## start.watch

Stebėkite šiuos žingsnius terminale

## permissions.list.title

Patvirtinimai, išsaugotos taisyklės ir pasitikėjimas

## permissions.list.flagged

Režimais `ask` ir `auto-edit` failams įkelti, vykdyti `git push`, pasiekti `.env` ar redaguoti už projekto ribų reikia patvirtinimo net turint leidimo taisyklę.

## permissions.list.untrusted

Į seansą patekus nepatikimam turiniui, `auto-edit` prieš tolesnius veiksmus prašo patvirtinimo.

## permissions.list.save

Išsaugokite leidimą būsimiems seansams

## permissions.list.order

Deny svarbiau už ask, o ask – už allow. Taisyklė ask galioja ir režimu `yolo`.

## permissions.list.trust

Įjunkite projekto kablius ir leidimo taisykles

## quota.table.caption

Kiekvienas modelis naudoja nurodytą plano kvotą.

## quota.table.model

Modelis

## quota.table.allowance

Naudojama kvota

## quota.table.for

Kada naudoti

## quota.model.lumo-max

Numatytasis darbui su projektais.

## quota.model.lumo-lite

Skaito vaizdus ir aprašo juos modeliui lumo-max.

## quota.model.apertus-15

Pasirinkite naudodami `-m apertus-15`.

## quota.model.lumo-preview

Išbandykite peržiūros versiją, kai ji prieinama.

## quota.model.auto

Leiskite Lumo pasirinkti modelį.

## quota.cmd.title

Kvotų, ribų ir raktų komandos

## quota.cmd.limits

Patikrinkite plano likutį

## quota.cmd.reserve

Pranešimų rezervas (numatyta 50)

## quota.cmd.turns

Nustatykite žingsnių ribą

## quota.cmd.keys

Išvardykite API raktus

## quota.cmd.apikey

Už seansą mokėkite API kreditais

## quota.cmd.notitle

Sutaupykite vieną Lite pranešimą

## data.warning

Naudojant `--provider`, pasirinktas teikėjas gauna pranešimus ir įrankių rezultatus be Lumo šifravimo.

## data.stays

Failai ir išsaugoti seansai lieka diske. Įrankiai veikia vietoje.

## data.encrypted

Šifruotas pranešimų turinys

## data.clear

Aprašai už šifruoto turinio ribų

## data.goes

Kiekvienoje užklausoje pranešimas ir įrankių rezultatai užšifruojami Lumo.

## data.history.title

Tęskite išsaugotą seansą

## data.providers.title

Ollama, OpenAI palaikantys teikėjai

## integrations.cmd.title

Claude Code papildiniai ir MCP serveriai

## integrations.cmd.plugin

Įdiekite Claude Code papildinius

## integrations.cmd.market

Pridėkite papildinių prekyvietę

## integrations.cmd.claude

Įkelkite įdiegtus Claude Code papildinius

## integrations.cmd.proton

Išvardykite pridėtus Proton papildinius

## integrations.cmd.enable

Įjunkite vieną

## integrations.cmd.mcp

Išvardykite MCP serverius

## integrations.cmd.oauth

Prisijunkite prie MCP serverio

## integrations.cmd.mail

Proton Mail naudoja Bridge. Režimais `ask` ir `auto-edit` kiekvieną siuntimą reikia patvirtinti.

## integrations.zed.title

Zed ir kiti ACP redaktoriai

## faq.official.question

Ar lumo-cli sukūrė Proton?

## faq.official.answer

Ne, lumo-cli yra nepriklausomas projektas su angliška sąsaja. Apie CLI problemas praneškite projekto GitHub klaidų sekimo sistemoje.

## faq.update.question

Kaip atnaujinti lumo-cli?

## faq.update.answer

Įdiegtą versiją patikrinkite komanda `lumo-cli --version`, naujas laidas – `lumo-cli update --check`. Paleiskite `lumo-cli update`, kad pakeistumėte vykdomąjį failą arba peržiūrėtumėte npm komandą.

## faq.providers.question

Ar galiu naudoti vietinį modelį?

## faq.providers.answer

Pasirinkite Ollama ar kitą suderinamą paslaugą naudodami `--provider`. Seansas veiks be Lumo šifravimo, plano kvotos, paieškos žiniatinklyje ir vaizdų generavimo.

## faq.images.question

Ar vaizdų generavimas eikvoja pranešimų kvotą?

## faq.images.answer

Vaizdų generavimui skirta atskira kvota.

## benchmark.judges.label

Pasirinkite palyginimo vertintojus

## benchmark.history.title

lumo-cli versijų įvertinimai

## benchmark.history.note

Kiekviena versija buvo vertinama aklai atskiroje bandymų serijoje, o už tą patį darbą skirtų įvertinimų skirtumas tarp serijų siekė iki dviejų dešimtųjų balo.

## faq.limits.question

Kas gali nutraukti užduotį?

## faq.limits.answer

Užduotis gali nutrūkti išnaudojus Lumo plano dienos pranešimų kvotą. Paslaugos, kuria naudojasi Lumo žiniatinklio programa, pakeitimai taip pat gali sutrikdyti lumo-cli veikimą.

## faq.security.question

Ką gali pasiekti lumo-cli?

## faq.security.answer

Lumo gali skaityti ir redaguoti failus bei vykdyti apvalkalo komandas be izoliuotos aplinkos. Numatytasis režimas `ask` prašo patvirtinimo prieš redaguojant failus ar vykdant komandas, o `plan` leidžia tik skaityti ir ieškoti.

## faq.windows.question

Ar lumo-cli veikia sistemoje Windows?

## faq.windows.answer

Taip, [Windows x64 vykdomasis failas](#installtitle) veikia be Node.js. Suplanuotos užduotys galimos tik Linux ir macOS sistemose.

## faq.compare.question

Kaip lumo-cli sekasi tarp kitų agentų?

## faq.compare.answer

[Bandymuose](#benchmarktitle) lumo-cli lyginama su Claude Code, Codex ir Lumo Code atliekant tas pačias užduotis. Pateikiami kiekvieno vertintojo skirti balai ir kiekvienos užduoties rezultatai.
