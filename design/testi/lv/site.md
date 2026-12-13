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

Lai instalētu bez Node.js, [lejupielādējiet savai sistēmai paredzēto v0.12.0 arhīvu](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| Sistēma | Arhīva nosaukuma beigas |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Ja atbildes veidošanas laikā nospiežat Enter, labojums tiek nosūtīts, tiklīdz rīks pabeidz darbu. Ja atbilde jau ir pabeigta, labojums kļūst par nākamo pieprasījumu. Alt+Enter ievieto tekstu rindā nākamajai atbildei. Esc aptur pašreizējo atbildi.

Ar Ctrl+V var pievienot attēlu no starpliktuves (Linux vidē vajadzīgs `wl-paste` vai `xclip`). Garu ielīmētu tekstu terminālis parāda sakļautu, bet Lumo saņem visu tekstu. Termināļa loga virsraksts rāda, kad notiek darbs. Pēc noklusējuma atskan signāls, ja atbildes veidošana ilgst vairāk nekā desmit sekundes.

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

Lumo meklē tīmeklī ar Proton starpniecību. Vietējie `fetch_url` pieprasījumi var sasniegt localhost. Piekļuvei privātām adresēm vajadzīgs apstiprinājums.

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
| `yolo` | Izmanto parastos rīkus, neprasot atļauju. |
| `plan` | Lasa un meklē. |

## permissions.try

Izvēlieties režīmu, lai vēlreiz izmēģinātu tos pašus sešus rīku izsaukumus.

## permissions.web

Pievienot šai sesijai saturu no tīmekļa.

## permissions.guards

Pat režīmā `yolo` atzīmētām darbībām vajadzīgs apstiprinājums. Pie tām pieder augšupielāde, `git push`, administratora komandas, piekļuve akreditācijas datiem vai `.env` failiem un labojumi ārpus projekta. Ja nav iespējas lūgt atļauju, CLI šīs darbības atsaka. Šīs pārbaudes neizolē čaulu.

Kad sesijā nonāk neuzticams ārējs saturs, režīmos `auto-edit` un `yolo` CLI lūdz atļauju pirms turpmākiem labojumiem un komandu izpildes. CLI izņem neredzamās vadības rakstzīmes no ārējiem failiem un MCP rezultātiem.

## permissions.rules

Parastā apstiprinājuma pieprasījumā ar `s` var saglabāt atļaujas kārtulu failā `.lumo/settings.local.json` turpmākajām sesijām. Claude Code atļauju kārtulās `deny` ir priekšroka pār `ask`, bet `ask` ir priekšroka pār `allow`. Atļaujas kārtula neatceļ prasību apstiprināt atzīmētu darbību.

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

Pēc noklusējuma CLI sarunas saglabā nešifrētā JSON formātā mapē `~/.config/lumo-cli/sessions/`. Tās netiek sinhronizētas ar tīmekļa lietotni. Lai sarunu nesaglabātu, sāciet sesiju ar `--no-save`. Piešķiriet sesijai nosaukumu ar `-n` vai `/rename`. Ar `-c` atsāciet pēdējo sesiju šajā mapē vai izmantojiet `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Noklusējuma eksporta formāts ir Markdown. Lumo var meklēt informāciju šīs mapes iepriekšējās sesijās un lasīt to saturu. Tā rīks `remember` ieraksta projekta piezīmes failā `./LUMO.md` saskaņā ar parastajām rediģēšanas atļaujām.

## integrations.title

Integrācija ar Claude Code, Proton Mail un redaktoriem

## integrations.claude

lumo-cli lasa Claude Code formātos definētos āķus, MCP serverus, apakšaģentus, ar slīpsvītru sāktās komandas, atļaujas un spraudņus. Tas ielādē arī Agent Skills. Claude Code iespējotos spraudņus ielādējiet ar `--claude-plugins`.

Komplektā iekļautajos 15 Proton spraudņos ir 68 prasmes no Lumo lietotnēm. Sākumā visi spraudņi ir atspējoti. Skatiet sarakstu ar `lumo-cli proton-plugins` vai iespējojiet vienu spraudni ar `lumo-cli proton-plugins enable engineering`.

Lai pārbaudītu serverus, izmantojiet `lumo-cli mcp list`. Lai autorizētos pārlūkā ar OAuth, izmantojiet `lumo-cli mcp login <name>`. Ja serveri piedāvā daudz rīku, Lumo var tos atrast un iespējot pēc vajadzības.

## integrations.mail

Izpildiet `lumo-cli mcp add proton-mail`. Kad parādās uzaicinājums, ievadiet Proton Mail Bridge izsniegto lietotājvārdu un paroli. Bridge atšifrē pastu šajā datorā. Lumo var parādīt vēstuļu sarakstu, meklēt vēstules un tās lasīt. CLI pastu uzskata par ārēju saturu. Vēstules nosūtīšanai vienmēr vajadzīgs apstiprinājums, arī režīmā `yolo`.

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

Noklusējuma modelis ir `lumo-max`. Izmantojot plānu, statusa rinda atsevišķi rāda atlikušo Max un Lite ziņojumu skaitu. Modeļi `lumo-lite`, `apertus-15`, `lumo-preview` un `auto` izmanto Lite kvotu. Preview pieejamība var mainīties. Jaunu attēlu analīzei izmanto Lite. Attēlu ģenerēšanai ir atsevišķa kvota.

## quota.apikey

Ja pierakstāties ar plānu, `lumo-cli keys` parāda atslēgas un to derīguma termiņus. Komanda `lumo-cli keys create "laptop"` vienreiz parāda jauno atslēgu, bet `lumo-cli keys delete laptop` to dzēš. Lai noklusējuma plāna vietā izmantotu API kredītus, saglabājiet atslēgu ar `lumo-cli login --with-api-key` un izvēlieties to ar `lumo-cli --auth api-key`.

## quota.rounds

Izmantojot plānu, katrs cikls patērē vienu ziņojumu. Arī katrs apakšaģenta solis patērē vienu ziņojumu. Automātiska nosaukuma izveide maksā vienu Lite ziņojumu. Ar `--no-title` var izlaist nosaukuma izveidi. Ievadiet `/limits`, lai pārbaudītu, cik ziņojumu plānā atlicis.

Statusa rinda rāda konteksta izmantojumu. Pēc noklusējuma, sasniedzot 85%, CLI dzēš vecos rīku rezultātus, netērējot ziņojumus. Ja vajadzīgs, tas apkopo agrāko sarunas daļu par vienu plāna ziņojumu. Sesijas laikā ar `read_output` var izgūt garu rezultātu izlaistās daļas.

## quota.try

Atkārtot pieprasījumu

## quota.limits

Projekts brīdina, ka lietošanu, kas ievērojami pārsniedz ierasto, var uzskatīt par pārmērīgu. Izmaiņas pakalpojumā var pārtraukt CLI darbību. [Projekta attīstības plāns](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Ja izmantojat plānu, novērtējiet pēdējo atbildi ar `/feedback up` vai `/feedback down`. Proton saņem pieprasījumu un atbildi tikai ar jūsu piekrišanu. Izmantojiet `/sign on`, lai parastajās `git commit` komandās pievienotu Lumo kā līdzautoru.

## benchmark.title

Modeļu salīdzinošais tests

## benchmark.caption

Testā salīdzināti sešu konfigurāciju vērtējumi, ziņojumu skaits un vidējais izpildes laiks piecos uzdevumos.

## benchmark.results

2026. gada 12. decembrī projekta komanda ar automātiskām pārbaudēm vērtēja piecus uzdevumus skalā no 0 līdz 1. Katra konfigurācija programmēšanas uzdevumu pildīja vienreiz ar 20 ziņojumu ierobežojumu, bet katru pārējo uzdevumu divreiz. Nelielais mēģinājumu skaits ierobežo iespējas salīdzināt rezultātus.

| Konfigurācija | Izpēte | Rediģēšana | Rakstīšana | Programmēšana | Spriestspēja | Vidējais vērtējums | Ziņojumu kopskaits | Vidējais laiks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max ar spriešanu | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite ar spriešanu | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Testa uzdevumi, rezultāti un ierobežojumi (itāļu valodā)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Instalēt lumo-cli](#installtitle) · [Pirmā sesija](#starttitle) · [Labojuma piemērs](#exampletitle) · [Atļaujas](#permissionstitle) · [Dati un glabāšana](#datatitle) · [Integrācija](#integrationstitle) · [Modeļi un kvota](#quotatitle) · [Salīdzinošais tests](#benchmarktitle) · [BUJ](#faqtitle)

## data.replay

Atkārtot šifrēšanu

## notfound.title

Lapa nav atrasta

## notfound.text

Šādas adreses lumo-cli vietnē nav. Atgriezieties sākumlapā vai izvēlieties valodu.

## notfound.home

Uz sākumlapu
