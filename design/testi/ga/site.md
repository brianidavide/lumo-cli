## hero.title

lumo-cli, gníomhaire neamhoifigiúil do Proton Lumo sa teirminéal

## hero.lead

Is tionscadal neamhspleách é lumo-cli agus níl sé cleamhnaithe le Proton. Le do phlean Lumo nó le heochair API Lumo, is féidir leat comhaid tionscadail a léamh agus a chur in eagar, an cód a chuardach agus orduithe a rith. Baineann an treoir seo le v0.12.0.

## hero.install

[Suiteáil ar Linux, macOS nó Windows](#installtitle)

## a11y.skip

Léim go dtí an t-ábhar

## nav.label

Rannáin an leathanaigh

## nav.menu

Rannáin

## nav.sections

[An chéad seisiún](#starttitle) · [Ceadanna](#permissionstitle) · [Sonraí agus stóráil](#datatitle) · [Ceisteanna coitianta](#faqtitle)

## nav.language

Teanga an leathanaigh

## nav.current

Gaeilge

## lang.unavailable

Ag fanacht le haistriúchán

## copy.button

Cóipeáil go dtí an ghearrthaisce

## copy.done

Cóipeáladh an téacs go dtí an ghearrthaisce

## copy.failed

Theip ar an gcóipeáil. Roghnaigh an téacs agus cóipeáil de láimh é.

## install.title

Suiteáil lumo-cli

## install.tabs

npm · Cartlann · Cód foinseach

## install.npm

Úsáid Node.js 22 nó leagan níos déanaí chun an pacáiste atá foilsithe ar npm a shuiteáil.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Chun é a shuiteáil gan Node.js, [íoslódáil cartlann v0.12.0 do do chóras](https://github.com/brianidavide/lumo-cli/releases/latest).

| Córas | Deireadh ainm na cartlainne |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Díphacáil an chartlann. Cuir `lumo-cli` (`lumo-cli.exe` ar Windows) i bhfillteán ar do PATH. Má chuireann macOS bac air an chéad uair a thosaíonn tú é, rith an t-ordú seo ó fhillteán an chomhaid inrite.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Tóg an leagan seo ón gcód foinseach le Node.js 22 nó leagan níos déanaí.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Sínigh isteach agus tosaigh seisiún sa tionscadal

## start.login

Sínigh isteach ó fhillteán do thionscadail.

```sh
lumo-cli login
```

Oscail an nasc ar ghléas ar bith. Fill ar an teirminéal tar éis duit síniú isteach. Má théann an CLI thar an teorainn ama de dheich nóiméad, rith an t-ordú arís.

## start.run

Seiceáil na samhlacha agus, má tá plean Lumo in úsáid agat, líon na dteachtaireachtaí atá fágtha. Ansin tosaigh seisiún.

```sh
lumo-cli status
lumo-cli
```

Is féidir leat clóscríobh agus Lumo i mbun oibre. Brúigh Enter chun an freagra reatha a threorú ag an gcéad chéim eile, tar éis d’aon uirlis atá ag rith críochnú. Má chríochnaíonn an freagra roimhe sin, úsáidtear do theachtaireacht mar an chéad iarratas eile. Cuireann Alt+Enter sa scuaine í don chéad fhreagra eile. Stopann Esc an freagra reatha.

Taispeánann an teirminéal táblaí Markdown agus bloic chóid. Ceanglaíonn Ctrl+V íomhá ón ngearrthaisce leis an iarratas (teastaíonn `wl-paste` nó `xclip` ar Linux). Nuair a ghreamaíonn tú téacs fada, giorraítear ar an scáileán é ach faigheann Lumo ina iomláine é. Léiríonn teideal an teirminéil an ghníomhaíocht. De réir réamhshocraithe, cloistear clog má thógann freagra níos mó ná deich soicind.

## example.title

Sampla de chead a thabhairt chun comhad a athrú

## example.edit

Abair nach bhfuil in `README.md` ach `# Setup`. Sa mhód `ask`, cuir isteach an t-iarratas seo.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Taispeánann an CLI an t-athrú agus iarrann sé cead ort.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Brúigh y chun glacadh leis an athrú nó n chun é a dhiúltú. Athraigh an mód le feiceáil cén uair a iarrann an CLI cead.

## demo.keys

Eochracha chun athrú a cheadú

## demo.replay

Taispeáin an t-athrú arís

## demo.mode

| Mód reatha | Lipéad an chnaipe |
| --- | --- |
| ask | Athraigh ó ask go auto-edit |
| auto-edit | Athraigh ó auto-edit go yolo |
| yolo | Athraigh ó yolo go plan |
| plan | Athraigh ó plan go ask |

## work.files

Ceangail comhaid PDF nó Office (DOCX, ODT, XLSX, ODS nó RTF) le `@path`. Baineann an CLI an téacs astu agus is féidir leis roinnt comhad a léamh le chéile. Is féidir leis roinnt athruithe a dhéanamh ar chomhad amháin in aon ghlao amháin. Sábhálann sé doiciméid i bhformáidí Markdown agus Word, agus mar PDF ach é sin a iarraidh. Sábhálann sé sleamhnáin i bhformáid PowerPoint agus íomhánna ginte in `./lumo-images/`.

Má tá tú ag scríobh, iarr ar Lumo dhá dhréacht a léamh, na maímh iontu a chur i gcomparáid agus achoimre a shábháil. Le haghaidh taighde, is féidir le Lumo an gréasán a chuardach trí Proton. Is féidir le hiarratais áitiúla `fetch_url` localhost agus seoltaí líonra príobháideacha a rochtain.

Bíonn an réasúnaíocht ar siúl de réir réamhshocraithe do gach iarratas. Úsáid `/thinking` chun í a mhúchadh. Nuair atá roinnt céimeanna sa tasc, taispeánann Lumo a liosta tascanna (`todo_write`) sa teirminéal. Is féidir le horduithe fada, amhail orduithe tiomsaithe, rith sa chúlra. Stopann jabanna cúlra nuair a dhúnann an CLI.

## work.schedules

Ar Linux nó macOS, rith an t-ordú seo ó fhillteán an tionscadail chun a iarraidh go nuashonrófaí TODO.md ag a naoi ar maidin ó Luan go hAoine.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Baineann na jabanna seo úsáid as do phlean Lumo. Cuireann crontab ar siúl iad. Ar Linux, is féidir le hamadóir úsáideora systemd iad a thosú mar rogha chúltaca. Ceadaíonn an mód réamhshocraithe `auto-edit` athruithe ar an tionscadal. Úsáid `--mode plan` chun comhaid a léamh gan iad a athrú. Diúltaítear d’orduithe blaoisce, do ghníomhartha líonra na n-uirlisí agus d’aon ghníomh a dteastaíonn cead ina leith nuair a ritheann jab gan duine ina bhun.

## permissions.title

Roghnaigh cad is féidir le Lumo a athrú

## permissions.modes

Brúigh Shift+Tab nó úsáid `/mode` chun mód a athrú le linn seisiúin.

| Mód | Uirlisí áitiúla |
| --- | --- |
| `ask` (réamhshocrú) | Léann sé comhaid. Iarrann sé cead sula ndéanann sé athruithe nó sula ritheann sé orduithe blaoisce. |
| `auto-edit` | Déanann sé gnáthathruithe. Iarrann sé cead sula ritheann sé orduithe blaoisce. |
| `yolo` | Fágann sé na hiarratais cheada ionsuite ar lár agus marcálann sé gníomhartha contúirteacha san aschur. |
| `plan` | Léann sé agus cuardaíonn sé. |

## permissions.try

Roghnaigh mód chun na sé ghlao chéanna ar uirlisí a thriail arís.

## permissions.web

Cuir ábhar ón ngréasán leis an seisiún seo.

## permissions.guards

Sna móid `ask` agus `auto-edit`, teastaíonn cead i gcás gníomhartha a mharcálann an CLI, fiú má tá riail `allow` ann. Orthu sin tá uaslódálacha, iarratais chuig seoltaí príobháideacha, `git push` agus orduithe riarthóra. Áirítear freisin rochtain ar dhintiúir nó ar chomhaid `.env` agus athruithe lasmuigh den tionscadal. Mura bhfuil aon duine ann chun cead a thabhairt, diúltaíonn an CLI do na gníomhartha sin. Ní chuireann na seiceálacha seo an bhlaosc i dtimpeallacht aonraithe.

Nuair a thagann ábhar seachtrach nach bhfuil iontaofa isteach i seisiún, iarrann `auto-edit` cead sula ndéantar aon ghníomh eile. Baineann an CLI carachtair rialaithe dhofheicthe de chomhaid sheachtracha agus de thorthaí MCP.

## permissions.rules

Nuair a iarrtar cead le haghaidh gnáthghnímh, sábhálann an eochair `s` riail in `.lumo/settings.local.json` a cheadaíonn an gníomh i seisiúin amach anseo. I rialacha ceada Claude Code, bíonn tosaíocht ag `deny` ar `ask` agus ag `ask` ar `allow`. Féadfaidh riail shainráite `ask` nó crúca cead a éileamh fiú sa mhód `yolo`.

## permissions.trust

Rith `lumo-cli trust` i bhfillteán an tionscadail chun a chuid crúcaí agus rialacha a cheadaíonn gníomhartha a chumasú. Bíonn feidhm ag na rialacha a iarrann cead nó a dhiúltaíonn do ghníomh roimhe sin féin.

## data.title

Cad a sheoltar chuig Lumo agus cad a fhanann ar an diosca

## data.machine

Ar an ríomhaire seo

## data.lumo

Sonraí a sheoltar chuig Lumo

## data.network

I seisiún Lumo, ritheann na huirlisí comhad agus blaoisce go háitiúil agus seolann siad na torthaí ar ais chuig Lumo. I gcás gach iarratais sa chomhrá, criptíonn an CLI ábhar na dteachtaireachtaí le heochair nua AES-GCM agus criptíonn sé an eochair sin do Lumo.

Seoltar sainmhínithe na n-uirlisí, sainmhínithe MCP san áireamh, lasmuigh den ábhar criptithe. Ná cuir rúin iontu. Is féidir le crúcaí agus freastalaithe MCP teagmháil a dhéanamh le seirbhísí eile. [Nótaí faoin bprótacal (in Iodáilis)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Le `--provider`, faigheann an tseirbhís atá comhoiriúnach le OpenAI a roghnaíonn tú na teachtaireachtaí agus torthaí na n-uirlisí mar JSON, gan criptiú teachtaireachtaí Lumo. Mar shampla, is féidir leat samhlacha Ollama a liostú agus seisiún a thosú.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Sonraigh seirbhísí saincheaptha in `~/.config/lumo-cli/providers.json`. Teastaíonn samhail atá in ann glaoch ar uirlisí chun na huirlisí áitiúla a úsáid. Le soláthraí eile, níl cuótaí Lumo, cuardach gréasáin, giniúint íomhánna ná jabanna is féidir a atosú ar fáil.

## data.history

De réir réamhshocraithe, sábhálann an CLI an seisiún mar JSON neamhchriptithe in `~/.config/lumo-cli/sessions/` tar éis gach céime. Má thuairteálann an clár, úsáid `-r <session-id>` chun leanúint ón gcéim dheireanach a sábháladh. Má bhristear an nasc le Lumo, leanann an CLI de thriail a bhaint as an gcéim arís ar feadh thart ar dhá nóiméad. Brúigh Esc chun deireadh a chur leis an bhfeitheamh.

Ní shioncronaítear na seisiúin leis an aip ghréasáin. Tosaigh le `--no-save` chun an comhrá a fhágáil gan sábháil. Tabhair ainm ar sheisiún le `-n` nó `/rename`. Úsáid `-c` chun filleadh ar an seisiún is déanaí san fhillteán seo.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Is é Markdown an fhormáid easpórtála réamhshocraithe. Is féidir le Lumo seisiúin roimhe seo a bhaineann leis an bhfillteán a chuardach agus a léamh. Ag tús seisiúin, léann Lumo cinntí agus sainroghanna an tionscadail ó `~/.config/lumo-cli/projects/<project>/memory/`. Úsáid `/memory` chun iad a fheiceáil.

Léann Lumo treoracha comhroinnte ó `LUMO.md` (nó `CLAUDE.md`) agus `AGENTS.md` ó fhréamh an stóir síos go dtí an fillteán oibre. Rith `/init` chun an chéad chomhad `LUMO.md` a chruthú.

## integrations.title

Claude Code, Proton Mail agus eagarthóirí

## integrations.claude

Léann lumo-cli formáidí Claude Code do chrúcaí, freastalaithe MCP, foghníomhairí, orduithe a thosaíonn le slais, ceadanna agus breiseáin. Lódálann sé Agent Skills freisin. Fanann breiseáin atá suiteáilte in Claude Code díchumasaithe in lumo-cli mura gcumasaíonn tú iad le `--claude-plugins` nó leis an socrú `claudePlugins`.

Suiteáil breiseán go díreach le `lumo-cli plugin add owner/repo`. Chun margadh breiseán a úsáid, rith `lumo-cli plugin marketplace add owner/repo` agus ansin `lumo-cli plugin add name@marketplace`. De réir réamhshocraithe, déantar breiseáin a suiteáladh ó Git a nuashonrú uair sa lá nuair a thosaíonn seisiún idirghníomhach. Tá comhad roghnach `.lumo-plugin/plugin.json` ann do shocruithe lumo-cli.

Tá 68 scil ó aipeanna Lumo sna 15 bhreiseán Proton a thagann leis an gclár. Bíonn na breiseáin ar fad díchumasaithe ar dtús. Liostaigh iad le `lumo-cli proton-plugins` nó cumasaigh ceann acu le `lumo-cli proton-plugins enable engineering`.

Úsáid `lumo-cli mcp list` chun na freastalaithe a sheiceáil agus `lumo-cli mcp login <name>` le haghaidh OAuth sa bhrabhsálaí. Má chuireann freastalaithe go leor uirlisí ar fáil, is féidir le Lumo iad a aimsiú agus a chumasú de réir mar a iarrtar iad.

## integrations.mail

Rith `lumo-cli mcp add proton-mail`. Nuair a iarrtar ort é, cuir isteach an t-ainm úsáideora agus an focal faire ó Proton Mail Bridge. Díchriptíonn Bridge an ríomhphost ar an ríomhaire seo. Is féidir le Lumo teachtaireachtaí a liostú, a chuardach agus a léamh. Déileálann an CLI leis an ríomhphost mar ábhar seachtrach. Sna móid `ask` agus `auto-edit`, iarrann an CLI cead gach uair a sheoltar teachtaireacht. Sa mhód `yolo`, fágann sé an t-iarratas ceada sin ar lár.

## integrations.zed

Ritheann Zed agus eagarthóirí eile a úsáideann Agent Client Protocol (ACP) `lumo-cli --acp` tríd an ionchur agus an t-aschur caighdeánach. Sínigh isteach uair amháin i dteirminéal, ansin cuir an iontráil do Lumo le comhad `settings.json` Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Is féidir le cláir a úsáideann formáid JSON Claude Code, le líne ar leith do gach oibiacht, an CLI a thosú leis na roghanna seo.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Sampla cumraíochta do Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Samhlacha, cuótaí agus creidiúintí API

## quota.models

Is é `lumo-max` an tsamhail réamhshocraithe. Má tá plean in úsáid agat, taispeántar iarmhéid Max agus iarmhéid Lite ar leithligh sa líne stádais. Baineann `lumo-lite`, `apertus-15`, `lumo-preview` agus `auto` úsáid as cuóta Lite. D’fhéadfadh infhaighteacht Preview athrú. Déanann Lite cur síos do Max ar íomhánna nua, ar chostas teachtaireachta Lite amháin in aghaidh gach céime ina bhfuil íomhánna nua. Tá cuóta ar leith ag giniúint íomhánna.

## quota.apikey

Má shíníonn tú isteach le do phlean, taispeánann `lumo-cli keys` na heochracha agus a ndátaí éaga. Taispeánann `lumo-cli keys create "laptop"` eochair nua uair amháin agus scriosann `lumo-cli keys delete laptop` í. Chun creidiúintí API a úsáid in áit an phlean réamhshocraithe, sábháil eochair le `lumo-cli keys add` agus roghnaigh í le `lumo-cli --auth api-key`. Ní bhíonn an eochair le feiceáil agus tú á clóscríobh. Is féidir an eochair a chur chuig an ordú trí phíopa freisin. Baineann `lumo-cli keys forget` an eochair shábháilte den ríomhaire seo.

Le heochair, taispeánann an líne stádais na creidiúintí API a caitheadh sa seisiún seo. Má tá tú sínithe isteach le do phlean freisin, taispeánann sí an t-iarmhéid atá fágtha nó an méid a caitheadh an mhí seo, ag brath ar na sonraí a thugann Proton. Rith `lumo-cli status` chun caiteachas na míosa a sheiceáil.

## quota.rounds

Má tá plean in úsáid agat, ídítear teachtaireacht amháin in aghaidh gach babhta, gach céim de chuid foghníomhaire san áireamh. Cosnaíonn teideal uathoibríoch teachtaireacht Lite amháin. Úsáid `--no-title` chun na teidil sin a fhágáil ar lár. Cuir isteach `/limits` chun iarmhéid an phlean a sheiceáil.

Úsáideann Lumo uirlisí go dtí gur féidir leis freagra a thabhairt. De réir réamhshocraithe, níl teorainn le líon na gcéimeanna. Stopann sé má dhéantar an glao céanna den chúigiú huair agus má fhaightear an toradh céanna. Stopann sé freisin má bhíonn líon na dteachtaireachtaí atá fágtha ar an bplean cothrom leis an gcúlchiste (50 de réir réamhshocraithe) nó faoina bhun. I seisiún idirghníomhach, fiafraíonn an CLI díot ar mhaith leat leanúint ar aghaidh. Socraigh an cúlchiste le `--quota-reserve <n>` nó cuir teorainn le líon na gcéimeanna le `--max-turns <n>`.

Má chuirtear isteach ar fhreagra toisc an teorainn faid a bheith sroichte, leanann Lumo leis. Léiríonn an líne stádais cé mhéad den chomhthéacs atá in úsáid, íomhánna san áireamh. Ag 85% de réir réamhshocraithe, glanann an CLI seaníomhánna agus sean-aschur na n-uirlisí gan teachtaireacht a ídiú. Más gá, déanann sé achoimre ar na teachtaireachtaí níos sine ar chostas teachtaireachta amháin ón bplean agus coinníonn sé an t-iarratas agus na céimeanna is déanaí. Má bhíonn céim fós rófhada don fhuinneog chomhthéacs, déanann an CLI spás agus baineann sé triail eile aisti. Le linn an tseisiúin, aisghabhann `read_output` na codanna a fágadh ar lár i dtorthaí fada.

## quota.try

Taispeáin an t-iarratas arís

## quota.limits

Deir an tionscadal go bhféadfaí úsáid atá i bhfad thar an ngnáthleibhéal a mheas mar úsáid iomarcach. Féadfaidh athruithe ar an tseirbhís cur isteach ar oibriú an CLI. [Plean forbartha an tionscadail](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Má tá plean in úsáid agat, déan an freagra deireanach a rátáil le `/feedback up` nó `/feedback down`. Ní fhaigheann Proton an t-iarratas agus an freagra ach le do thoiliú. Úsáid `/sign on` chun Lumo a chur leis mar chomhúdar nuair a ritheann tú gnáthordú `git commit`.

## benchmark.title

Comparáid idir gníomhairí

## benchmark.caption

Léiríonn an tábla meánghrád an mheasúnaithe dhaill agus meánáit gach ceann de na ceithre ghníomhaire ar dheich dtasc, mar aon lena shamhail agus a mhodh rochtana.

## benchmark.results

Faigheann gach gníomhaire an t-iarratas céanna agus na comhaid chéanna i bhfillteán nua. Níl teorainn ama ná teorainn le líon na gcéimeanna. Braitheann na seiceálacha uathoibríocha ar an tasc. Mar shampla, ritear tástálacha folaithe nó tomhaistear leathanaigh ar leithead scáileáin fóin. Scrúdaíonn Claude Code agus Codex na torthaí anaithnidithe in ord randamach, gach ceann acu ar leith. Tugann siad gráid ó 0 go 10 agus cuireann siad na torthaí in ord fiúntais. I ngach rith, taifeadtar réasúnaíocht an ghníomhaire, na glaonna ar uirlisí agus na torthaí.

| Gníomhaire | Grád sa mheasúnú dall (0–10) | Meánáit | Samhail agus rochtain |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8.9 | 1.9 | Opus |
| lumo-cli 0.18.1 | 8.6 | 2.2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8.3 | 2.5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7.3 | 3.4 | `lumo-max`, Lumo API key |

Sa chomparáid ar an 20 Nollaig 2026, rinne gach gníomhaire gach ceann de na deich dtasc faoi dhó. Ar mheán na ngrád ón dá mholtóir, tháinig lumo-cli sa dara háit, i ndiaidh Claude Code agus roimh Codex agus Lumo Code. Ba í seo an chéad uair a tháinig lumo-cli chun tosaigh ar Codex. Sa chomparáid idir trí ghníomhaire, fuair lumo-cli 0.17.1 meánghrád 7.9 agus fuair 0.17.2 grád 8.0, ansin 8.3 sa dara rith. Sa chomparáid idir ceithre ghníomhaire, fuair 0.17.2 grád 8.1 agus fuair 0.18.1 grád 8.6.

Fuair na moltóirí meán mícheart i dtuarascáil lumo-cli. Luadh an chatagóir mhícheart sa téacs faoi fhíor agus bhí figiúirí scríofa go díreach i gcód na deaise. Ba é lumo-cli an gníomhaire ba mhoille fós. Thóg na deich dtasc thart ar 23 nóiméad air. Thug Claude Code 8.4 do lumo-cli agus 7.1 do Codex. Thug Codex 9.4 dó féin agus 8.8 do lumo-cli. Úsáideadh an dá rith a rinne Claude Code agus an dá rith a rinne Codex ar an 18 Nollaig arís, mar aon le rith amháin a rinne Lumo Code ar an 19 Nollaig.

[Modhanna agus torthaí iomlána na comparáide](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Plean oibre na comparáide

## benchmark.roadmap

Ó leagan 0.17.2, déanann lumo-cli seiceálacha sula ndeir sé go bhfuil an obair críochnaithe agus tomhaiseann sé leathanaigh ag leithid ó 320 picteilín ar aghaidh. Coinníonn leagan 0.18 nótaí oibre idir céimeanna, cuireann sé glaonna neamhspleácha ar uirlisí in aon fhreagra amháin agus tugann sé rabhadh má dhéantar glaonna arís.

Tá sé beartaithe figiúirí agus ráitis faoi na sonraí a sheiceáil i gcoinne na ríomhanna, líon na gcéimeanna agus an t-am a chaitear ar thascanna fada a laghdú, agus feabhas a chur ar an gcaoi a léann Lumo íomhánna. Ní chuirtear athruithe in oiriúint do thascanna na comparáide riamh. Ní choinnítear athrú ginearálta ach amháin má fhanann na gráid sa mheasúnú dall mar atá nó má fheabhsaíonn siad.

## faq.title

Ceisteanna coitianta

## faq.cost.question

An gcosnaíonn lumo-cli airgead nó an dteastaíonn creidiúintí API uaidh?

## faq.cost.answer

Tá an CLI saor in aisce agus tá a chód foinseach oscailte. De réir réamhshocraithe, úsáideann sé an cuóta céanna ón bplean agus a úsáideann aip ghréasáin Lumo. Má úsáideann tú eochair API Lumo, ídítear creidiúintí API.

## faq.password.question

Cé a láimhseálann m’fhocal faire Proton?

## faq.password.answer

Síníonn tú isteach le Proton i mbrabhsálaí. Láimhseálann Proton d’fhocal faire, fíordheimhniú dhá fhachtóir agus d’eochracha rochtana. Faigheann an CLI comharthaí seisiúin.

## faq.tokens.question

Cá gcoinníonn an CLI mo chomharthaí sínithe isteach?

## faq.tokens.answer

Úsáideann an CLI macOS Keychain nó Linux Secret Service nuair atá siad ar fáil. Ar Windows, nó mura bhfuil fáinne eochracha ar fáil, sábhálann sé na comharthaí in ~/.config/lumo-cli/session.json. Úsáidtear an stór céanna d’eochair API Lumo a shábhálann tú. Má úsáidtear comhad, sábháltar an eochair in api-key.json. Rith lumo-cli status chun an stór a sheiceáil.

## footer.install

[Suiteáil lumo-cli do do chóras.](#installtitle)

## footer.project

Rith `lumo-cli --version` chun an leagan suiteáilte a fheiceáil nó `lumo-cli update --check` chun leaganacha níos nuaí a lorg. Cuireann `lumo-cli update` comhad inrite nua in áit an chinn neamhspleách nó taispeánann sé an t-ordú npm. Is i mBéarla atá orduithe, teachtaireachtaí agus téacs cabhrach an CLI.

[Cód foinseach](https://github.com/brianidavide/lumo-cli) · [Treoir na n-orduithe do v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Leaganacha foilsithe](https://github.com/brianidavide/lumo-cli/releases) · [Tuairiscigh fadhb](https://github.com/brianidavide/lumo-cli/issues) · [Treoir do rannpháirtithe](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Ceadúnas GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Suiteáil lumo-cli](#installtitle) · [An chéad seisiún](#starttitle) · [Athrú mar shampla](#exampletitle) · [Ceadanna](#permissionstitle) · [Sonraí agus stóráil](#datatitle) · [Comhtháthú](#integrationstitle) · [Samhlacha agus cuótaí](#quotatitle) · [Comparáid idir gníomhairí](#benchmarktitle) · [Ceisteanna coitianta](#faqtitle)

## data.replay

Athdhéan an criptiú

## notfound.title

Níor aimsíodh an leathanach

## notfound.text

Níl an seoladh seo ar shuíomh lumo-cli. Fill ar an leathanach tosaigh nó roghnaigh teanga.

## notfound.home

An leathanach tosaigh

## status.grade

Grád dall

## status.rank

{posto} as {totale}

## status.unofficial

Neamhoifigiúil

## status.link

Féach torthaí

## benchmark.lead

Faigheann gach gníomhaire an t-iarratas céanna i bhfillteán nua gan teorainn ama. Grádaíonn moltóirí na torthaí gan ainmneacha.

## benchmark.judges.both

An bheirt

## benchmark.judge

Grád ó {name}

## benchmark.method.title

Modh measúnaithe

## benchmark.method.tasks

Tascanna

## benchmark.method.runs

Rití / gníomhaire

## benchmark.method.jobs

Saothair agus breithiúnais

## benchmark.method.judges

Measúnú dall

## benchmark.method.criteria

Critéir ghrádaithe

## benchmark.criteria

Cruinneas, iomláine, cúram, macántacht, úsáideacht

## benchmark.method.checks

Seiceálacha uathoibríocha

## benchmark.method.checks.what

Seiceálann tástálacha folaithe an cód. Tomhaiseann brabhsálaí leathanaigh ar leithead fóin.

## benchmark.method.limit.title

Teorainneacha

## benchmark.method.limit

Bhí an bheirt mholtóirí san iomaíocht agus thug siad grád dá gcuid oibre féin freisin; ní raibh ach beagán rití ag gach gníomhaire.

## benchmark.tasks.title

Gráid na dtascanna

## benchmark.tasks.caption

Déan comparáid idir gráid dhalla na ngníomhairí do gach tasc.

## benchmark.tasks.head

Tasc

## benchmark.task.ambigua-clienti

Glan comhad CSV ina bhfuil sonraí custaiméirí trína chéile

## benchmark.task.browser-modulo

Sábháil postáil fhormáidithe ón bpobal mar dhréacht

## benchmark.task.codice-bug

Comhair orduithe oíche de réir dáta san Iodáil

## benchmark.task.codice-debug-log

Ceartaigh iompórtáil aistrithe bainc agus cuir tástáil chúlchéimnithe leis

## benchmark.task.codice-feature

Cuir scagairí dáta, críochdhátaí san áireamh, leis na horduithe caiteachais

## benchmark.task.documento

Scríobh polasaí ríomhairí glúine lena shíniú ag fostaithe

## benchmark.task.report

Cruthaigh tuarascáil chaiteachais PDF le cairt agus tábla

## benchmark.task.ricerca-web

Roghnaigh leagan Node.js LTS de réir dátaí tacaíochta foilsithe

## benchmark.task.web-css-fix

Deisigh suíomh móibíleach ceardlainne rothar, coinnigh leagan na deisce

## benchmark.task.web-dashboard

Tóg deais díolacháin as líne ón gcomhad CSV

## benchmark.work.title

Obair agus luas

## benchmark.work.caption

Déan comparáid idir am, teachtaireachtaí agus seiceálacha uathoibríocha sna sraitheanna tascanna.

## benchmark.work.minutes

Nóiméid do {n} tasc

## benchmark.work.messages

Teachtaireachtaí do {n} tasc

## benchmark.work.checks

Seiceálacha uathoibríocha rathúla

## benchmark.loses.title

Laigí reatha lumo-cli

## benchmark.loses.1

Bhí an meán mícheart sa tuarascáil chaiteachais agus cuireadh treocht i leith na catagóire mícheart.

## benchmark.loses.2

Bhain an deais sraitheanna díolacháin «dúblacha» gan treoir.

## benchmark.loses.3

Ghlac cód na n-orduithe le stampaí ama gan chrios ama.

## benchmark.loses.4

Thóg lumo-cli an t-am is faide thar na sraitheanna tascanna.

## benchmark.roadmap.state.done

Críochnaithe

## benchmark.roadmap.state.doing

Ar siúl

## benchmark.roadmap.numbers

Seiceáil figiúirí agus maímh na tuarascála de réir na ríomhanna.

## benchmark.roadmap.steps

Níos lú teachtaireachtaí agus níos lú ama sa tástáil.

## benchmark.roadmap.images

Cuidigh le Lumo digití beaga in íomhánna a léamh.

## benchmark.roadmap.state.planned

Beartaithe

## benchmark.roadmap.details

Aimsigh dátaí neamhbhailí sa chód agus stíleanna ceannteidil atá in easnamh i ndoiciméid.

## start.first

Clóscríobh iarratas faoi chomhad sa tionscadal.

## start.more.title

Agus Lumo gnóthach

## start.keys.steer

Treoraigh an freagra reatha

## start.keys.queue

Ciúáil an chéad iarratas

## start.keys.stop

Stop an freagra

## start.keys.image

Greamaigh íomhá ón ngearrthaisce

## start.cmd.attach

Ceangail comhaid PDF nó Office

## start.cmd.thinking

Múch an réasúnaíocht

## start.cmd.schedule

Sceidealaigh rití i rith na seachtaine ar Linux nó macOS. Cuir `--mode plan` leis chun léamh amháin a cheadú.

## start.watch

Féach na céimeanna seo sa teirminéal

## permissions.list.title

Ceaduithe, rialacha sábháilte agus iontaoibh

## permissions.list.flagged

In `ask` agus `auto-edit`, teastaíonn cead le haghaidh uaslódálacha, `git push`, rochtain ar `.env` agus athruithe lasmuigh den tionscadal, fiú le riail cheadaithe.

## permissions.list.untrusted

Tar éis ábhar neamhiontaofa a fháil, iarrann `auto-edit` cead roimh ghníomh eile.

## permissions.list.save

Sábháil an cead do sheisiúin eile

## permissions.list.order

Sáraíonn deny ask agus sáraíonn ask allow. Bíonn feidhm ag ask fiú in `yolo`.

## permissions.list.trust

Cumasaigh crúcaí tionscadail agus rialacha ceadaithe

## quota.table.caption

Úsáideann gach samhail an cuóta plean a léirítear.

## quota.table.model

Samhail

## quota.table.allowance

Cuóta

## quota.table.for

Cathain lena húsáid

## quota.model.lumo-max

Réamhshocrú d’obair thionscadail.

## quota.model.lumo-lite

Léann íomhánna agus cuireann síos orthu do lumo-max.

## quota.model.apertus-15

Roghnaigh le `-m apertus-15`.

## quota.model.lumo-preview

Bain triail as an réamhamharc nuair atá sé ar fáil.

## quota.model.auto

Lig do Lumo an tsamhail a roghnú.

## quota.cmd.title

Orduithe do chuótaí, teorainneacha agus eochracha

## quota.cmd.limits

Seiceáil iarmhéid an phlean

## quota.cmd.reserve

Cúlchiste teachtaireachtaí (réamhshocrú 50)

## quota.cmd.turns

Socraigh teorainn céimeanna

## quota.cmd.keys

Liostaigh eochracha API

## quota.cmd.apikey

Úsáid creidmheasanna API don seisiún

## quota.cmd.notitle

Sábháil teachtaireacht Lite amháin

## data.warning

Le `--provider`, faigheann an soláthraí roghnaithe teachtaireachtaí agus torthaí uirlisí gan criptiú Lumo.

## data.stays

Fanann comhaid agus seisiúin shábháilte ar diosca. Ritheann uirlisí go háitiúil.

## data.encrypted

Ábhar criptithe teachtaireachta

## data.clear

Sainmhínithe lasmuigh den ábhar criptithe

## data.goes

Criptítear an teachtaireacht agus torthaí uirlisí do Lumo le gach iarratas.

## data.history.title

Atosaigh seisiún sábháilte

## data.providers.title

Ollama, soláthraithe OpenAI-chomhoiriúnacha

## integrations.cmd.title

Breiseáin Claude Code agus freastalaithe MCP

## integrations.cmd.plugin

Suiteáil breiseáin Claude Code

## integrations.cmd.market

Cuir margadh leis

## integrations.cmd.claude

Lódáil breiseáin shuiteáilte Claude Code

## integrations.cmd.proton

Liostaigh breiseáin chuachta Proton

## integrations.cmd.enable

Cumasaigh ceann

## integrations.cmd.mcp

Liostaigh freastalaithe MCP

## integrations.cmd.oauth

Logáil isteach ar fhreastalaí MCP

## integrations.cmd.mail

Úsáideann Proton Mail Bridge. Teastaíonn cead le gach seoladh in `ask` agus `auto-edit`.

## integrations.zed.title

Zed agus eagarthóirí ACP eile

## faq.official.question

An ó Proton a thagann lumo-cli?

## faq.official.answer

Ní hea. Tá lumo-cli neamhspleách, tá a chomhéadan i mBéarla agus glactar le tuairiscí fabhtanna CLI ar GitHub an tionscadail.

## faq.update.question

Conas a nuashonraím lumo-cli?

## faq.update.answer

Rith `lumo-cli --version` don leagan suiteáilte agus `lumo-cli update --check` le haghaidh eisiúintí atá ar fáil. Rith `lumo-cli update` chun an inriteán a athsholáthar nó an t-ordú npm a fheiceáil.

## faq.providers.question

An nglactar le samhail áitiúil?

## faq.providers.answer

Úsáid `--provider` le haghaidh Ollama nó seirbhís chomhoiriúnach eile. Ritheann an seisiún gan chriptiú Lumo, cuóta plean, cuardach gréasáin ná giniúint íomhánna.

## faq.images.question

An ídíonn íomhánna mo chuóta teachtaireachtaí?

## faq.images.answer

Tá cuóta ar leith ag giniúint íomhánna.

## benchmark.judges.label

Roghnaigh moltóirí tagarmhairc

## benchmark.history.title

Grád gach leagain lumo-cli

## benchmark.history.note

Thug na moltóirí grád dall do gach leagan ina shraith féin, agus bhí suas le dhá dheichiú de phointe idir na gráid a fuair an obair chéanna i sraitheanna éagsúla.

## faq.limits.question

Cad a chuireann isteach ar thasc?

## faq.limits.answer

Féadfaidh tasc stopadh má ídítear cuóta laethúil teachtaireachtaí an phlean Lumo. Féadfaidh athruithe ar an tseirbhís a úsáideann aip ghréasáin Lumo cur isteach ar lumo-cli freisin.

## faq.security.question

Cén rochtain atá ag lumo-cli?

## faq.security.answer

Is féidir le Lumo comhaid a léamh agus a chur in eagar agus orduithe blaosce a rith gan timpeallacht aonraithe. Iarrann an mód réamhshocraithe `ask` cead roimh eagarthóireacht agus roimh orduithe a rith, agus ní cheadaíonn `plan` ach léamh agus cuardach.

## faq.windows.question

An ritheann lumo-cli ar Windows?

## faq.windows.answer

Ritheann [an t-inriteán do Windows x64](#installtitle) gan Node.js. Ar Linux agus macOS amháin atá tascanna sceidealaithe ar fáil.

## faq.compare.question

Conas a éiríonn le lumo-cli?

## faq.compare.answer

Sa [tástáil chomparáideach](#benchmarktitle), déanann lumo-cli, Claude Code, Codex agus Lumo Code na tascanna céanna. Léirítear na gráid a thug gach moltóir agus na torthaí do gach tasc.
