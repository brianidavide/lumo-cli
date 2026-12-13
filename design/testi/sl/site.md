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

Za namestitev brez okolja Node.js [prenesite arhiv v0.12.0 za svoj sistem](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| Sistem | Končnica imena arhiva |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Če med odgovorom pritisnete Enter, se popravek pošlje, ko trenutno orodje konča delo. Če je odgovor že končan, postane popravek naslednji poziv. Alt+Enter uvrsti besedilo v čakalno vrsto za naslednji odgovor. Esc ustavi trenutni odgovor.

S Ctrl+V priložite sliko iz odložišča (v sistemu Linux potrebujete `wl-paste` ali `xclip`). Daljše prilepljeno besedilo se na zaslonu strne, Lumo pa ga prejme v celoti. Naslov terminala prikazuje dejavnost. Če odgovor traja več kot deset sekund, se privzeto oglasi zvočni signal.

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

Lumo išče po spletu prek storitve Proton. Lokalne zahteve `fetch_url` lahko dosežejo localhost, za dostop do zasebnih naslovov pa potrebujejo odobritev.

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
| `yolo` | Uporablja običajna orodja brez vprašanja. |
| `plan` | Bere in išče. |

## permissions.try

Izberite način in znova preizkusite istih šest klicev orodij.

## permissions.web

Dodaj spletno vsebino v to sejo.

## permissions.guards

Tudi v načinu `yolo` je za označena dejanja potrebna odobritev. Mednje sodijo nalaganje podatkov, `git push`, skrbniški ukazi, dostop do prijavnih podatkov ali datotek `.env` in urejanje zunaj projekta. Če CLI ne more vprašati za dovoljenje, dejanje zavrne. Ta preverjanja ne izolirajo lupine.

Ko v sejo vstopi zunanja vsebina, ki ni vredna zaupanja, načina `auto-edit` in `yolo` pred nadaljnjim urejanjem in ukazi zahtevata odobritev. CLI iz zunanjih datotek in rezultatov MCP odstrani nevidne krmilne znake.

## permissions.rules

Pri običajni zahtevi za odobritev s tipko `s` v `.lumo/settings.local.json` shranite pravilo, ki dejanje dovoljuje tudi v prihodnjih sejah. Pri pravilih dovoljenj za Claude Code ima `deny` prednost pred `ask` in `ask` pred `allow`. Tudi če pravilo označeno dejanje dovoljuje, je zanj potrebna odobritev.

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

CLI privzeto shranjuje pogovore kot nešifriran JSON v `~/.config/lumo-cli/sessions/`. Pogovori se ne sinhronizirajo s spletno aplikacijo. Če pogovora ne želite shraniti, začnite sejo z `--no-save`. Sejo poimenujte z `-n` ali `/rename`. Z `-c` nadaljujete zadnjo sejo v tej mapi, lahko pa uporabite `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Privzeti zapis za izvoz je Markdown. Lumo lahko išče po prejšnjih sejah v tej mapi in jih bere. Njegovo orodje `remember` zapisuje opombe o projektu v `./LUMO.md` ob upoštevanju običajnih dovoljenj za urejanje.

## integrations.title

Povezave s Claude Code, Proton Mail in urejevalniki

## integrations.claude

lumo-cli bere zapise za sprožilce, strežnike MCP, podagente, ukaze s poševnico, dovoljenja in vtičnike v oblikah, ki jih uporablja Claude Code. Naloži tudi Agent Skills. Za vtičnike, omogočene v Claude Code, uporabite `--claude-plugins`.

Priloženih 15 vtičnikov Proton vsebuje 68 veščin iz aplikacij Lumo. Sprva so vsi vtičniki izklopljeni. Seznam prikažete z `lumo-cli proton-plugins`, posamezen vtičnik pa omogočite z ukazom, kot je `lumo-cli proton-plugins enable engineering`.

Z `lumo-cli mcp list` preverite strežnike, z `lumo-cli mcp login <name>` pa se prijavite prek OAuth v brskalniku. Kadar strežniki ponujajo veliko orodij, jih Lumo lahko poišče in omogoči po potrebi.

## integrations.mail

Zaženite `lumo-cli mcp add proton-mail`. Ko CLI zahteva prijavne podatke, vnesite uporabniško ime in geslo iz Proton Mail Bridge. Bridge dešifrira pošto na tem računalniku. Lumo lahko izpiše seznam sporočil, išče po njih in jih bere. CLI obravnava pošto kot zunanjo vsebino. Pošiljanje vedno zahteva odobritev, tudi v načinu `yolo`.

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

`lumo-max` je privzeti model. Če uporabljate paket, vrstica stanja ločeno prikazuje preostali kvoti Max in Lite. Modeli `lumo-lite`, `apertus-15` in `lumo-preview` ter možnost `auto` porabljajo kvoto Lite. Razpoložljivost modela Preview se lahko spreminja. Koraki, ki pregledujejo nove slike, uporabljajo Lite. Za ustvarjanje slik velja posebna kvota.

## quota.apikey

Če se prijavite s paketom, `lumo-cli keys` izpiše ključe in datume poteka. `lumo-cli keys create "laptop"` enkrat izpiše novi ključ, `lumo-cli keys delete laptop` pa ga odstrani. Za preklop s privzetega paketa na dobroimetje za API shranite ključ z `lumo-cli login --with-api-key` in ga izberite z `lumo-cli --auth api-key`.

## quota.rounds

V paketu vsak krog porabi eno sporočilo. To velja tudi za vsak korak podagenta. Samodejni naslov porabi eno sporočilo Lite. Samodejne naslove izklopite z `--no-title`. Preostalo kvoto paketa preverite z `/limits`.

Vrstica stanja prikazuje zasedenost konteksta. Ko doseže privzeti prag 85 %, CLI odstrani stare izpise orodij brez porabe sporočil. Po potrebi povzame starejše dele pogovora, kar porabi eno sporočilo iz paketa. Med sejo lahko z orodjem `read_output` pridobite izpuščene dele dolgih rezultatov.

## quota.try

Ponovi zahtevo

## quota.limits

Projekt opozarja, da lahko raba, ki močno presega običajne vzorce, šteje za čezmerno. Spremembe storitve lahko prekinejo delovanje CLI. [Načrt razvoja projekta](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Če uporabljate paket, zadnji odgovor ocenite z `/feedback up` ali `/feedback down`. Proton prejme poziv in odgovor le, če v to privolite. Z `/sign on` pri običajnih ukazih `git commit` dodate Lumo kot soavtorja.

## benchmark.title

Primerjalni preizkus modelov

## benchmark.caption

Preizkus primerja ocene, število sporočil in povprečne čase pri šestih konfiguracijah in petih nalogah.

## benchmark.results

Projekt je 12. decembra 2026 s samodejnimi preverjanji ocenil pet nalog na lestvici od 0 do 1. Pri vsaki konfiguraciji so nalogo programiranja izvedli enkrat z omejitvijo 20 sporočil, vsako od preostalih nalog pa dvakrat. Majhen vzorec omejuje primerljivost rezultatov.

| Konfiguracija | Raziskovanje | Urejanje | Pisanje | Programiranje | Presoja | Povprečna ocena | Skupaj sporočil | Povprečni čas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max s sklepanjem | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite s sklepanjem | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Naloge, rezultati in omejitve preizkusa (v italijanščini)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Namestitev lumo-cli](#installtitle) · [Prva seja](#starttitle) · [Primer urejanja](#exampletitle) · [Dovoljenja](#permissionstitle) · [Podatki in shranjevanje](#datatitle) · [Povezave](#integrationstitle) · [Modeli in kvote](#quotatitle) · [Primerjalni preizkus](#benchmarktitle) · [Pogosta vprašanja](#faqtitle)

## data.replay

Ponovi šifriranje

## notfound.title

Strani ni mogoče najti

## notfound.text

Ta naslov na spletišču lumo-cli ne obstaja. Vrnite se na začetno stran ali izberite jezik.

## notfound.home

Na začetno stran
