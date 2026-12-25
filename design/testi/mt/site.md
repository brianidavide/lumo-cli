## hero.title

lumo-cli, aġent mhux uffiċjali biex tuża Proton Lumo mit-terminal

## hero.lead

lumo-cli huwa proġett indipendenti u mhuwiex affiljat ma’ Proton. Bil-pjan Lumo tiegħek jew b’ċavetta tal-API ta’ Lumo tista’ taqra u teditja l-fajls tal-proġett, tfittex fil-kodiċi u tħaddem kmandi. Din il-gwida tkopri l-verżjoni v0.12.0.

## hero.install

[Installa fuq Linux, macOS jew Windows](#installtitle)

## a11y.skip

Mur għall-kontenut

## nav.label

Taqsimiet tal-paġna

## nav.menu

Taqsimiet

## nav.sections

[L-ewwel sessjoni](#starttitle) · [Permessi](#permissionstitle) · [Data u ħżin](#datatitle) · [Mistoqsijiet frekwenti](#faqtitle)

## nav.language

Lingwa tal-paġna

## nav.current

Malti

## lang.unavailable

It-traduzzjoni għadha mhix lesta

## copy.button

Ikkopja fil-clipboard

## copy.done

Ikkupjat fil-clipboard

## copy.failed

L-ikkupjar ma rnexxiex. Agħżel it-test u kkopjah manwalment.

## install.title

Installa lumo-cli

## install.tabs

npm · Arkivju · Kodiċi sors

## install.npm

Installa l-pakkett ippubblikat fuq npm b’Node.js 22 jew b’verżjoni aktar ġdida.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Biex tinstalla mingħajr Node.js, [niżżel l-arkivju ta’ v0.12.0 għas-sistema tiegħek](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistema | L-aħħar parti ta’ isem l-arkivju |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Oħroġ il-fajls mill-arkivju. Poġġi `lumo-cli` (`lumo-cli.exe` fuq Windows) f’direttorju fil-PATH tiegħek. Jekk macOS jimblokka l-programm l-ewwel darba li tiftħu, ħaddem dan il-kmand mill-fowlder tal-fajl eżegwibbli.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Ibni din il-verżjoni mill-kodiċi sors b’Node.js 22 jew b’verżjoni aktar ġdida.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Idħol fil-kont u ibda sessjoni tal-proġett

## start.login

Idħol fil-kont mill-fowlder tal-proġett tiegħek.

```sh
lumo-cli login
```

Iftaħ il-link fuq kwalunkwe apparat. Wara li tidħol, erġa’ lura fit-terminal. Jekk jgħaddu l-għaxar minuti li tistenna s-CLI, erġa’ ħaddem il-kmand.

## start.run

Ara liema mudelli hemm u, jekk tuża pjan Lumo, kemm fadal messaġġi. Imbagħad ibda sessjoni.

```sh
lumo-cli status
lumo-cli
```

Ikteb waqt li Lumo jkun qed jaħdem. Agħfas Enter biex Lumo jqis il-messaġġ fil-pass li jmiss tat-tweġiba, wara li tlesti kwalunkwe għodda li tkun qed taħdem. Jekk it-tweġiba tintemm qabel, il-messaġġ isir it-talba li jmiss. Alt+Enter iżomm il-messaġġ fil-kju għat-tweġiba li jmiss. Esc iwaqqaf it-tweġiba li tkun għaddejja.

It-terminal juri t-tabelli u l-blokok tal-kodiċi fil-format Markdown. Ctrl+V jehmeż immaġni mill-clipboard (fuq Linux teħtieġ `wl-paste` jew `xclip`). Meta twaħħal test twil, fuq l-iskrin jidher imqassar u għand Lumo jasal sħiħ. It-titlu tat-terminal juri meta jkun għaddej ix-xogħol. B’mod awtomatiku, jekk tweġiba ddum aktar minn għaxar sekondi, it-terminal jagħti sinjal bil-ħoss.

## example.title

Eżempju ta’ kif tapprova bidla f’fajl

## example.edit

Ejja ngħidu li `README.md` fih biss `# Setup`. Fil-modalità `ask`, daħħal din it-talba.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Is-CLI turi l-bidla u titlob il-permess.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Agħfas y biex tapplika l-bidla jew n biex tirrifjutaha. Tista’ wkoll tibdel il-modalità biex tara meta s-CLI titlob il-permess.

## demo.keys

Tasti għall-approvazzjoni tal-bidla

## demo.replay

Erġa’ uri l-bidla

## demo.mode

| Modalità attwali | Tikketta tal-buttuna |
| --- | --- |
| ask | Aqleb minn ask għal auto-edit |
| auto-edit | Aqleb minn auto-edit għal yolo |
| yolo | Aqleb minn yolo għal plan |
| plan | Aqleb minn plan għal ask |

## work.files

Ehmeż fajls PDF jew Office (DOCX, ODT, XLSX, ODS jew RTF) b’`@path`. Is-CLI tiġbed it-test minnhom u tista’ taqra diversi fajls flimkien. B’sejħa waħda tista’ tagħmel diversi bidliet fl-istess fajl. Id-dokumenti jinħażnu fil-formati Markdown u Word, u fil-format PDF jekk titlobu. Is-slajds jinħażnu fil-format PowerPoint u l-immaġnijiet iġġenerati jmorru f’`./lumo-images/`.

Għal xogħol ta’ kitba, itlob lil Lumo jaqra żewġ abbozzi, iqabbel dak li jsostnu u jikteb sommarju f’fajl. Għar-riċerka, Lumo jista’ jfittex fuq il-web permezz ta’ Proton. It-talbiet lokali ta’ `fetch_url` jistgħu jilħqu localhost u indirizzi privati tan-network.

Ir-raġunament ikun attiv b’mod prestabbilit għal kull talba. Uża `/thinking` biex titfih. Għal xogħol li jsir f’diversi passi, Lumo juri l-lista tal-kompiti tiegħu (`todo_write`) fit-terminal. Kmandi li jieħdu l-ħin, bħal dawk li jibnu l-proġett, jistgħu jitħaddmu fl-isfond. Meta s-CLI tieqaf, il-kompiti li jkunu qed jaħdmu fl-isfond jieqfu.

## work.schedules

Fuq Linux jew macOS, ħaddem dan il-kmand mill-fowlder tal-proġett biex titlob aġġornament ta’ TODO.md fid-9 ta’ filgħodu mit-Tnejn sal-Ġimgħa.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Dawn il-kompiti jużaw il-pjan Lumo tiegħek. Jibdihom crontab, jew, fuq Linux, tajmer tal-utent ta’ systemd bħala alternattiva. Il-modalità prestabbilita `auto-edit` tippermetti bidliet fil-proġett. Uża `--mode plan` għal xogħol ta’ qari biss. Meta l-kompiti jitħaddmu mingħajr sorveljanza, jirrifjutaw kmandi tax-shell, azzjonijiet tal-għodod fuq in-network u kull azzjoni li teħtieġ approvazzjoni.

## permissions.title

Agħżel x’jista’ jbiddel Lumo

## permissions.modes

Agħfas Shift+Tab jew uża `/mode` biex tibdel il-modalità waqt sessjoni.

| Modalità | Għodod lokali |
| --- | --- |
| `ask` (prestabbilita) | Taqra l-fajls. Titlob permess qabel bidliet u kmandi tax-shell. |
| `auto-edit` | Tagħmel bidliet ordinarji. Titlob permess qabel kmandi tax-shell. |
| `yolo` | Taqbeż it-talbiet għall-approvazzjoni integrati fis-CLI u timmarka l-azzjonijiet riskjużi fir-riżultat. |
| `plan` | Taqra u tfittex. |

## permissions.try

Agħżel modalità biex terġa’ tipprova l-istess sitt sejħiet lill-għodod.

## permissions.web

Żid kontenut mill-web ma’ din is-sessjoni.

## permissions.guards

Fil-modalitajiet `ask` u `auto-edit`, l-azzjonijiet immarkati jeħtieġu approvazzjoni anke meta jkun hemm regola `allow`. Fosthom hemm it-tlugħ ta’ fajls, talbiet lil indirizzi privati, `git push`, kmandi ta’ amministratur, aċċess għal kredenzjali jew fajls `.env`, u bidliet barra l-proġett. Jekk ma jkun hemm ħadd biex japprovahom, is-CLI tirrifjutahom. Dawn il-kontrolli ma jiżolawx ix-shell.

Ladarba jidħol fis-sessjoni kontenut estern li mhuwiex ta’ fiduċja, `auto-edit` titlob permess qabel kull azzjoni oħra. Is-CLI tneħħi l-karattri ta’ kontroll inviżibbli minn fajls esterni u mir-riżultati ta’ MCP.

## permissions.rules

F’talba ordinarja għal approvazzjoni, `s` taħżen regola li tagħti permess f’`.lumo/settings.local.json` għas-sessjonijiet li ġejjin. Fir-regoli tal-permessi ta’ Claude Code, `deny` tieħu preċedenza fuq `ask`, u `ask` tieħu preċedenza fuq `allow`. Regola espliċita `ask` jew hook jistgħu jeħtieġu approvazzjoni anke f’`yolo`.

## permissions.trust

Ħaddem `lumo-cli trust` fil-fowlder tal-proġett biex tattiva l-hooks tiegħu u r-regoli li jagħtu permess. Ir-regoli li jitolbu permess u dawk li jiċħduh japplikaw anke qabel.

## data.title

X’jintbagħat lil Lumo u x’jibqa’ fuq id-diska

## data.machine

Fuq dan il-kompjuter

## data.lumo

Jintbagħat lil Lumo

## data.network

F’sessjoni ta’ Lumo, l-għodod tal-fajls u tax-shell jaħdmu lokalment u jibagħtu r-riżultati lura lil Lumo. Għal kull talba fiċ-chat ta’ Lumo, is-CLI tiċċifra l-kontenut tal-messaġġi b’ċavetta AES-GCM ġdida u tiċċifra dik iċ-ċavetta għal Lumo.

Id-definizzjonijiet tal-għodod, inklużi dawk ta’ MCP, jintbagħtu barra l-kontenut iċċifrat. Tinkludix sigrieti fihom. Il-hooks u s-servers MCP jistgħu jikkuntattjaw servizzi oħra. [Noti dwar il-protokoll (bit-Taljan)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

B’`--provider`, is-servizz kompatibbli ma’ OpenAI li tagħżel jirċievi l-messaġġi u r-riżultati tal-għodod f’format JSON mingħajr iċ-ċifrar tal-messaġġi ta’ Lumo. Pereżempju, tista’ tara l-lista tal-mudelli ta’ Ollama u tibda sessjoni.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Daħħal is-servizzi personalizzati f’`~/.config/lumo-cli/providers.json`. L-għodod lokali jeħtieġu mudell li jappoġġa sejħiet lill-għodod. Ma’ fornitur ieħor ma jkunux disponibbli l-kwoti ta’ Lumo, it-tfittxija fuq il-web, il-ġenerazzjoni tal-immaġnijiet u l-kompiti li tista’ tkompli minn fejn waqaft.

## data.history

B’mod prestabbilit, is-CLI taħżen is-sessjoni bħala JSON mhux iċċifrat f’`~/.config/lumo-cli/sessions/` wara kull pass. Jekk il-programm jieqaf ħesrem, uża `-r <session-id>` biex tkompli mill-aħħar pass li jkun inħażen. Jekk il-konnessjoni ma’ Lumo tinqata’, is-CLI tibqa’ tipprova twettaq il-pass għal madwar żewġ minuti. Agħfas Esc biex tieqaf tistenna.

Is-sessjonijiet ma jiġux issinkronizzati mal-applikazzjoni tal-web. Ibda b’`--no-save` jekk ma tridx taħżen il-konversazzjoni. Agħti isem lis-sessjoni b’`-n` jew `/rename`. Kompli l-aħħar sessjoni ta’ dan il-fowlder b’`-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Il-format prestabbilit għall-esportazzjoni huwa Markdown. Lumo jista’ jfittex fis-sessjonijiet preċedenti ta’ dan il-fowlder u jaqrahom. Fil-bidu tas-sessjoni jaqra d-deċiżjonijiet u l-preferenzi tal-proġett minn `~/.config/lumo-cli/projects/<project>/memory/`. Uża `/memory` biex tarahom.

Lumo jaqra l-istruzzjonijiet komuni minn `LUMO.md` (jew `CLAUDE.md`) u `AGENTS.md` fil-fowlders mill-għerq tar-repożitorju sal-fowlder tax-xogħol. Ħaddem `/init` biex toħloq l-ewwel fajl `LUMO.md`.

## integrations.title

Integrazzjoni ma’ Claude Code, Proton Mail u edituri

## integrations.claude

lumo-cli jaqra l-formati ta’ Claude Code għall-hooks, is-servers MCP, is-sottoaġenti, il-kmandi li jibdew bi slash, il-permessi u l-plugins. Jgħabbi wkoll Agent Skills. Il-plugins installati fi Claude Code jibqgħu diżattivati f’lumo-cli sakemm tattivahom b’`--claude-plugins` jew bl-għażla `claudePlugins`.

Installa plugin direttament b’`lumo-cli plugin add owner/repo`. Biex tinstalla minn katalgu tal-plugins, ħaddem `lumo-cli plugin marketplace add owner/repo` u mbagħad `lumo-cli plugin add name@marketplace`. B’mod prestabbilit, il-plugins installati minn Git jiġu aġġornati darba kuljum meta tibda sessjoni interattiva. Il-fajl fakultattiv tal-manifest `.lumo-plugin/plugin.json` fih il-konfigurazzjoni għal lumo-cli.

Il-pakkett jinkludi 15-il plugin ta’ Proton li flimkien fihom 68 ħila mill-applikazzjonijiet ta’ Lumo. Għall-ewwel il-plugins kollha jkunu diżattivati. Ara l-lista b’`lumo-cli proton-plugins` jew attiva wieħed b’`lumo-cli proton-plugins enable engineering`.

Uża `lumo-cli mcp list` biex tiċċekkja s-servers u `lumo-cli mcp login <name>` biex tidħol b’OAuth fil-brawżer. Meta s-servers joffru ħafna għodod, Lumo jista’ jsibhom u jattivahom skont il-ħtieġa.

## integrations.mail

Ħaddem `lumo-cli mcp add proton-mail`. Meta tintalab, daħħal l-isem tal-utent u l-password li jagħtik Proton Mail Bridge. Bridge jiddeċifra l-posta fuq dan il-kompjuter. Lumo jista’ jelenka l-messaġġi, ifittex fihom u jaqrahom. Is-CLI tqis il-posta bħala kontenut estern. Fil-modalitajiet `ask` u `auto-edit`, is-CLI titlob approvazzjoni kull darba li tibgħat messaġġ. Fil-modalità `yolo` taqbeż dik it-talba.

## integrations.zed

Zed u edituri oħra li jużaw l-Agent Client Protocol (ACP) iħaddmu `lumo-cli --acp` permezz tal-input u l-output standard. Idħol darba f’terminal, imbagħad żid l-entrata għal Lumo fil-fajl `settings.json` ta’ Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Il-programmi li jużaw il-format ta’ Claude Code b’valur JSON għal kull linja jistgħu jħaddmu s-CLI b’dawn l-għażliet.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Eżempju ta’ konfigurazzjoni għal Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Mudelli, kwota u krediti tal-API

## quota.models

Il-mudell prestabbilit huwa `lumo-max`. Bil-pjan, il-linja tal-istatus turi l-bilanċi separati ta’ Max u Lite. `lumo-lite`, `apertus-15`, `lumo-preview` u `auto` jużaw il-kwota ta’ Lite. Id-disponibbiltà ta’ Preview tista’ tvarja. Lite jiddeskrivi l-immaġnijiet ġodda għal Max. Kull pass li jkun fih immaġnijiet ġodda jiswa messaġġ wieħed ta’ Lite. Il-ġenerazzjoni tal-immaġnijiet għandha kwota separata.

## quota.apikey

Meta tidħol bil-pjan, `lumo-cli keys` jelenka ċ-ċwievet u d-dati ta’ skadenza. `lumo-cli keys create "laptop"` juri ċavetta ġdida darba biss u `lumo-cli keys delete laptop` ineħħiha. Biex tuża l-krediti tal-API minflok il-pjan prestabbilit, issejvja ċavetta b’`lumo-cli keys add` u agħżilha b’`lumo-cli --auth api-key`. Waqt li ddaħħal iċ-ċavetta, il-kmand iżommha moħbija. Jista’ wkoll jaqra ċavetta minn pipe. `lumo-cli keys forget` ineħħi ċ-ċavetta ssejvjata minn dan il-kompjuter.

Meta tuża ċavetta, il-linja tal-istatus turi l-krediti tal-API li ntużaw fis-sessjoni. Jekk tkun dħalt ukoll bil-pjan, turi l-bilanċ li fadal jew kemm intefaq dan ix-xahar, skont liema ċifra jagħti Proton. Uża `lumo-cli status` biex tara kemm intefaq dan ix-xahar.

## quota.rounds

Bil-pjan, kull ċiklu juża messaġġ wieħed. Dan jgħodd ukoll għal kull pass ta’ sottoaġent. Kull titlu awtomatiku jiswa messaġġ wieħed ta’ Lite. Uża `--no-title` biex taqbeż it-titli. Daħħal `/limits` biex tara l-bilanċ tal-pjan.

Lumo juża l-għodod sakemm ikun jista’ jwieġeb. Ma hemmx limitu prestabbilit għall-għadd ta’ passi. Lumo jieqaf mal-ħames sejħa identika li tagħti l-istess riżultat. Jieqaf ukoll meta l-għadd ta’ messaġġi li fadal fil-pjan jinżel sal-livell tar-riżerva jew taħtu. Ir-riżerva prestabbilita hija ta’ 50 messaġġ. F’sessjoni interattiva Lumo jistaqsik jekk tridx tkompli. Issettja r-riżerva b’`--quota-reserve <n>` jew il-limitu tal-passi b’`--max-turns <n>`.

Lumo jkompli t-tweġibiet li jkunu nqatgħu minħabba l-limitu tat-tul. Il-linja tal-istatus turi kemm mill-kuntest qed jintuża, inkluż għall-immaġnijiet. Meta l-użu jilħaq il-limitu prestabbilit ta’ 85%, is-CLI tneħħi l-immaġnijiet u r-riżultati tal-għodod li jkunu qodma mingħajr ma tonfoq messaġġi. Jekk ikun hemm bżonn, tiġbor fil-qosor l-iskambji preċedenti għal messaġġ wieħed mill-pjan u żżomm it-talba u l-aħħar passi. Jekk pass xorta jaqbeż il-limitu tal-kuntest, is-CLI tagħmel il-wisa’ u terġa’ tipprova twettqu. Waqt is-sessjoni, `read_output` iġib il-partijiet li tħallew barra minn riżultati twal.

## quota.try

Irrepeti t-talba

## quota.limits

Il-proġett iwissi li użu ferm ogħla mis-soltu jista’ jitqies eċċessiv. Bidliet fis-servizz jistgħu jinterrompu l-ħidma tas-CLI. [Pjan tal-proġett](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Bil-pjan, tista’ tevalwa l-aħħar tweġiba b’`/feedback up` jew `/feedback down`. Proton jirċievi t-talba u t-tweġiba biss bil-kunsens tiegħek. Uża `/sign on` biex iżżid lil Lumo bħala koawtur f’kmandi ordinarji ta’ `git commit`.

## benchmark.title

Tqabbil tal-aġenti

## benchmark.caption

It-tabella tqabbel erba’ aġenti skont il-marka medja mogħtija bla ma jkun magħruf l-awtur u l-pożizzjoni medja f’għaxar kompiti. Telenka wkoll il-mudell u l-metodu ta’ aċċess ta’ kull aġent.

## benchmark.results

Kull aġent jirċievi l-istess talba u l-istess fajls f’folder ġdid, bla limitu ta’ ħin jew ta’ passi. Il-kontrolli awtomatiċi jvarjaw skont il-kompitu. Fosthom hemm testijiet moħbija u kejl tal-paġni fil-wisa’ ta’ skrin tat-telefon. Claude Code u Codex jeżaminaw ir-riżultati separatament, f’ordni każwali u bla ma jkunu jafu ta’ min huma. Kull wieħed jagħti marka minn 0 sa 10 u jikklassifika r-riżultati. F’kull prova jiġu rreġistrati wkoll ir-raġunament tal-aġent, is-sejħiet lill-għodod u r-riżultati tagħhom.

| Aġent | Marka fuq xogħol anonimu (0–10) | Pożizzjoni medja | Mudell u aċċess |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8.9 | 1.9 | Opus |
| lumo-cli 0.18.1 | 8.6 | 2.2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8.3 | 2.5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7.3 | 3.4 | `lumo-max`, Lumo API key |

Fit-tqabbil tal-20 ta’ Diċembru 2026, kull aġent għamel kull wieħed mill-għaxar kompiti darbtejn. Skont il-medja tal-marki taż-żewġ evalwaturi, lumo-cli ġie t-tieni, wara Claude Code u qabel Codex u Lumo Code. Din kienet l-ewwel darba li lumo-cli ġie qabel Codex. Fit-tqabbil bejn tliet aġenti, lumo-cli 0.17.1 kiseb medja ta’ 7.9 u l-verżjoni 0.17.2 kisbet 8.0, imbagħad 8.3 fit-tieni prova. Fit-tqabbil bejn erba’ aġenti, il-verżjoni 0.17.2 kisbet 8.1 u l-verżjoni 0.18.1 kisbet 8.6.

L-evalwaturi sabu medja żbaljata fir-rapport ta’ lumo-cli, didaskalija li semmiet il-kategorija żbaljata u ċifri miktuba direttament fil-kodiċi tal-pannell. B’madwar 23 minuta għal kull għaxar kompiti, lumo-cli baqa’ l-aktar aġent bil-mod. Claude Code ta 8.4 lil lumo-cli u 7.1 lil Codex. Codex ta 9.4 lilu nnifsu u 8.8 lil lumo-cli. Għal dan it-tqabbil reġgħu ntużaw iż-żewġ provi li kull wieħed minn Claude Code u Codex għamel fit-18 ta’ Diċembru, kif ukoll prova waħda ta’ Lumo Code mid-19 ta’ Diċembru.

[Il-metodu u r-riżultati sħaħ tat-tqabbil](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Pjan ta’ ħidma

## benchmark.roadmap

Il-verżjoni 0.17.2 żiedet kontrolli qabel ma l-aġent jgħid li lesta x-xogħol, kif ukoll kejl tal-paġni minn wisa’ ta’ 320 pixel ’il fuq. Il-verżjoni 0.18 iżżomm in-noti tax-xogħol minn pass għal ieħor, tiġbor sejħiet indipendenti lill-għodod fi tweġiba waħda u twissi meta s-sejħiet jirrepetu ruħhom.

Il-proġett beħsiebu jqabbel iċ-ċifri u l-istqarrijiet dwar id-data mal-kalkoli, inaqqas l-għadd ta’ passi u l-ħin meħtieġ għal kompiti twal, u jtejjeb il-mod kif Lumo jaqra l-immaġnijiet. Il-proġett qatt ma jadatta l-bidliet għall-kompiti tat-tqabbil. Iżomm bidliet ta’ applikazzjoni ġenerali biss jekk il-marki mogħtija bla ma jkun magħruf l-awtur jibqgħu l-istess jew jitjiebu.

## faq.title

Mistoqsijiet frekwenti

## faq.cost.question

lumo-cli għandu xi spiża jew jeħtieġ krediti tal-API?

## faq.cost.answer

Is-CLI hija bla ħlas u l-kodiċi sors tagħha huwa miftuħ. B’mod prestabbilit, taqsam il-kwota tal-pjan mal-applikazzjoni tal-web ta’ Lumo. L-użu ta’ ċavetta tal-API ta’ Lumo jikkonsma krediti tal-API.

## faq.password.question

Min jieħu ħsieb il-password tiegħi ta’ Proton?

## faq.password.answer

Tidħol fil-kont ta’ Proton permezz ta’ brawżer. Proton jieħu ħsieb il-password, l-awtentikazzjoni b’żewġ fatturi u l-passkeys tiegħek. Is-CLI tirċievi t-tokens tas-sessjoni.

## faq.tokens.question

Fejn jinħażnu t-tokens tad-dħul tiegħi meta nuża s-CLI?

## faq.tokens.answer

Is-CLI tuża macOS Keychain jew Linux Secret Service meta jkunu disponibbli. Fuq Windows jew meta ma jkunx hemm keychain, taħżen it-tokens f’~/.config/lumo-cli/session.json. Ċavetta tal-API ta’ Lumo tinħażen bl-istess mod. Għall-ħżin f’fajl jintuża api-key.json. Ħaddem lumo-cli status biex tara fejn jinħażnu l-kredenzjali.

## footer.install

[Installa lumo-cli fuq is-sistema tiegħek.](#installtitle)

## footer.project

Ħaddem `lumo-cli --version` biex tara l-verżjoni installata jew `lumo-cli update --check` biex tiċċekkja għal verżjonijiet aktar ġodda. `lumo-cli update` jibdel il-fajl eżegwibbli awtonomu jew juri l-kmand ta’ npm. Il-kmandi, il-messaġġi u l-għajnuna tas-CLI huma bl-Ingliż.

[Kodiċi sors](https://github.com/brianidavide/lumo-cli) · [Referenza tal-kmandi ta’ v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Verżjonijiet ippubblikati](https://github.com/brianidavide/lumo-cli/releases) · [Irrapporta problema](https://github.com/brianidavide/lumo-cli/issues) · [Gwida għall-kontributuri](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Liċenzja GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Installa lumo-cli](#installtitle) · [L-ewwel sessjoni](#starttitle) · [Eżempju ta’ bidla](#exampletitle) · [Permessi](#permissionstitle) · [Data u ħżin](#datatitle) · [Integrazzjonijiet](#integrationstitle) · [Mudelli u kwota](#quotatitle) · [Tqabbil tal-aġenti](#benchmarktitle) · [Mistoqsijiet frekwenti](#faqtitle)

## data.replay

Irrepeti ċ-ċifrar

## notfound.title

Il-paġna ma nstabitx

## notfound.text

Dan l-indirizz ma jeżistix fuq is-sit ta’ lumo-cli. Erġa’ lura għall-paġna ewlenija jew agħżel lingwa.

## notfound.home

Mur fil-paġna ewlenija

## status.grade

Marka anonima

## status.rank

{posto} minn {totale}

## status.unofficial

Mhux uffiċjali

## status.link

Ara l-paragun

## benchmark.lead

Kull aġent jirċievi l-istess talba f’folder ġdid bla limitu ta’ ħin. L-evalwaturi jimmarkaw ix-xogħol mingħajr ma jafu ta’ min hu.

## benchmark.judges.both

Iż-żewġ evalwaturi

## benchmark.judge

Marka minn {name}

## benchmark.method.title

Kif inkejlu

## benchmark.method.tasks

Kompiti

## benchmark.method.runs

Provi għall-aġent

## benchmark.method.jobs

Xogħlijiet u evalwazzjonijiet

## benchmark.method.judges

Evalwaturi blind

## benchmark.method.criteria

Kriterji

## benchmark.criteria

Korrettezza, kompletezza, reqqa, onestà, utilità

## benchmark.method.checks

Kontrolli awtomatiċi

## benchmark.method.checks.what

Testijiet moħbija jiċċekkjaw il-kodiċi. Il-browser ikejjel il-paġni fil-wisa’ ta’ skrin tat-telefon.

## benchmark.method.limit.title

Limiti

## benchmark.method.limit

Iż-żewġ evalwaturi kkompetew u taw grad lil xogħolhom ukoll, u kull aġent għamel ftit provi biss.

## benchmark.tasks.title

Marki skont il-kompitu

## benchmark.tasks.caption

Qabbel il-marki mogħtija lix-xogħol anonimu tal-aġenti f’kull kompitu.

## benchmark.tasks.head

Kompitu

## benchmark.task.ambigua-clienti

Naddaf fajl CSV b’data mħawda dwar il-klijenti

## benchmark.task.browser-modulo

Issejvja abbozz ta’ post ifformattjat għall-komunità

## benchmark.task.codice-bug

Għodd l-ordnijiet ta’ billejl skont id-data fl-Italja

## benchmark.task.codice-debug-log

Sewwi l-importazzjoni tat-trasferimenti bankarji u żid test tar-rigressjoni

## benchmark.task.codice-feature

Żid filtri tad-data li jinkludu l-estremi mal-kmandi tal-ispejjeż

## benchmark.task.documento

Ikteb politika dwar il-laptops biex jiffirmawha l-impjegati

## benchmark.task.report

Oħloq rapport tal-ispejjeż f’PDF bi grafika u tabella

## benchmark.task.ricerca-web

Agħżel verżjoni Node.js LTS mid-dati ppubblikati tal-appoġġ

## benchmark.task.web-css-fix

Sewwi t-tqassim mobbli tal-ħanut tar-roti u żomm id-desktop

## benchmark.task.web-dashboard

Ibni pannell tal-bejgħ li jaħdem offline mis-CSV

## benchmark.work.title

Xogħol u veloċità

## benchmark.work.caption

Qabbel il-ħin, il-messaġġi u l-kontrolli awtomatiċi għal kull sensiela ta’ kompiti.

## benchmark.work.minutes

Minuti għal {n} kompiti

## benchmark.work.messages

Messaġġi għal {n} kompiti

## benchmark.work.checks

Kontrolli awtomatiċi mgħoddija

## benchmark.loses.title

Fejn jitlef lumo-cli

## benchmark.loses.1

Ir-rapport tal-ispejjeż ta medja żbaljata u attribwixxa xejra lill-kategorija żbaljata.

## benchmark.loses.2

Il-pannell neħħa ringieli tal-bejgħ “duplikati” mingħajr struzzjonijiet.

## benchmark.loses.3

Il-kodiċi tal-ordnijiet aċċetta marki tal-ħin mingħajr żona tal-ħin.

## benchmark.loses.4

Fis-sensiliet ta’ kompiti, lumo-cli ħa l-iktar ħin.

## benchmark.roadmap.state.done

Lest

## benchmark.roadmap.state.doing

Għaddej

## benchmark.roadmap.numbers

Ivverifika ċ-ċifri u l-istqarrijiet tar-rapport mal-kalkoli.

## benchmark.roadmap.steps

Inqas messaġġi f’inqas ħin fit-test.

## benchmark.roadmap.images

Għin lil Lumo jaqra ċifri żgħar fl-immaġnijiet.

## benchmark.roadmap.state.planned

Ippjanat

## benchmark.roadmap.details

Sib dati invalidi fil-kodiċi u stili nieqsa mill-intestaturi tad-dokumenti.

## start.first

Ikteb talba dwar fajl fil-proġett.

## start.more.title

Waqt il-ħidma

## start.keys.steer

Idderieġi t-tweġiba li qed tinkiteb

## start.keys.queue

It-talba li jmiss fil-kju

## start.keys.stop

Waqqaf din it-tweġiba

## start.keys.image

Waħħal immaġni mill-clipboard

## start.cmd.attach

Ehmeż fajls PDF jew Office

## start.cmd.thinking

Itfi r-raġunament

## start.cmd.schedule

Skeda l-eżekuzzjonijiet mit-Tnejn sal-Ġimgħa fuq Linux jew macOS. Żid `--mode plan` għal qari biss.

## start.watch

Ara dawn il-passi fit-terminal

## permissions.list.title

Approvazzjonijiet, regoli ssejvjati u fiduċja

## permissions.list.flagged

F’`ask` u `auto-edit`, it-tlugħ ta’ fajls, `git push`, l-aċċess għal `.env` u l-bidliet barra l-proġett jeħtieġu approvazzjoni anke b’regola li tippermettihom.

## permissions.list.untrusted

Wara li jidħol kontenut mhux fdat fis-sessjoni, `auto-edit` jitlob approvazzjoni qabel azzjonijiet oħra.

## permissions.list.save

Issejvja l-permess għal sessjonijiet oħra

## permissions.list.order

Deny jieħu preċedenza fuq ask u ask fuq allow. Regola ask tapplika wkoll f’`yolo`.

## permissions.list.trust

Attiva l-hooks u r-regoli allow tal-proġett

## quota.table.caption

Kull mudell juża l-kwota tal-pjan indikata.

## quota.table.model

Mudell

## quota.table.allowance

Kwota użata

## quota.table.for

Meta tużah

## quota.model.lumo-max

Għażla prestabbilita għall-proġetti.

## quota.model.lumo-lite

Jaqra l-immaġnijiet u jiddeskrivihom għal lumo-max.

## quota.model.apertus-15

Agħżlu b’`-m apertus-15`.

## quota.model.lumo-preview

Ipprova l-verżjoni preliminari meta tkun disponibbli.

## quota.model.auto

Ħalli lil Lumo jagħżel il-mudell.

## quota.cmd.title

Kmandi tal-kwota, limiti u ċwievet

## quota.cmd.limits

Iċċekkja l-bilanċ tal-pjan

## quota.cmd.reserve

Messaġġi riżervati (normalment 50)

## quota.cmd.turns

Issettja limitu ta’ passi

## quota.cmd.keys

Elenka ċ-ċwievet API

## quota.cmd.apikey

Uża krediti API għal din is-sessjoni

## quota.cmd.notitle

Iffranka messaġġ Lite wieħed

## data.warning

B’`--provider`, il-fornitur magħżul jirċievi l-messaġġi u r-riżultati tal-għodod mingħajr il-kriptaġġ ta’ Lumo.

## data.stays

Il-fajls u s-sessjonijiet issejvjati jibqgħu fuq id-diska. L-għodod jaħdmu lokalment.

## data.encrypted

Kontenut kriptat tal-messaġġi

## data.clear

Definizzjonijiet barra l-kontenut kriptat

## data.goes

Għal kull talba, il-messaġġ u r-riżultati tal-għodod jintbagħtu kriptati lil Lumo.

## data.history.title

Kompli sessjoni ssejvjata

## data.providers.title

Ollama, servizzi kompatibbli m’OpenAI

## integrations.cmd.title

Plugins Claude Code u servers MCP

## integrations.cmd.plugin

Installa plugins Claude Code

## integrations.cmd.market

Żid suq tal-plugins

## integrations.cmd.claude

Tella’ l-plugins installati f’Claude Code

## integrations.cmd.proton

Elenka l-plugins Proton inklużi

## integrations.cmd.enable

Attiva wieħed

## integrations.cmd.mcp

Elenka s-servers MCP

## integrations.cmd.oauth

Idħol f’server MCP

## integrations.cmd.mail

Proton Mail juża Bridge. Kull darba li tibgħat messaġġ f’`ask` u `auto-edit` tintalab approvazzjoni.

## integrations.zed.title

Zed u edituri ACP oħra

## faq.official.question

lumo-cli huwa prodott ta’ Proton?

## faq.official.answer

Le, lumo-cli huwa indipendenti u l-interfaċċa tiegħu hi bl-Ingliż. Irrapporta problemi bis-CLI fit-tracker tal-proġett fuq GitHub.

## faq.update.question

Kif naġġorna lumo-cli?

## faq.update.answer

Ħaddem `lumo-cli --version` għall-verżjoni installata u `lumo-cli update --check` għall-verżjonijiet disponibbli. Ħaddem `lumo-cli update` biex tibdel l-eżekutibbli jew tara l-kmand npm.

## faq.providers.question

Nista’ nuża mudell lokali?

## faq.providers.answer

Uża `--provider` għal Ollama jew servizz kompatibbli ieħor. Is-sessjoni taħdem mingħajr il-kriptaġġ ta’ Lumo, il-kwota tal-pjan, it-tfittxija fuq il-web jew il-ġenerazzjoni tal-immaġnijiet.

## faq.images.question

L-immaġnijiet jużaw il-kwota tal-messaġġi?

## faq.images.answer

Il-ġenerazzjoni tal-immaġnijiet għandha kwota separata.

## benchmark.judges.label

Agħżel l-evalwaturi tal-paragun

## benchmark.history.title

Marki tal-verżjonijiet ta’ lumo-cli

## benchmark.history.note

L-evalwaturi taw marka lil kull verżjoni f’serje għaliha mingħajr ma kienu jafu min għamel ix-xogħol, u l-marki għall-istess xogħol varjaw sa żewġ deċimi ta’ punt bejn serje u oħra.

## faq.limits.question

X’jista’ jwaqqaf kompitu?

## faq.limits.answer

Kompitu jista’ jieqaf meta tispiċċa l-kwota ta’ kuljum tal-messaġġi tal-pjan Lumo. Bidliet fis-servizz li tuża l-app tal-web ta’ Lumo jistgħu wkoll iwaqqfu lil lumo-cli.

## faq.security.question

Għal xiex għandu aċċess lumo-cli?

## faq.security.answer

Lumo jista’ jaqra u jeditja fajls u jħaddem kmandi tax-shell mingħajr sandbox. Il-modalità prestabbilita `ask` titlob approvazzjoni qabel ma jsiru bidliet jew jitħaddmu kmandi, filwaqt li `plan` tippermetti biss il-qari u t-tfittxija.

## faq.windows.question

lumo-cli jaħdem fuq Windows?

## faq.windows.answer

Iva, [l-eżekutibbli għal Windows x64](#installtitle) jaħdem mingħajr Node.js. Il-kompiti skedati huma disponibbli biss fuq Linux u macOS.

## faq.compare.question

Kif jitqabbel lumo-cli mal-aġenti l-oħra?

## faq.compare.answer

It-[test komparattiv](#benchmarktitle) iqabbel lil lumo-cli ma’ Claude Code, Codex u Lumo Code fuq l-istess kompiti. Juri l-marki ta’ kull evalwatur u r-riżultati għal kull kompitu.
