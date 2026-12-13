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

Chun é a shuiteáil gan Node.js, [íoslódáil cartlann v0.12.0 do do chóras](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| Córas | Deireadh ainm na cartlainne |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Le linn freagra, brúigh Enter chun ceartúchán a sheoladh a luaithe a chríochnaíonn an uirlis reatha. Má tá an freagra críochnaithe, úsáidtear an ceartúchán mar an chéad iarratas eile. Cuireann Alt+Enter téacs sa scuaine don chéad fhreagra eile. Stopann Esc an freagra reatha.

Ceanglaíonn Ctrl+V íomhá ón ngearrthaisce leis an iarratas (teastaíonn `wl-paste` nó `xclip` ar Linux). Nuair a ghreamaíonn tú téacs fada, giorraítear ar an scáileán é ach faigheann Lumo ina iomláine é. Léiríonn teideal an teirminéil an ghníomhaíocht. De réir réamhshocraithe, cloistear clog má thógann freagra níos mó ná deich soicind.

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

Cuardaíonn Lumo an gréasán trí Proton. Is féidir le hiarratais áitiúla `fetch_url` localhost a rochtain. Ní mór cead a thabhairt dóibh chun seoltaí príobháideacha a rochtain.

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
| `yolo` | Ritheann sé na gnáthuirlisí gan cead a iarraidh. |
| `plan` | Léann sé agus cuardaíonn sé. |

## permissions.try

Roghnaigh mód chun na sé ghlao chéanna ar uirlisí a thriail arís.

## permissions.web

Cuir ábhar ón ngréasán leis an seisiún seo.

## permissions.guards

Fiú sa mhód `yolo`, teastaíonn cead i gcás gníomhartha a bhfuil bratach leo. Orthu sin tá uaslódálacha, `git push`, orduithe riarthóra, rochtain ar dhintiúir nó ar chomhaid `.env` agus athruithe lasmuigh den tionscadal. Mura féidir leis an CLI cead a iarraidh, diúltaíonn sé dóibh. Ní chuireann na seiceálacha seo an bhlaosc i dtimpeallacht aonraithe.

Nuair a thagann ábhar seachtrach nach bhfuil iontaofa isteach i seisiún, iarrann `auto-edit` agus `yolo` cead sula ndéantar tuilleadh athruithe nó sula ritear orduithe eile. Baineann an CLI carachtair rialaithe dhofheicthe de chomhaid sheachtracha agus de thorthaí MCP.

## permissions.rules

Nuair a iarrtar cead le haghaidh gnáthghnímh, sábhálann an eochair `s` riail in `.lumo/settings.local.json` a cheadaíonn an gníomh i seisiúin amach anseo. I rialacha ceada Claude Code, bíonn tosaíocht ag `deny` ar `ask` agus ag `ask` ar `allow`. Má tá bratach le gníomh, teastaíonn cead fiú má tá riail ann a cheadaíonn é.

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

De réir réamhshocraithe, sábhálann an CLI comhráite mar JSON neamhchriptithe in `~/.config/lumo-cli/sessions/`. Ní shioncronaítear leis an aip ghréasáin iad. Tosaigh le `--no-save` chun an comhrá a fhágáil gan sábháil. Tabhair ainm ar sheisiún le `-n` nó `/rename`. Úsáid `-c` chun filleadh ar an seisiún is déanaí san fhillteán seo, nó úsáid `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Is é Markdown an fhormáid easpórtála réamhshocraithe. Is féidir le Lumo seisiúin roimhe seo a bhaineann leis an bhfillteán a chuardach agus a léamh. Scríobhann an uirlis `remember` nótaí faoin tionscadal in `./LUMO.md` faoi na gnáthcheadanna eagarthóireachta.

## integrations.title

Claude Code, Proton Mail agus eagarthóirí

## integrations.claude

Léann lumo-cli formáidí Claude Code do chrúcaí, freastalaithe MCP, foghníomhairí, orduithe a thosaíonn le slais, ceadanna agus breiseáin. Lódálann sé Agent Skills freisin. Úsáid `--claude-plugins` le haghaidh breiseáin atá cumasaithe in Claude Code.

Tá 68 scil ó aipeanna Lumo sna 15 bhreiseán Proton a thagann leis an gclár. Bíonn na breiseáin ar fad díchumasaithe ar dtús. Liostaigh iad le `lumo-cli proton-plugins` nó cumasaigh ceann acu le `lumo-cli proton-plugins enable engineering`.

Úsáid `lumo-cli mcp list` chun na freastalaithe a sheiceáil agus `lumo-cli mcp login <name>` le haghaidh OAuth sa bhrabhsálaí. Má chuireann freastalaithe go leor uirlisí ar fáil, is féidir le Lumo iad a aimsiú agus a chumasú de réir mar a iarrtar iad.

## integrations.mail

Rith `lumo-cli mcp add proton-mail`. Nuair a iarrtar ort é, cuir isteach an t-ainm úsáideora agus an focal faire ó Proton Mail Bridge. Díchriptíonn Bridge an ríomhphost ar an ríomhaire seo. Is féidir le Lumo teachtaireachtaí a liostú, a chuardach agus a léamh. Déileálann an CLI leis an ríomhphost mar ábhar seachtrach. Teastaíonn cead i gcónaí chun teachtaireacht a sheoladh, fiú sa mhód `yolo`.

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

Is é `lumo-max` an tsamhail réamhshocraithe. Má tá plean in úsáid agat, taispeántar iarmhéid Max agus iarmhéid Lite ar leithligh sa líne stádais. Baineann `lumo-lite`, `apertus-15`, `lumo-preview` agus `auto` úsáid as cuóta Lite. D’fhéadfadh infhaighteacht Preview athrú. Úsáideann na céimeanna a scrúdaíonn íomhánna nua Lite. Tá cuóta ar leith ag giniúint íomhánna.

## quota.apikey

Má shíníonn tú isteach le do phlean, taispeánann `lumo-cli keys` na heochracha agus a ndátaí éaga. Taispeánann `lumo-cli keys create "laptop"` eochair nua uair amháin agus scriosann `lumo-cli keys delete laptop` í. Chun creidiúintí API a úsáid in áit an phlean réamhshocraithe, sábháil eochair le `lumo-cli login --with-api-key` agus roghnaigh í le `lumo-cli --auth api-key`.

## quota.rounds

Má tá plean in úsáid agat, ídítear teachtaireacht amháin in aghaidh gach babhta, gach céim de chuid foghníomhaire san áireamh. Cosnaíonn teideal uathoibríoch teachtaireacht Lite amháin. Úsáid `--no-title` chun na teidil sin a fhágáil ar lár. Cuir isteach `/limits` chun iarmhéid an phlean a sheiceáil.

Léiríonn an líne stádais cé mhéad den chomhthéacs atá in úsáid. Nuair a shroicheann sé 85% de réir réamhshocraithe, glanann an CLI sean-aschur na n-uirlisí gan teachtaireacht a ídiú. Más gá, déanann sé achoimre ar chomhráite níos sine ar chostas teachtaireachta amháin ón bplean. Le linn an tseisiúin, aisghabhann `read_output` na codanna a fágadh ar lár i dtorthaí fada.

## quota.try

Taispeáin an t-iarratas arís

## quota.limits

Deir an tionscadal go bhféadfaí úsáid atá i bhfad thar an ngnáthleibhéal a mheas mar úsáid iomarcach. Féadfaidh athruithe ar an tseirbhís cur isteach ar oibriú an CLI. [Plean forbartha an tionscadail](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Má tá plean in úsáid agat, déan an freagra deireanach a rátáil le `/feedback up` nó `/feedback down`. Ní fhaigheann Proton an t-iarratas agus an freagra ach le do thoiliú. Úsáid `/sign on` chun Lumo a chur leis mar chomhúdar nuair a ritheann tú gnáthordú `git commit`.

## benchmark.title

Tástáil chomparáideach ar na samhlacha

## benchmark.caption

Déantar comparáid idir scóir, líon teachtaireachtaí agus meánamanna sé chumraíocht ar chúig thasc.

## benchmark.results

Ar an 12 Nollaig 2026, thug an tionscadal scór idir 0 agus 1 ar chúig thasc le seiceálacha uathoibríocha. Rith gach cumraíocht an tasc ríomhchláraithe uair amháin, le teorainn 20 teachtaireacht, agus gach tasc eile faoi dhó. Cuireann méid beag an tsampla teorainn leis na comparáidí.

| Cumraíocht | Taighde | Eagarthóireacht | Scríbhneoireacht | Ríomhchlárú | Breithiúnas | Meánscór | Iomlán teachtaireachtaí | Meánam |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max le réasúnaíocht | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite le réasúnaíocht | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Tascanna, torthaí agus teorainneacha na tástála (in Iodáilis)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Suiteáil lumo-cli](#installtitle) · [An chéad seisiún](#starttitle) · [Athrú mar shampla](#exampletitle) · [Ceadanna](#permissionstitle) · [Sonraí agus stóráil](#datatitle) · [Comhtháthú](#integrationstitle) · [Samhlacha agus cuótaí](#quotatitle) · [Tástáil chomparáideach](#benchmarktitle) · [Ceisteanna coitianta](#faqtitle)

## data.replay

Athdhéan an criptiú

## notfound.title

Níor aimsíodh an leathanach

## notfound.text

Níl an seoladh seo ar shuíomh lumo-cli. Fill ar an leathanach tosaigh nó roghnaigh teanga.

## notfound.home

An leathanach tosaigh
