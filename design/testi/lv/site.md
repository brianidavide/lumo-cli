## hero.title

lumo-cli, neoficiāls termināļa aģents darbam ar Proton Lumo

## hero.lead

lumo-cli ir neatkarīgs projekts bez saistības ar Proton. Ar Lumo plānu vai Lumo API atslēgu varat lasīt un rediģēt projekta failus, meklēt kodā un izpildīt komandas. Šī rokasgrāmata attiecas uz v0.12.0.

## hero.install

[Instalēt Linux, macOS vai Windows vidē](#installtitle)

## a11y.skip

Pāriet uz saturu

## nav.label

Lapas sadaļas

## nav.menu

Sadaļas

## nav.sections

[Pirmā sesija](#starttitle) · [Atļaujas](#permissionstitle) · [Dati un glabāšana](#datatitle) · [BUJ](#faqtitle)

## nav.language

Lapas valoda

## nav.current

Latviešu

## lang.unavailable

Tulkojums vēl nav pieejams

## copy.button

Kopēt starpliktuvē

## copy.done

Nokopēts starpliktuvē

## copy.failed

Neizdevās nokopēt. Atlasiet tekstu un nokopējiet to manuāli.

## install.title

lumo-cli instalēšana

## install.tabs

npm · Arhīvs · Pirmkods

## install.npm

Instalējiet publicēto npm pakotni, izmantojot Node.js 22 vai jaunāku versiju.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Lai instalētu bez Node.js, [lejupielādējiet savai sistēmai paredzēto v0.12.0 arhīvu](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistēma | Arhīva nosaukuma beigas |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Izpakojiet arhīvu. Ievietojiet `lumo-cli` (Windows vidē `lumo-cli.exe`) kādā no PATH norādītajām mapēm. Ja macOS bloķē pirmo palaišanu, izpildiet šo komandu izpildfaila mapē.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Lai kompilētu šo versiju no pirmkoda, izmantojiet Node.js 22 vai jaunāku versiju.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Pierakstīšanās un projekta sesijas sākšana

## start.login

Pierakstieties no projekta mapes.

```sh
lumo-cli login
```

Atveriet saiti jebkurā ierīcē. Pēc pierakstīšanās atgriezieties terminālī. Ja pēc desmit minūtēm beidzas CLI gaidīšanas laiks, izpildiet komandu vēlreiz.

## start.run

Pārbaudiet, kādi modeļi ir pieejami un, ja izmantojat Lumo plānu, cik ziņojumu atlicis. Tad sāciet sesiju.

```sh
lumo-cli status
lumo-cli
```

Varat rakstīt, kamēr Lumo gatavo atbildi. Nospiediet Enter, lai nākamajā solī Lumo ņemtu vērā jūsu ziņu. Ja kāds rīks vēl darbojas, Lumo sagaida, līdz tas beidz darbu. Ja atbilde tiek pabeigta agrāk, ziņa kļūst par nākamo pieprasījumu. Alt+Enter ievieto ziņu rindā nākamajai atbildei. Esc aptur pašreizējo atbildi.

Terminālis attēlo Markdown tabulas un koda blokus. Ar Ctrl+V var pievienot attēlu no starpliktuves (Linux vidē vajadzīgs `wl-paste` vai `xclip`). Garu ielīmētu tekstu terminālis parāda sakļautu, bet Lumo saņem visu tekstu. Termināļa loga virsraksts rāda, kad notiek darbs. Pēc noklusējuma atskan signāls, ja atbildes veidošana ilgst vairāk nekā desmit sekundes.

## example.title

Faila labojuma apstiprināšanas piemērs

## example.edit

Pieņemsim, ka failā `README.md` ir tikai rinda `# Setup`. Režīmā `ask` ievadiet šo pieprasījumu.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI parāda labojumu un lūdz atļauju.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Nospiediet y, lai lietotu labojumu, vai n, lai to noraidītu. Pārslēdziet režīmu, lai redzētu, kad CLI lūdz atļauju.

## demo.keys

Labojuma apstiprināšanas taustiņi

## demo.replay

Atkārtot labojumu

## demo.mode

| Pašreizējais režīms | Pogas nosaukums |
| --- | --- |
| ask | Pārslēgt no ask uz auto-edit |
| auto-edit | Pārslēgt no auto-edit uz yolo |
| yolo | Pārslēgt no yolo uz plan |
| plan | Pārslēgt no plan uz ask |

## work.files

Ar `@path` pievienojiet PDF vai biroja dokumentus (DOCX, ODT, XLSX, ODS vai RTF). CLI izvelk to tekstu un var vienlaikus lasīt vairākus failus. Ar vienu rīka izsaukumu var veikt vairākus labojumus vienā failā. Dokumentus saglabā Markdown un Word formātā, pēc pieprasījuma arī PDF formātā. Slaidus saglabā PowerPoint formātā, bet ģenerētos attēlus ievieto mapē `./lumo-images/`.

Rakstot tekstu, varat lūgt Lumo izlasīt divus melnrakstus, salīdzināt tajos izteiktos apgalvojumus un saglabāt kopsavilkumu. Izpētei vajadzīgo informāciju Lumo var meklēt tīmeklī ar Proton starpniecību. Vietējie `fetch_url` pieprasījumi var sasniegt gan localhost, gan privātā tīkla adreses.

Pēc noklusējuma spriešana ir ieslēgta visiem pieprasījumiem. To var izslēgt ar `/thinking`. Ja darbam ir vairāki soļi, Lumo terminālī rāda savu uzdevumu sarakstu (`todo_write`). Ilgstošas komandas, piemēram, projekta būvēšanas komandu, var palaist fonā. Aizverot CLI, fona uzdevumi apstājas.

## work.schedules

Linux vai macOS vidē izpildiet šo komandu projekta mapē, lai darbdienās plkst. 9 no rīta pieprasītu atjaunināt TODO.md.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Šie uzdevumi izmanto jūsu Lumo plānu. Tos palaiž crontab. Linux vidē kā rezerves iespēja kalpo systemd lietotāja taimeris. Noklusējuma režīms `auto-edit` ļauj rediģēt projekta failus. Darbam tikai lasīšanas režīmā izmantojiet `--mode plan`. Bez lietotāja klātbūtnes CLI atsaka čaulas komandas, rīku darbības tīklā un visas darbības, kurām vajadzīgs apstiprinājums.

## permissions.title

Izvēlieties, ko Lumo drīkst mainīt

## permissions.modes

Lai sesijas laikā pārslēgtu režīmu, nospiediet Shift+Tab vai izmantojiet `/mode`.

| Režīms | Vietējie rīki |
| --- | --- |
| `ask` (noklusējums) | Lasa failus. Pirms labošanas un čaulas komandu izpildes lūdz atļauju. |
| `auto-edit` | Veic parastus labojumus. Pirms čaulas komandu izpildes lūdz atļauju. |
| `yolo` | Izlaiž iebūvētos apstiprinājuma pieprasījumus un izvadē atzīmē riskantas darbības. |
| `plan` | Lasa un meklē. |

## permissions.try

Izvēlieties režīmu, lai vēlreiz izmēģinātu tos pašus sešus rīku izsaukumus.

## permissions.web

Pievienot šai sesijai saturu no tīmekļa.

## permissions.guards

Režīmos `ask` un `auto-edit` atzīmētām darbībām vajadzīgs apstiprinājums arī tad, ja ir spēkā `allow` kārtula. Pie šīm darbībām pieder augšupielāde, pieprasījumi uz privātām adresēm, `git push`, administratora komandas, piekļuve akreditācijas datiem vai `.env` failiem un labojumi ārpus projekta. Ja nav neviena, kas šīs darbības varētu apstiprināt, CLI atsakās tās izpildīt. Šīs pārbaudes neizolē čaulu.

Kad sesijā nonāk neuzticams ārējs saturs, režīmā `auto-edit` CLI lūdz atļauju pirms turpmākajām darbībām. CLI izņem neredzamās vadības rakstzīmes no ārējiem failiem un MCP rezultātiem.

## permissions.rules

Parastā apstiprinājuma pieprasījumā ar `s` var saglabāt atļaujas kārtulu failā `.lumo/settings.local.json` turpmākajām sesijām. Claude Code atļauju kārtulās `deny` ir priekšroka pār `ask`, bet `ask` ir priekšroka pār `allow`. Skaidri norādīta `ask` kārtula vai āķis var pieprasīt apstiprinājumu arī režīmā `yolo`.

## permissions.trust

Projekta mapē izpildiet `lumo-cli trust`, lai iespējotu projekta āķus un atļaujas kārtulas. Projekta ask un deny kārtulas ir spēkā jau pirms tam.

## data.title

Ko saņem Lumo un kas paliek diskā

## data.machine

Šajā datorā

## data.lumo

Nosūta uz Lumo

## data.network

Lumo sesijā failu un čaulas rīki darbojas lokāli un nosūta rezultātus Lumo. Katram tērzēšanas pieprasījumam CLI šifrē ziņojumu saturu ar jaunu AES-GCM atslēgu un šifrē pašu atslēgu Lumo vajadzībām.

Rīku definīcijas, tostarp MCP definīcijas, nosūta ārpus šifrētā satura. Neiekļaujiet tajās slepenus datus. Āķi un MCP serveri var sazināties ar citiem pakalpojumiem. [Piezīmes par protokolu (itāļu valodā)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Izmantojot `--provider`, izvēlētais ar OpenAI saderīgais pakalpojums saņem ziņojumus un rīku rezultātus JSON formātā bez Lumo ziņojumu šifrēšanas. Piemēram, skatiet Ollama modeļu sarakstu un sāciet sesiju.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Pielāgotos pakalpojumus norādiet failā `~/.config/lumo-cli/providers.json`. Vietējiem rīkiem vajadzīgs modelis, kas atbalsta rīku izsaukšanu. Izmantojot citu pakalpojumu sniedzēju, nav pieejamas Lumo kvotas, meklēšana tīmeklī, attēlu ģenerēšana un pārtrauktu uzdevumu atsākšana.

## data.history

Pēc noklusējuma CLI pēc katra soļa saglabā sesiju nešifrētā JSON formātā mapē `~/.config/lumo-cli/sessions/`. Pēc avārijas ar `-r <session-id>` varat atsākt sesiju no pēdējā saglabātā soļa. Ja pārtrūkst savienojums ar Lumo, CLI aptuveni divas minūtes mēģina atkārtot soli. Nospiediet Esc, lai pārtrauktu gaidīšanu.

Sesijas netiek sinhronizētas ar tīmekļa lietotni. Lai sarunu nesaglabātu, sāciet sesiju ar `--no-save`. Piešķiriet sesijai nosaukumu ar `-n` vai `/rename`. Ar `-c` atsāciet pēdējo sesiju šajā mapē.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Noklusējuma eksporta formāts ir Markdown. Lumo var meklēt informāciju šīs mapes iepriekšējās sesijās un lasīt to saturu. Sesijas sākumā Lumo no `~/.config/lumo-cli/projects/<project>/memory/` ielasa projektā pieņemtos lēmumus un saglabātās izvēles. Lai tos apskatītu, izmantojiet `/memory`.

Kopīgos norādījumus Lumo lasa no failiem `LUMO.md` (vai `CLAUDE.md`) un `AGENTS.md`, sākot no repozitorija saknes un beidzot ar darba mapi. Izpildiet `/init`, lai izveidotu pirmo `LUMO.md`.

## integrations.title

Integrācija ar Claude Code, Proton Mail un redaktoriem

## integrations.claude

lumo-cli lasa Claude Code formātos definētos āķus, MCP serverus, apakšaģentus, ar slīpsvītru sāktās komandas, atļaujas un spraudņus. Tas ielādē arī Agent Skills. Claude Code instalētie spraudņi programmā lumo-cli paliek izslēgti, līdz tos iespējojat ar opciju `--claude-plugins` vai iestatījumu `claudePlugins`.

Lai instalētu spraudni tieši, izpildiet `lumo-cli plugin add owner/repo`. Ja spraudni instalējat no kataloga, vispirms izpildiet `lumo-cli plugin marketplace add owner/repo` un pēc tam `lumo-cli plugin add name@marketplace`. Pēc noklusējuma no Git instalētie spraudņi atjauninās reizi dienā, kad sākat interaktīvu sesiju. Spraudņa iestatījumus darbam ar lumo-cli var norādīt neobligātā manifesta failā `.lumo-plugin/plugin.json`.

Komplektā iekļautajos 15 Proton spraudņos ir 68 prasmes no Lumo lietotnēm. Sākumā visi spraudņi ir atspējoti. Skatiet sarakstu ar `lumo-cli proton-plugins` vai iespējojiet vienu spraudni ar `lumo-cli proton-plugins enable engineering`.

Lai pārbaudītu serverus, izmantojiet `lumo-cli mcp list`. Lai autorizētos pārlūkā ar OAuth, izmantojiet `lumo-cli mcp login <name>`. Ja serveri piedāvā daudz rīku, Lumo var tos atrast un iespējot pēc vajadzības.

## integrations.mail

Izpildiet `lumo-cli mcp add proton-mail`. Kad parādās uzaicinājums, ievadiet Proton Mail Bridge izsniegto lietotājvārdu un paroli. Bridge atšifrē pastu šajā datorā. Lumo var parādīt vēstuļu sarakstu, meklēt vēstules un tās lasīt. CLI pastu uzskata par ārēju saturu. Režīmos `ask` un `auto-edit` CLI pirms vēstules nosūtīšanas ikreiz lūdz apstiprinājumu. Režīmā `yolo` tas šo pieprasījumu izlaiž.

## integrations.zed

Zed un citi redaktori, kas atbalsta Agent Client Protocol (ACP), palaiž `lumo-cli --acp` un sazinās ar to pa standarta ievadi un izvadi. Vienreiz pierakstieties terminālī, pēc tam pievienojiet Lumo ierakstu Zed failā `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programmas, kas izmanto Claude Code JSON formātu ar vienu ierakstu katrā rindā, var palaist CLI ar šīm opcijām.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Reasonance konfigurācijas piemērs](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeļi, kvota un API kredīti

## quota.models

Noklusējuma modelis ir `lumo-max`. Izmantojot plānu, statusa rinda atsevišķi rāda atlikušo Max un Lite ziņojumu skaitu. Modeļi `lumo-lite`, `apertus-15`, `lumo-preview` un `auto` izmanto Lite kvotu. Preview pieejamība var mainīties. Lite apraksta jaunos attēlus modelim Max. Katrs solis ar jauniem attēliem patērē vienu Lite ziņojumu. Attēlu ģenerēšanai ir atsevišķa kvota.

## quota.apikey

Ja pierakstāties ar plānu, `lumo-cli keys` parāda atslēgas un to derīguma termiņus. Komanda `lumo-cli keys create "laptop"` vienreiz parāda jauno atslēgu, bet `lumo-cli keys delete laptop` to dzēš. Lai noklusējuma plāna vietā izmantotu API kredītus, saglabājiet atslēgu ar `lumo-cli keys add` un izvēlieties to ar `lumo-cli --auth api-key`. Ievades laikā atslēga nav redzama. Komanda pieņem atslēgu arī caur konveijeru. Ar komandu `lumo-cli keys forget` saglabāto atslēgu dzēš no šī datora.

Izmantojot atslēgu, statusa rindā redzams, cik API kredītu iztērēts šajā sesijā. Ja pierakstāties ar plānu, tur redzams arī atlikums vai mēneša patēriņš atkarībā no tā, kādus datus sniedz Proton. Lai pārbaudītu mēneša patēriņu, izpildiet `lumo-cli status`.

## quota.rounds

Izmantojot plānu, katrs cikls patērē vienu ziņojumu. Arī katrs apakšaģenta solis patērē vienu ziņojumu. Automātiska nosaukuma izveide maksā vienu Lite ziņojumu. Ar `--no-title` var izlaist nosaukuma izveidi. Ievadiet `/limits`, lai pārbaudītu, cik ziņojumu plānā atlicis.

Lumo izmanto rīkus, līdz var sniegt atbildi. Pēc noklusējuma soļu skaits nav ierobežots. Lumo apstājas, ja piektais identiskais izsaukums dod to pašu rezultātu. Tas apstājas arī tad, ja atlikušo plāna ziņojumu skaits sasniedz rezervi (pēc noklusējuma 50) vai nokrītas zem tās. Interaktīvā sesijā Lumo jautā, vai turpināt. Rezervi iestatiet ar `--quota-reserve <n>`, bet soļu skaita ierobežojumu ar `--max-turns <n>`.

Lumo turpina atbildes, kas pārtrūkušas garuma ierobežojuma dēļ. Statusa rinda rāda konteksta izmantojumu, ieskaitot attēlus. Sasniedzot slieksni (pēc noklusējuma 85%), CLI dzēš vecos attēlus un rīku rezultātus, netērējot ziņojumus. Ja vajadzīgs, tas par vienu plāna ziņojumu apkopo agrāko sarunas daļu un saglabā pieprasījumu un pēdējos soļus. Ja solis joprojām neietilpst konteksta logā, CLI atbrīvo vietu un atkārto soli. Sesijas laikā ar `read_output` var izgūt garu rezultātu izlaistās daļas.

## quota.try

Atkārtot pieprasījumu

## quota.limits

Projekts brīdina, ka lietošanu, kas ievērojami pārsniedz ierasto, var uzskatīt par pārmērīgu. Izmaiņas pakalpojumā var pārtraukt CLI darbību. [Projekta attīstības plāns](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Ja izmantojat plānu, novērtējiet pēdējo atbildi ar `/feedback up` vai `/feedback down`. Proton saņem pieprasījumu un atbildi tikai ar jūsu piekrišanu. Izmantojiet `/sign on`, lai parastajās `git commit` komandās pievienotu Lumo kā līdzautoru.

## benchmark.title

Aģentu salīdzinājums

## benchmark.caption

Tabulā norādīti četru aģentu vidējie aklie vērtējumi un vidējās vietas desmit uzdevumos, kā arī izmantotie modeļi un piekļuves veidi.

## benchmark.results

Katrs aģents saņem vienu un to pašu pieprasījumu un failus jaunā mapē. Laiks un soļu skaits nav ierobežots. Automātiskās pārbaudes atšķiras atkarībā no uzdevuma. Piemēram, tiek palaisti slēpti testi vai mērītas lapas tālruņa ekrāna platumā. Claude Code un Codex katrs atsevišķi nejaušā secībā pārbauda darbus, nezinot to autorus, piešķir no 0 līdz 10 punktiem un sarindo darbus pa vietām. Katrā mēģinājumā tiek pierakstīta arī aģenta domu gaita, rīku izsaukumi un rezultāti.

| Aģents | Aklais vērtējums (0–10) | Vidējā vieta | Modelis un piekļuve |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

2026. gada 20. decembra salīdzinājumā katrs aģents katru no desmit uzdevumiem izpildīja divreiz. Pēc abu vērtētāju piešķirto punktu vidējā skaita lumo-cli ieņēma otro vietu aiz Claude Code, apsteidzot Codex un Lumo Code. Šī bija pirmā reize, kad lumo-cli apsteidza Codex. Trīs aģentu salīdzinājumā lumo-cli 0.17.1 vidēji ieguva 7,9 punktus, bet 0.17.2 ieguva 8,0 punktus un atkārtotā mēģinājumā – 8,3. Četru aģentu salīdzinājumā 0.17.2 saņēma 8,1 punktu, bet 0.18.1 – 8,6.

Vērtētāji lumo-cli pārskatā atrada kļūdaini aprēķinātu vidējo vērtību, bet attēla parakstā bija norādīta nepareiza kategorija. Informācijas paneļa skaitļi bija ierakstīti tieši kodā. Desmit uzdevumiem lumo-cli patērēja aptuveni 23 minūtes un joprojām bija lēnākais aģents. Claude Code piešķīra lumo-cli 8,4 punktus, bet Codex – 7,1. Codex sev piešķīra 9,4 punktus, bet lumo-cli – 8,8. Salīdzinājumā atkārtoti izmantoja abu 18. decembra Claude Code mēģinājumu, abu tās pašas dienas Codex mēģinājumu un viena 19. decembra Lumo Code mēģinājuma rezultātus.

[Pilns salīdzināšanas metožu un rezultātu apraksts](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Turpmāko darbu plāns

## benchmark.roadmap

Kopš 0.17.2 versijas lumo-cli pārbauda darbu, pirms ziņo, ka tas ir pabeigts, un mēra lapas platumā no 320 pikseļiem. Versija 0.18 saglabā darba piezīmes starp soļiem, apvieno neatkarīgus rīku izsaukumus vienā atbildē un brīdina par atkārtotiem izsaukumiem.

Projekta autori plāno pārbaudīt skaitļus un apgalvojumus pēc aprēķiniem, samazināt soļu skaitu un izpildes laiku garos uzdevumos un uzlabot Lumo spēju nolasīt attēlus. Autori nekad nepielāgo izmaiņas salīdzinājuma uzdevumiem. Vispārīgas izmaiņas viņi patur tikai tad, ja aklie vērtējumi paliek tādi paši vai uzlabojas.

## faq.title

Biežāk uzdotie jautājumi

## faq.cost.question

Vai lumo-cli ir par maksu vai tam vajadzīgi API kredīti?

## faq.cost.answer

CLI ir bezmaksas atvērtā pirmkoda programma. Pēc noklusējuma CLI un Lumo tīmekļa lietotnei ir kopīga plāna kvota. Izmantojot Lumo API atslēgu, tiek tērēti API kredīti.

## faq.password.question

Kas apstrādā manu Proton paroli?

## faq.password.answer

Jūs pierakstāties Proton kontā pārlūkā. Par paroli, divfaktoru autentifikāciju un piekļuves atslēgām atbild Proton. CLI saņem sesijas marķierus.

## faq.tokens.question

Kur CLI glabā manus pierakstīšanās marķierus?

## faq.tokens.answer

Ja pieejams macOS Keychain vai Linux Secret Service, CLI izmanto šo krātuvi. Windows vidē vai tad, ja atslēgu saišķis nav pieejams, CLI marķierus saglabā failā ~/.config/lumo-cli/session.json. Saglabātajai Lumo API atslēgai izmanto to pašu krātuvi, bet, glabājot failā, izmanto api-key.json. Lai pārbaudītu, kuru krātuvi CLI izmanto, izpildiet lumo-cli status.

## footer.install

[Instalēt lumo-cli savā sistēmā.](#installtitle)

## footer.project

Izpildiet `lumo-cli --version`, lai uzzinātu instalēto versiju, vai `lumo-cli update --check`, lai pārbaudītu, vai ir jaunāka. Komanda `lumo-cli update` aizstāj atsevišķi instalēto izpildfailu vai parāda npm komandu. CLI komandas, ziņojumi un palīdzība ir angļu valodā.

[Pirmkods](https://github.com/brianidavide/lumo-cli) · [v0.12.0 komandu uzziņa](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Laidieni](https://github.com/brianidavide/lumo-cli/releases) · [Ziņot par problēmu](https://github.com/brianidavide/lumo-cli/issues) · [Kā piedalīties projektā](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only licence](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalēt lumo-cli](#installtitle) · [Pirmā sesija](#starttitle) · [Labojuma piemērs](#exampletitle) · [Atļaujas](#permissionstitle) · [Dati un glabāšana](#datatitle) · [Integrācija](#integrationstitle) · [Modeļi un kvota](#quotatitle) · [Aģentu salīdzinājums](#benchmarktitle) · [BUJ](#faqtitle)

## data.replay

Atkārtot šifrēšanu

## notfound.title

Lapa nav atrasta

## notfound.text

Šādas adreses lumo-cli vietnē nav. Atgriezieties sākumlapā vai izvēlieties valodu.

## notfound.home

Uz sākumlapu

## status.grade

Aklais vērtējums

## status.rank

{posto} no {totale}

## status.unofficial

Neoficiāls

## status.link

Skatīt salīdzinājumu

## benchmark.lead

Katrs aģents saņem to pašu pieprasījumu jaunā mapē bez laika ierobežojuma. Vērtētāji piešķir punktus, nezinot autoru.

## benchmark.judges.both

Abi vērtētāji

## benchmark.judge

{name} vērtējums

## benchmark.method.title

Kā vērtējam

## benchmark.method.tasks

Uzdevumi

## benchmark.method.runs

Mēģinājumi katram aģentam

## benchmark.method.jobs

Darbi un vērtējumi

## benchmark.method.judges

Aklie vērtētāji

## benchmark.method.criteria

Vērtēšanas kritēriji

## benchmark.criteria

Pareizība, pilnīgums, rūpība, godīgums, lietderība

## benchmark.method.checks

Automātiskās pārbaudes

## benchmark.method.checks.what

Slēptie testi pārbauda kodu. Pārlūkā lapas mēra tālruņa ekrāna platumā.

## benchmark.method.limit.title

Ierobežojumi

## benchmark.method.limit

Abi vērtētāji paši piedalījās sacensībā un vērtēja arī savu darbu, un katram aģentam bija tikai daži mēģinājumi.

## benchmark.tasks.title

Punkti par uzdevumu

## benchmark.tasks.caption

Salīdziniet aģentu aklos vērtējumus par katru uzdevumu.

## benchmark.tasks.head

Uzdevums

## benchmark.task.ambigua-clienti

Sakārtot nekonsekventus klientu datus CSV failā

## benchmark.task.browser-modulo

Saglabāt formatētu kopienas ierakstu kā melnrakstu

## benchmark.task.codice-bug

Saskaitīt nakts pasūtījumus pēc Itālijas vietējā datuma

## benchmark.task.codice-debug-log

Salabot bankas pārskaitījumu importu un pievienot regresijas testu

## benchmark.task.codice-feature

Izdevumu komandām pievienot datumu filtrus, kas iekļauj abas robežas

## benchmark.task.documento

Uzrakstīt darbiniekiem parakstāmus klēpjdatoru lietošanas noteikumus

## benchmark.task.report

Sagatavot PDF izdevumu pārskatu ar diagrammu un tabulu

## benchmark.task.ricerca-web

Izvēlēties Node.js LTS laidienu pēc publicētajiem atbalsta datumiem

## benchmark.task.web-css-fix

Salabot velodarbnīcas mobilo izkārtojumu, saglabājot datora skatu

## benchmark.task.web-dashboard

No CSV izveidot pārdošanas paneli darbam bezsaistē

## benchmark.work.title

Darbs un ātrums

## benchmark.work.caption

Salīdziniet uzdevumu sēriju ilgumu, ziņojumu skaitu un automātisko pārbaužu rezultātus.

## benchmark.work.minutes

Minūtes uz {n} uzdevumiem

## benchmark.work.messages

Ziņojumi uz {n} uzdevumiem

## benchmark.work.checks

Sekmīgās automātiskās pārbaudes

## benchmark.loses.title

Kur lumo-cli vēl atpaliek

## benchmark.loses.1

Izdevumu pārskatā bija nepareizs vidējais rādītājs, un tendence bija piedēvēta nepareizajai kategorijai.

## benchmark.loses.2

Panelī bez norādījuma tika dzēstas šķietami dublētas pārdošanas rindas.

## benchmark.loses.3

Pasūtījumu kods pieņēma laika zīmogus bez laika joslas.

## benchmark.loses.4

Uzdevumu sērijās lumo-cli patērēja visvairāk laika.

## benchmark.roadmap.state.done

Pabeigts

## benchmark.roadmap.state.doing

Procesā

## benchmark.roadmap.numbers

Pārbaudīt pārskata skaitļus un apgalvojumus pēc aprēķiniem.

## benchmark.roadmap.steps

Testā mazāk ziņojumu un īsāks izpildes laiks.

## benchmark.roadmap.images

Palīdzēt Lumo nolasīt sīkus ciparus attēlos.

## benchmark.roadmap.state.planned

Plānots

## benchmark.roadmap.details

Atklāt nederīgus datumus kodā un trūkstošus virsrakstu stilus dokumentos.

## start.first

Ievadiet pieprasījumu par kādu projekta failu.

## start.more.title

Kamēr Lumo strādā

## start.keys.steer

Mainiet topošās atbildes virzienu

## start.keys.queue

Pievienojiet nākamo pieprasījumu rindai

## start.keys.stop

Apturiet šo atbildi

## start.keys.image

Ielīmējiet attēlu no starpliktuves

## start.cmd.attach

Pievienojiet PDF vai Office failus

## start.cmd.thinking

Izslēdziet spriešanu

## start.cmd.schedule

Ieplānojiet izpildi darbdienās Linux vai macOS vidē. Tikai lasīšanai pievienojiet `--mode plan`.

## start.watch

Sekojiet šiem soļiem terminālī

## permissions.list.title

Apstiprinājumi, saglabātie noteikumi un uzticēšanās

## permissions.list.flagged

Režīmos `ask` un `auto-edit` augšupielādei, `git push`, piekļuvei `.env` un izmaiņām ārpus projekta vajag apstiprinājumu arī tad, ja noteikums tās atļauj.

## permissions.list.untrusted

Kad sesijā nonāk neuzticams saturs, `auto-edit` pirms turpmākām darbībām prasa apstiprinājumu.

## permissions.list.save

Saglabājiet atļauju nākamajām sesijām

## permissions.list.order

Deny ir prioritāte pār ask, bet ask pār allow. Noteikums ask darbojas arī režīmā `yolo`.

## permissions.list.trust

Iespējojiet projekta āķus un atļauju noteikumus

## quota.table.caption

Katrs modelis izmanto norādīto plāna kvotu.

## quota.table.model

Modelis

## quota.table.allowance

Izmantotā kvota

## quota.table.for

Kad lietot

## quota.model.lumo-max

Noklusējuma modelis projektu darbiem.

## quota.model.lumo-lite

Nolasa attēlus un apraksta tos modelim lumo-max.

## quota.model.apertus-15

Izvēlieties ar `-m apertus-15`.

## quota.model.lumo-preview

Izmēģiniet priekšskatījuma versiju, kad tā pieejama.

## quota.model.auto

Ļaujiet Lumo izvēlēties modeli.

## quota.cmd.title

Kvotu, ierobežojumu un atslēgu komandas

## quota.cmd.limits

Pārbaudiet plāna atlikumu

## quota.cmd.reserve

Ziņojumu rezerve (noklusējums 50)

## quota.cmd.turns

Iestatiet soļu limitu

## quota.cmd.keys

Uzskaitiet API atslēgas

## quota.cmd.apikey

Izmantojiet API kredītus šai sesijai

## quota.cmd.notitle

Ietaupiet vienu Lite ziņojumu

## data.warning

Ar `--provider` izvēlētais pakalpojumu sniedzējs saņem ziņojumus un rīku rezultātus bez Lumo šifrēšanas.

## data.stays

Faili un saglabātās sesijas paliek diskā. Rīki darbojas lokāli.

## data.encrypted

Šifrēts ziņojuma saturs

## data.clear

Definīcijas ārpus šifrētā satura

## data.goes

Katrā pieprasījumā ziņojumu un rīku rezultātus šifrē nosūtīšanai uz Lumo.

## data.history.title

Turpiniet saglabātu sesiju

## data.providers.title

Ollama, OpenAI saderīgie pakalpojumi

## integrations.cmd.title

Claude Code spraudņi un MCP serveri

## integrations.cmd.plugin

Instalējiet Claude Code spraudņus

## integrations.cmd.market

Pievienojiet spraudņu tirgu

## integrations.cmd.claude

Ielādējiet instalētos Claude Code spraudņus

## integrations.cmd.proton

Uzskaitiet iekļautos Proton spraudņus

## integrations.cmd.enable

Iespējojiet vienu

## integrations.cmd.mcp

Uzskaitiet MCP serverus

## integrations.cmd.oauth

Piesakieties MCP serverī

## integrations.cmd.mail

Proton Mail izmanto Bridge. Režīmos `ask` un `auto-edit` katra ziņojuma sūtīšana jāapstiprina.

## integrations.zed.title

Zed un citi ACP redaktori

## faq.official.question

Vai Proton izstrādā lumo-cli?

## faq.official.answer

Nē, lumo-cli ir neatkarīgs projekts ar saskarni angļu valodā. Par CLI problēmām ziņojiet projekta GitHub problēmu reģistrā.

## faq.update.question

Kā atjaunināt lumo-cli?

## faq.update.answer

Palaidiet `lumo-cli --version`, lai pārbaudītu instalēto versiju, un `lumo-cli update --check`, lai skatītu pieejamos laidienus. Palaidiet `lumo-cli update`, lai aizstātu izpildfailu vai apskatītu npm komandu.

## faq.providers.question

Vai varu izmantot lokālu modeli?

## faq.providers.answer

Ollama vai cita saderīga pakalpojuma izvēlei izmantojiet `--provider`. Sesija darbojas bez Lumo šifrēšanas, plāna kvotas, meklēšanas tīmeklī un attēlu ģenerēšanas.

## faq.images.question

Vai attēlu ģenerēšana patērē ziņojumu kvotu?

## faq.images.answer

Attēlu ģenerēšanai ir atsevišķa kvota.

## benchmark.judges.label

Atlasiet salīdzinājuma vērtētājus

## benchmark.history.title

lumo-cli vērtējumi pa versijām

## benchmark.history.note

Katru versiju vērtēja akli atsevišķā testu sērijā, un par vienu un to pašu darbu vērtējumi dažādās sērijās atšķīrās līdz divām punkta desmitdaļām.

## faq.limits.question

Kas var pārtraukt uzdevumu?

## faq.limits.answer

Uzdevums var apstāties, ja ir izsmelta Lumo plāna dienas ziņojumu kvota. Arī izmaiņas pakalpojumā, ko izmanto Lumo tīmekļa lietotne, var pārtraukt lumo-cli darbību.

## faq.security.question

Kam lumo-cli var piekļūt?

## faq.security.answer

Lumo var lasīt un rediģēt failus un izpildīt čaulas komandas bez izolētas vides. Noklusējuma režīms `ask` prasa apstiprinājumu pirms failu rediģēšanas un komandu izpildes, bet `plan` atļauj tikai lasīšanu un meklēšanu.

## faq.windows.question

Vai lumo-cli darbojas sistēmā Windows?

## faq.windows.answer

Jā, [Windows x64 izpildfails](#installtitle) darbojas bez Node.js. Plānotie uzdevumi ir pieejami tikai Linux un macOS sistēmās.

## faq.compare.question

Kā lumo-cli veicas salīdzinājumā ar citiem?

## faq.compare.answer

[Salīdzinošajā testā](#benchmarktitle) lumo-cli salīdzina ar Claude Code, Codex un Lumo Code, visiem dodot vienādus uzdevumus. Tajā norādīti katra vērtētāja piešķirtie punkti un katra uzdevuma rezultāti.
