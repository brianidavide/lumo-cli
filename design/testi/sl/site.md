## hero.title

lumo-cli, neuradni terminalski agent za Proton Lumo

## hero.lead

lumo-cli je neodvisen projekt, ki ni povezan s podjetjem Proton. S paketom Lumo ali ključem za Lumo API lahko berete in urejate projektne datoteke, iščete po kodi in izvajate ukaze. Ta vodnik opisuje različico v0.12.0.

## hero.install

[Namestitev za Linux, macOS ali Windows](#installtitle)

## a11y.skip

Preskoči na vsebino

## nav.label

Razdelki strani

## nav.menu

Razdelki

## nav.sections

[Prva seja](#starttitle) · [Dovoljenja](#permissionstitle) · [Podatki in shranjevanje](#datatitle) · [Pogosta vprašanja](#faqtitle)

## nav.language

Jezik strani

## nav.current

Slovenščina

## lang.unavailable

Prevod še ni na voljo

## copy.button

Kopiraj v odložišče

## copy.done

Kopirano v odložišče

## copy.failed

Kopiranje ni uspelo. Označite besedilo in ga kopirajte ročno.

## install.title

Namestitev orodja lumo-cli

## install.tabs

npm · Arhiv · Izvorna koda

## install.npm

Objavljeni paket npm namestite z različico Node.js 22 ali novejšo.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Za namestitev brez okolja Node.js [prenesite arhiv v0.12.0 za svoj sistem](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistem | Končnica imena arhiva |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Razpakirajte arhiv. Datoteko `lumo-cli` (v sistemu Windows `lumo-cli.exe`) postavite v imenik na poti PATH. Če macOS prepreči prvi zagon, v imeniku z izvršljivo datoteko zaženite spodnji ukaz.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

To izdajo zgradite iz izvorne kode z različico Node.js 22 ali novejšo.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Prijava in začetek seje v projektu

## start.login

Prijavite se iz mape projekta.

```sh
lumo-cli login
```

Odprite povezavo v poljubni napravi. Po prijavi se vrnite v terminal. Če po desetih minutah poteče čas za prijavo, znova zaženite ukaz.

## start.run

Preverite modele in, če uporabljate paket Lumo, preostalo število sporočil. Nato začnite sejo.

```sh
lumo-cli status
lumo-cli
```

Pišete lahko tudi, ko Lumo še dela. Pritisnite Enter in Lumo bo vaše sporočilo upošteval pri naslednjem koraku. Če se orodje še izvaja, Lumo počaka, da se izvajanje konča. Če Lumo prej konča odgovor, postane sporočilo naslednji poziv. Alt+Enter uvrsti sporočilo v čakalno vrsto za naslednji odgovor. Esc ustavi trenutni odgovor.

Terminal prikaže tabele in bloke kode v zapisu Markdown. S Ctrl+V priložite sliko iz odložišča (v sistemu Linux potrebujete `wl-paste` ali `xclip`). Daljše prilepljeno besedilo se na zaslonu strne, Lumo pa ga prejme v celoti. Naslov terminala prikazuje dejavnost. Če odgovor traja več kot deset sekund, se privzeto oglasi zvočni signal.

## example.title

Primer odobritve spremembe datoteke

## example.edit

Denimo, da je v datoteki `README.md` samo vrstica `# Setup`. V načinu `ask` vnesite naslednjo zahtevo.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI prikaže spremembo in zaprosi za dovoljenje.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

S tipko y potrdite spremembo, s tipko n jo zavrnite ali pa preklopite način in preverite, kdaj CLI vpraša za dovoljenje.

## demo.keys

Tipke za odobritev spremembe

## demo.replay

Ponovi prikaz spremembe

## demo.mode

| Trenutni način | Besedilo gumba |
| --- | --- |
| ask | Preklopi iz ask v auto-edit |
| auto-edit | Preklopi iz auto-edit v yolo |
| yolo | Preklopi iz yolo v plan |
| plan | Preklopi iz plan v ask |

## work.files

Z zapisom `@path` priložite datoteke PDF ali pisarniške datoteke (DOCX, ODT, XLSX, ODS ali RTF). CLI iz njih izlušči besedilo in lahko prebere več datotek hkrati. Z enim klicem lahko večkrat spremeni isto datoteko. Dokumente shrani v oblikah Markdown in Word, na zahtevo tudi kot PDF. Diapozitive shrani v obliki PowerPoint, ustvarjene slike pa v `./lumo-images/`.

Pri pisanju lahko Lumo prosite, naj prebere osnutka, primerja njune trditve in shrani povzetek. Pri raziskovanju lahko Lumo išče po spletu prek storitve Proton. Lokalne zahteve `fetch_url` lahko dosežejo localhost in zasebne omrežne naslove.

Sklepanje je privzeto vklopljeno za vsako zahtevo. Izklopite ga z ukazom `/thinking`. Pri delu v več korakih Lumo v terminalu prikaže seznam svojih opravil (`todo_write`). Dolgotrajni ukazi, na primer za gradnjo projekta, se lahko izvajajo v ozadju. Ob izhodu iz CLI se opravila v ozadju ustavijo.

## work.schedules

V sistemu Linux ali macOS v mapi projekta zaženite spodnji ukaz. Z njim nastavite zahtevo za posodobitev datoteke TODO.md vsak delavnik ob 9. uri.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Ta opravila uporabljajo vaš paket Lumo. Zaganja jih crontab, v sistemu Linux je kot nadomestna možnost na voljo uporabniški časovnik systemd. Privzeti način `auto-edit` dovoljuje urejanje projekta. Za delo samo za branje uporabite `--mode plan`. Pri izvajanju brez nadzora CLI zavrne ukaze lupine, omrežna dejanja orodij in vse, kar zahteva odobritev.

## permissions.title

Izberite, kaj sme Lumo spreminjati

## permissions.modes

Med sejo preklopite način s Shift+Tab ali z ukazom `/mode`.

| Način | Lokalna orodja |
| --- | --- |
| `ask` (privzeto) | Bere datoteke. Pred urejanjem in ukazi lupine vpraša za dovoljenje. |
| `auto-edit` | Opravlja običajne spremembe. Pred ukazi lupine vpraša za dovoljenje. |
| `yolo` | Preskoči vgrajene pozive za odobritev in v izpisu označi tvegana dejanja. |
| `plan` | Bere in išče. |

## permissions.try

Izberite način in znova preizkusite istih šest klicev orodij.

## permissions.web

Dodaj spletno vsebino v to sejo.

## permissions.guards

V načinih `ask` in `auto-edit` označena dejanja zahtevajo odobritev tudi ob pravilu `allow`. Mednje sodijo nalaganje podatkov, zahteve na zasebne naslove, `git push`, skrbniški ukazi, dostop do prijavnih podatkov ali datotek `.env` in urejanje zunaj projekta. Če dejanja ne more nihče odobriti, ga CLI zavrne. Ta preverjanja ne izolirajo lupine.

Ko v sejo vstopi zunanja vsebina, ki ni vredna zaupanja, način `auto-edit` pred nadaljnjimi dejanji zahteva odobritev. CLI iz zunanjih datotek in rezultatov MCP odstrani nevidne krmilne znake.

## permissions.rules

Pri običajni zahtevi za odobritev s tipko `s` v `.lumo/settings.local.json` shranite pravilo, ki dejanje dovoljuje tudi v prihodnjih sejah. Pri pravilih dovoljenj za Claude Code ima `deny` prednost pred `ask` in `ask` pred `allow`. Izrecno pravilo `ask` ali sprožilec lahko zahteva odobritev tudi v načinu `yolo`.

## permissions.trust

V mapi projekta zaženite `lumo-cli trust`, da omogočite sprožilce in pravila, ki dovoljujejo dejanja. Pravila projekta, ki zahtevajo odobritev ali dejanje prepovedujejo, veljajo že prej.

## data.title

Kaj prejme Lumo in kaj ostane na disku

## data.machine

Na tem računalniku

## data.lumo

Poslano storitvi Lumo

## data.network

V seji Lumo se orodja za delo z datotekami in lupino izvajajo lokalno ter rezultate vrnejo storitvi Lumo. Pri vsaki zahtevi v klepetu Lumo CLI šifrira vsebino sporočila z novim ključem AES-GCM, nato pa ta ključ šifrira za Lumo.

Definicije orodij, tudi tiste za MCP, se prenašajo zunaj šifrirane vsebine. Vanje ne vnašajte skrivnih podatkov. Sprožilci in strežniki MCP lahko vzpostavijo povezavo z drugimi storitvami. [Opombe o protokolu (v italijanščini)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Če uporabite `--provider`, izbrana storitev, združljiva z OpenAI, prejme sporočila in rezultate orodij v obliki JSON brez šifriranja sporočil Lumo. Spodnji primer izpiše modele Ollama in začne sejo.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Storitve po meri vpišite v `~/.config/lumo-cli/providers.json`. Lokalna orodja potrebujejo model, ki podpira klice orodij. Pri drugem ponudniku niso na voljo kvote Lumo, spletno iskanje, ustvarjanje slik in opravila, ki jih je mogoče nadaljevati.

## data.history

CLI po vsakem koraku privzeto shrani sejo kot nešifriran JSON v `~/.config/lumo-cli/sessions/`. Po sesutju programa z `-r <session-id>` nadaljujete od zadnjega shranjenega koraka. Če se povezava z Lumo prekine, poskuša CLI približno dve minuti ponoviti korak. Čakanje prekinete s tipko Esc.

Seje se ne sinhronizirajo s spletno aplikacijo. Če pogovora ne želite shraniti, začnite sejo z `--no-save`. Sejo poimenujte z `-n` ali `/rename`. Z `-c` nadaljujete zadnjo sejo v tej mapi.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Privzeti zapis za izvoz je Markdown. Lumo lahko išče po prejšnjih sejah v tej mapi in jih bere. Ob začetku seje iz `~/.config/lumo-cli/projects/<project>/memory/` prebere odločitve in preference za projekt. Prikažete jih z ukazom `/memory`.

Lumo bere skupna navodila iz datotek `LUMO.md` (ali `CLAUDE.md`) in `AGENTS.md` od korenske mape repozitorija do delovne mape. Z ukazom `/init` ustvarite prvo datoteko `LUMO.md`.

## integrations.title

Povezave s Claude Code, Proton Mail in urejevalniki

## integrations.claude

lumo-cli bere zapise za sprožilce, strežnike MCP, podagente, ukaze s poševnico, dovoljenja in vtičnike v oblikah, ki jih uporablja Claude Code. Naloži tudi Agent Skills. Vtičniki, nameščeni v Claude Code, so v lumo-cli izklopljeni, dokler jih ne omogočite z možnostjo `--claude-plugins` ali nastavitvijo `claudePlugins`.

Vtičnik namestite neposredno z ukazom `lumo-cli plugin add owner/repo`. Za namestitev s tržnice zaženite `lumo-cli plugin marketplace add owner/repo`, nato `lumo-cli plugin add name@marketplace`. Vtičniki, nameščeni iz Gita, se privzeto posodobijo enkrat na dan ob zagonu interaktivne seje. Nastavitve za lumo-cli lahko navedete v neobvezni datoteki manifesta `.lumo-plugin/plugin.json`.

Priloženih 15 vtičnikov Proton vsebuje 68 veščin iz aplikacij Lumo. Sprva so vsi vtičniki izklopljeni. Seznam prikažete z `lumo-cli proton-plugins`, posamezen vtičnik pa omogočite z ukazom, kot je `lumo-cli proton-plugins enable engineering`.

Z `lumo-cli mcp list` preverite strežnike, z `lumo-cli mcp login <name>` pa se prijavite prek OAuth v brskalniku. Kadar strežniki ponujajo veliko orodij, jih Lumo lahko poišče in omogoči po potrebi.

## integrations.mail

Zaženite `lumo-cli mcp add proton-mail`. Ko CLI zahteva prijavne podatke, vnesite uporabniško ime in geslo iz Proton Mail Bridge. Bridge dešifrira pošto na tem računalniku. Lumo lahko izpiše seznam sporočil, išče po njih in jih bere. CLI obravnava pošto kot zunanjo vsebino. V načinih `ask` in `auto-edit` CLI pred vsakim pošiljanjem zahteva odobritev. V načinu `yolo` ta poziv preskoči.

## integrations.zed

Zed in drugi urejevalniki, ki podpirajo Agent Client Protocol (ACP), zaženejo `lumo-cli --acp` prek standardnega vhoda in izhoda. Enkrat se prijavite v terminalu, nato dodajte vnos za Lumo v datoteko `settings.json` urejevalnika Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programi, ki podpirajo obliko zapisa Claude Code z eno vrednostjo JSON na vrstico, lahko zaženejo CLI s spodnjima možnostma.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Primer nastavitev za Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeli, kvote in dobroimetje za API

## quota.models

`lumo-max` je privzeti model. Če uporabljate paket, vrstica stanja ločeno prikazuje preostali kvoti Max in Lite. Modeli `lumo-lite`, `apertus-15` in `lumo-preview` ter možnost `auto` porabljajo kvoto Lite. Razpoložljivost modela Preview se lahko spreminja. Lite opiše nove slike za Max. Vsak korak z novimi slikami porabi eno sporočilo Lite. Za ustvarjanje slik velja posebna kvota.

## quota.apikey

Če se prijavite s paketom, `lumo-cli keys` izpiše ključe in datume poteka. `lumo-cli keys create "laptop"` enkrat izpiše novi ključ, `lumo-cli keys delete laptop` pa ga odstrani. Za preklop s privzetega paketa na dobroimetje za API shranite ključ z `lumo-cli keys add` in ga izberite z `lumo-cli --auth api-key`. Ključ med vnosom ni viden. Ukaz ga sprejme tudi prek cevi. Ukaz `lumo-cli keys forget` odstrani shranjeni ključ iz tega računalnika.

Ko uporabite ključ, vrstica stanja prikazuje porabo dobroimetja za API v tej seji. Če se prijavite s paketom, prikaže tudi preostalo dobroimetje ali mesečno porabo, odvisno od tega, kateri podatek posreduje Proton. Mesečno porabo preverite z `lumo-cli status`.

## quota.rounds

V paketu vsak krog porabi eno sporočilo. To velja tudi za vsak korak podagenta. Samodejni naslov porabi eno sporočilo Lite. Samodejne naslove izklopite z `--no-title`. Preostalo kvoto paketa preverite z `/limits`.

Lumo uporablja orodja, dokler ne more odgovoriti. Število korakov privzeto ni omejeno. Lumo se ustavi ob petem enakem klicu z enakim rezultatom ali ko število preostalih sporočil v paketu doseže rezervo (privzeto 50) ali pade pod njo. V interaktivni seji CLI vpraša, ali naj nadaljuje. Rezervo nastavite z `--quota-reserve <n>`, največje število korakov pa z `--max-turns <n>`.

Če odgovor doseže omejitev dolžine, ga Lumo nadaljuje. Vrstica stanja prikazuje zasedenost konteksta, vključno s slikami. Ko zasedenost doseže privzeti prag 85 %, CLI odstrani stare slike in izpise orodij brez porabe sporočil. Po potrebi povzame starejše dele pogovora za eno sporočilo iz paketa ter ohrani zahtevo in zadnje korake. Če korak še vedno presega velikost kontekstnega okna, CLI sprosti prostor in poskusi znova. Med sejo lahko z orodjem `read_output` pridobite izpuščene dele dolgih rezultatov.

## quota.try

Ponovi zahtevo

## quota.limits

Projekt opozarja, da lahko raba, ki močno presega običajne vzorce, šteje za čezmerno. Spremembe storitve lahko prekinejo delovanje CLI. [Načrt razvoja projekta](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Če uporabljate paket, zadnji odgovor ocenite z `/feedback up` ali `/feedback down`. Proton prejme poziv in odgovor le, če v to privolite. Z `/sign on` pri običajnih ukazih `git commit` dodate Lumo kot soavtorja.

## benchmark.title

Primerjava agentov

## benchmark.caption

Tabela primerja povprečne ocene pri slepem ocenjevanju in povprečne uvrstitve štirih agentov pri desetih nalogah ter navaja njihove modele in načine dostopa.

## benchmark.results

Vsak agent v novi mapi dobi isto zahtevo in iste datoteke. Čas in število korakov nista omejena. Samodejna preverjanja so odvisna od naloge. Med drugim vključujejo izvajanje skritih testov in merjenje strani pri širini zaslona telefona. Claude Code in Codex vsak zase pregledata anonimizirane izdelke v naključnem vrstnem redu, jih ocenita od 0 do 10 in jih razvrstita. Pri vsaki izvedbi se zabeležijo tudi sklepanje agenta, klici orodij in njihovi rezultati.

| Agent | Slepa ocena (0–10) | Povprečna uvrstitev | Model in dostop |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

V primerjavi 20. decembra 2026 je vsak agent vsako od desetih nalog opravil dvakrat. Po povprečju ocen obeh ocenjevalcev se je lumo-cli uvrstil na drugo mesto, za Claude Code ter pred Codex in Lumo Code. Tokrat je prvič prehitel Codex. V primerjavi treh agentov je lumo-cli 0.17.1 dobil povprečno oceno 7,9, različica 0.17.2 pa oceno 8,0 in ob ponovitvi 8,3. V primerjavi štirih agentov je različica 0.17.2 dobila oceno 8,1, različica 0.18.1 pa 8,6.

Ocenjevalca sta v izdelkih lumo-cli našla napačno povprečje v poročilu, opis z napačno kategorijo in številke, zapisane neposredno v kodi nadzorne plošče. Za deset nalog je lumo-cli potreboval približno 23 minut in je ostal najpočasnejši. Claude Code je agentu lumo-cli dal višjo oceno kot agentu Codex (8,4 proti 7,1). Codex je sebe ocenil višje kot lumo-cli (9,4 proti 8,8). V primerjavi so ponovno uporabili rezultate obeh izvedb za vsakega od agentov Claude Code in Codex z 18. decembra ter ene izvedbe Lumo Code z 19. decembra.

[Celoten opis postopka in rezultati primerjave](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Načrt preizkusov

## benchmark.roadmap

Od različice 0.17.2 lumo-cli preveri rezultat, preden sporoči, da je delo končano, in meri strani pri širinah od 320 slikovnih pik naprej. Različica 0.18 med koraki hrani delovne zapiske, neodvisne klice orodij združi v enem odgovoru in opozarja na ponavljajoče se klice.

Projekt načrtuje preverjanje številk in trditev o podatkih z izračuni, manj korakov in krajši čas pri dolgih nalogah ter izboljšave pri tem, kako Lumo bere slike. Projekt sprememb nikoli ne prilagaja nalogam preizkusa. Splošne spremembe obdrži le, če slepe ocene ostanejo enake ali se izboljšajo.

## faq.title

Pogosta vprašanja

## faq.cost.question

Ali je lumo-cli plačljiv in ali zanj potrebujem dobroimetje za API?

## faq.cost.answer

CLI je brezplačen in odprtokoden. Privzeto uporablja isto kvoto paketa kot spletna aplikacija Lumo. Uporaba ključa za Lumo API porablja dobroimetje za API.

## faq.password.question

Kdo obdeluje moje geslo za Proton?

## faq.password.answer

V račun Proton se prijavite v brskalniku. Za geslo, dvofaktorsko preverjanje pristnosti in ključe za dostop poskrbi Proton. CLI prejme žetone seje.

## faq.tokens.question

Kje CLI hrani moje prijavne žetone?

## faq.tokens.answer

CLI uporablja macOS Keychain ali Linux Secret Service, če je ustrezna storitev na voljo. V sistemu Windows ali brez shrambe ključev žetone shrani v ~/.config/lumo-cli/session.json. Shranjeni ključ za Lumo API uporablja isto shrambo, pri shranjevanju v datoteko pa api-key.json. Z ukazom lumo-cli status preverite, katera shramba je v uporabi.

## footer.install

[Namestite lumo-cli za svoj sistem.](#installtitle)

## footer.project

Z ukazom `lumo-cli --version` preverite nameščeno različico, z ukazom `lumo-cli update --check` pa preverite, ali je na voljo novejša. `lumo-cli update` zamenja samostojno izvršljivo datoteko ali izpiše ukaz npm. Ukazi, sporočila in pomoč za CLI so v angleščini.

[Izvorna koda](https://github.com/brianidavide/lumo-cli) · [Pregled ukazov za v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Izdaje](https://github.com/brianidavide/lumo-cli/releases) · [Prijava težave](https://github.com/brianidavide/lumo-cli/issues) · [Navodila za sodelovanje](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licenca GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Namestitev lumo-cli](#installtitle) · [Prva seja](#starttitle) · [Primer urejanja](#exampletitle) · [Dovoljenja](#permissionstitle) · [Podatki in shranjevanje](#datatitle) · [Povezave](#integrationstitle) · [Modeli in kvote](#quotatitle) · [Primerjava agentov](#benchmarktitle) · [Pogosta vprašanja](#faqtitle)

## data.replay

Ponovi šifriranje

## notfound.title

Strani ni mogoče najti

## notfound.text

Ta naslov na spletišču lumo-cli ne obstaja. Vrnite se na začetno stran ali izberite jezik.

## notfound.home

Na začetno stran

## status.grade

Slepa ocena

## status.rank

{posto} od {totale}

## status.unofficial

Neuradno

## status.link

Prikaži rezultate

## benchmark.lead

Vsak agent dobi isto zahtevo v novi mapi brez časovne omejitve. Ocenjevalca izdelke ocenita na slepo.

## benchmark.judges.both

Oba ocenjevalca

## benchmark.judge

Ocena ({name})

## benchmark.method.title

Kako merimo

## benchmark.method.tasks

Naloge

## benchmark.method.runs

Izvedbe na agenta

## benchmark.method.jobs

Izdelki in ocene

## benchmark.method.judges

Ocenjevalca

## benchmark.method.criteria

Merila ocenjevanja

## benchmark.criteria

Pravilnost, popolnost, skrbnost, poštenost, uporabnost

## benchmark.method.checks

Samodejna preverjanja

## benchmark.method.checks.what

Skriti testi preverijo kodo. Brskalnik izmeri strani pri širini zaslona telefona.

## benchmark.method.limit.title

Omejitve

## benchmark.method.limit

Ocenjevalca sta tudi tekmovala in ocenila tudi svoje delo, vsak agent pa je imel le malo poskusov.

## benchmark.tasks.title

Ocene po nalogah

## benchmark.tasks.caption

Primerjajte slepe ocene agentov pri posameznih nalogah.

## benchmark.tasks.head

Naloga

## benchmark.task.ambigua-clienti

Urediti nepregledno datoteko CSV s podatki strank

## benchmark.task.browser-modulo

Shraniti oblikovano objavo za skupnost kot osnutek

## benchmark.task.codice-bug

Šteti nočna naročila po krajevnem datumu v Italiji

## benchmark.task.codice-debug-log

Popraviti uvoz bančnih nakazil in dodati regresijski test

## benchmark.task.codice-feature

Ukazom za stroške dodati datumski filter z vključenima mejama

## benchmark.task.documento

Napisati pravila uporabe prenosnikov, ki jih podpišejo zaposleni

## benchmark.task.report

Pripraviti poročilo o stroških v PDF z grafom in tabelo

## benchmark.task.ricerca-web

Izbrati različico Node.js LTS po objavljenih rokih podpore

## benchmark.task.web-css-fix

Popraviti mobilni prikaz kolesarske delavnice in ohraniti namiznega

## benchmark.task.web-dashboard

Iz CSV ustvariti prodajno nadzorno ploščo za delo brez povezave

## benchmark.work.title

Delo in hitrost

## benchmark.work.caption

Primerjajte čas, sporočila in samodejna preverjanja za vsako serijo nalog.

## benchmark.work.minutes

Minute za {n} nalog

## benchmark.work.messages

Sporočila za {n} nalog

## benchmark.work.checks

Uspešna samodejna preverjanja

## benchmark.loses.title

Kje lumo-cli zaostaja

## benchmark.loses.1

Poročilo o stroških je navedlo napačno povprečje in pripisalo trend napačni kategoriji.

## benchmark.loses.2

Nadzorna plošča je brez navodil odstranila »podvojene« prodajne vrstice.

## benchmark.loses.3

Koda za naročila je sprejela časovne žige brez časovnega pasu.

## benchmark.loses.4

Za serijo nalog je lumo-cli porabil največ časa.

## benchmark.roadmap.state.done

Končano

## benchmark.roadmap.state.doing

V teku

## benchmark.roadmap.numbers

Preveriti številke in trditve v poročilih z izračuni.

## benchmark.roadmap.steps

V preizkusu manj sporočil v krajšem času.

## benchmark.roadmap.images

Pomagati orodju Lumo prebrati drobne številke na slikah.

## benchmark.roadmap.state.planned

Načrtovano

## benchmark.roadmap.details

Zaznati neveljavne datume v kodi in manjkajoče sloge naslovov v dokumentih.

## start.first

Vnesite zahtevo glede datoteke v projektu.

## start.more.title

Med delom orodja Lumo

## start.keys.steer

Usmerite odgovor med nastajanjem

## start.keys.queue

Uvrstite naslednjo zahtevo v vrsto

## start.keys.stop

Ustavite odgovor

## start.keys.image

Prilepite sliko iz odložišča

## start.cmd.attach

Priložite PDF ali Officeove datoteke

## start.cmd.thinking

Izklopite sklepanje

## start.cmd.schedule

Načrtujte zagone ob delavnikih v Linuxu ali macOS. Za dostop samo za branje dodajte `--mode plan`.

## start.watch

Oglejte si postopek v terminalu

## permissions.list.title

Odobritve, shranjena pravila in zaupanje

## permissions.list.flagged

V načinih `ask` in `auto-edit` nalaganje podatkov, `git push`, dostop do `.env` in spremembe zunaj projekta zahtevajo odobritev tudi ob pravilu allow.

## permissions.list.untrusted

Po prejemu nezaupanja vredne vsebine `auto-edit` za nadaljnja dejanja zahteva odobritev.

## permissions.list.save

Shranite dovoljenje za prihodnje seje

## permissions.list.order

Deny prevlada nad ask, ask pa nad allow. Pravilo ask velja tudi v `yolo`.

## permissions.list.trust

Omogočite projektne sprožilce in pravila allow

## quota.table.caption

Vsak model uporablja prikazano kvoto paketa.

## quota.table.model

Model

## quota.table.allowance

Uporabljena kvota

## quota.table.for

Kdaj uporabiti

## quota.model.lumo-max

Privzeti model za projektno delo.

## quota.model.lumo-lite

Bere slike in jih opisuje modelu lumo-max.

## quota.model.apertus-15

Izberite z `-m apertus-15`.

## quota.model.lumo-preview

Preizkusite predogledno različico, kadar je dostopna.

## quota.model.auto

Izbiro modela prepustite orodju Lumo.

## quota.cmd.title

Ukazi za kvote, omejitve in ključe

## quota.cmd.limits

Preverite preostalo kvoto paketa

## quota.cmd.reserve

Rezerva sporočil (privzeto 50)

## quota.cmd.turns

Omejite število korakov

## quota.cmd.keys

Izpišite ključe API

## quota.cmd.apikey

Sejo poravnajte z dobroimetjem API

## quota.cmd.notitle

Prihranite eno sporočilo Lite

## data.warning

Z možnostjo `--provider` izbrani ponudnik prejme sporočila in rezultate orodij brez šifriranja Lumo.

## data.stays

Datoteke in shranjene seje ostanejo na disku. Orodja se izvajajo lokalno.

## data.encrypted

Šifrirana vsebina sporočil

## data.clear

Definicije zunaj šifrirane vsebine

## data.goes

Vsaka zahteva šifrira sporočilo in rezultate orodij za Lumo.

## data.history.title

Nadaljujte shranjeno sejo

## data.providers.title

Ollama, ponudniki, združljivi z OpenAI

## integrations.cmd.title

Vtičniki Claude Code in strežniki MCP

## integrations.cmd.plugin

Namestite vtičnike Claude Code

## integrations.cmd.market

Dodajte tržnico

## integrations.cmd.claude

Naložite nameščene vtičnike Claude Code

## integrations.cmd.proton

Izpišite priložene vtičnike Proton

## integrations.cmd.enable

Omogočite vtičnik

## integrations.cmd.mcp

Izpišite strežnike MCP

## integrations.cmd.oauth

Prijavite se v strežnik MCP

## integrations.cmd.mail

Proton Mail uporablja Bridge. Pošiljanje v načinih `ask` in `auto-edit` vsakič zahteva odobritev.

## integrations.zed.title

Zed in drugi urejevalniki ACP

## faq.official.question

Ali lumo-cli razvija Proton?

## faq.official.answer

Ne, lumo-cli je neodvisen projekt z angleškim vmesnikom. Težave s CLI prijavite na projektni strani na GitHubu.

## faq.update.question

Kako posodobim lumo-cli?

## faq.update.answer

Z `lumo-cli --version` preverite nameščeno različico, z `lumo-cli update --check` pa razpoložljive izdaje. Ukaz `lumo-cli update` zamenja izvedljivo datoteko ali izpiše ukaz npm.

## faq.providers.question

Lahko uporabim lokalni model?

## faq.providers.answer

Za Ollamo ali drugo združljivo storitev uporabite `--provider`. Seja deluje brez šifriranja Lumo, kvote paketa, spletnega iskanja in ustvarjanja slik.

## faq.images.question

Ali slike porabljajo kvoto sporočil?

## faq.images.answer

Za ustvarjanje slik velja ločena kvota.

## benchmark.judges.label

Izberite ocenjevalca preizkusa

## benchmark.history.title

Ocene različic lumo-cli

## benchmark.history.note

Ocenjevalca sta vsako različico ocenila na slepo v ločeni seriji, ocene za isto delo pa so se med serijami razlikovale za največ dve desetinki točke.

## faq.limits.question

Kaj lahko prekine nalogo?

## faq.limits.answer

Naloga se lahko ustavi, ko zmanjka dnevne kvote sporočil v paketu Lumo. Delovanje lumo-cli lahko prekinejo tudi spremembe storitve, ki jo uporablja spletna aplikacija Lumo.

## faq.security.question

Do česa lahko dostopa lumo-cli?

## faq.security.answer

Lumo lahko bere in ureja datoteke ter izvaja ukaze lupine brez peskovnika. Privzeti način `ask` pred urejanjem datotek in izvajanjem ukazov zahteva potrditev, način `plan` pa dovoljuje le branje in iskanje.

## faq.windows.question

Ali lumo-cli deluje v sistemu Windows?

## faq.windows.answer

Da, [izvedljiva datoteka za Windows x64](#installtitle) deluje brez Node.js. Načrtovana opravila so na voljo le v sistemih Linux in macOS.

## faq.compare.question

Kako se odreže med drugimi agenti?

## faq.compare.answer

[Preizkus](#benchmarktitle) primerja lumo-cli z agenti Claude Code, Codex in Lumo Code pri istih nalogah. Prikazuje ocene vsakega ocenjevalca in rezultate po nalogah.
