## hero.title

lumo-cli, epävirallinen pääteagentti Proton Lumolle

## hero.lead

lumo-cli on itsenäinen projekti, jolla ei ole sidoksia Protoniin. Lumo-tilauksella tai Lumon API-avaimella voit lukea ja muokata projektin tiedostoja, hakea koodista ja suorittaa komentoja. Tämä opas koskee versiota v0.12.0.

## hero.install

[Asenna Linuxiin, macOS:ään tai Windowsiin](#installtitle)

## a11y.skip

Siirry sisältöön

## nav.label

Sivun osiot

## nav.menu

Osiot

## nav.sections

[Ensimmäinen istunto](#starttitle) · [Käyttöoikeudet](#permissionstitle) · [Tiedot ja tallennus](#datatitle) · [UKK](#faqtitle)

## nav.language

Sivun kieli

## nav.current

Suomi

## lang.unavailable

Käännös tulossa

## copy.button

Kopioi leikepöydälle

## copy.done

Kopioitu leikepöydälle

## copy.failed

Kopiointi epäonnistui. Valitse teksti ja kopioi se itse.

## install.title

Asenna lumo-cli

## install.tabs

npm · Arkisto · Lähdekoodi

## install.npm

Asenna julkaistu npm-paketti. Tarvitset Node.js-version 22 tai uudemman.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Jos haluat asentaa ohjelman ilman Node.js:ää, [lataa järjestelmällesi sopiva v0.12.0-arkisto](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| Järjestelmä | Arkistonimen loppuosa |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Pura arkisto. Siirrä `lumo-cli` (Windowsissa `lumo-cli.exe`) PATH-muuttujassa mainittuun hakemistoon. Jos macOS estää ensimmäisen käynnistyksen, suorita seuraava komento ohjelmatiedoston kansiossa.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Käännä tämä versio lähdekoodista Node.js-versiolla 22 tai uudemmalla.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Kirjaudu sisään ja aloita istunto projektissa

## start.login

Kirjaudu sisään projektikansiosta.

```sh
lumo-cli login
```

Avaa linkki haluamallasi laitteella. Palaa päätteeseen kirjautumisen jälkeen. Jos komentorivityökalun kymmenen minuutin aikaraja ylittyy, suorita komento uudelleen.

## start.run

Tarkista käytettävissä olevat mallit ja Lumo-tilausta käyttäessäsi jäljellä olevien viestien määrä. Aloita sitten istunto.

```sh
lumo-cli status
lumo-cli
```

Jos painat Enter-näppäintä vastauksen aikana, korjauksesi lähtee, kun nykyinen työkalu on suorittanut tehtävänsä. Jos vastaus on jo valmis, korjauksesta tulee seuraava kehote. Alt+Enter siirtää tekstin jonoon seuraavaa vastausta varten. Esc keskeyttää nykyisen vastauksen.

Ctrl+V liittää kuvan leikepöydältä. Linuxissa tähän tarvitaan `wl-paste` tai `xclip`. Pitkä liitetty teksti näkyy näytössä lyhennettynä ja välittyy Lumolle kokonaan. Päätteen otsikko kertoo, milloin ohjelma työskentelee. Oletusarvoisesti pääte antaa äänimerkin, jos vastaukseen kuluu yli kymmenen sekuntia.

## example.title

Esimerkki tiedostomuutoksen hyväksymisestä

## example.edit

Oletetaan, että tiedostossa `README.md` on vain `# Setup`. Anna seuraava pyyntö tilassa `ask`.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Komentorivityökalu näyttää muutoksen ja pyytää lupaa.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Hyväksy muutos painamalla y tai hylkää se painamalla n. Vaihda tilaa nähdäksesi, milloin komentorivityökalu pyytää lupaa.

## demo.keys

Näppäimet muutoksen hyväksymiseen

## demo.replay

Toista muokkaus

## demo.mode

| Nykyinen tila | Painikkeen teksti |
| --- | --- |
| ask | Vaihda tilasta ask tilaan auto-edit |
| auto-edit | Vaihda tilasta auto-edit tilaan yolo |
| yolo | Vaihda tilasta yolo tilaan plan |
| plan | Vaihda tilasta plan tilaan ask |

## work.files

Liitä PDF- tai Office-tiedostoja (DOCX, ODT, XLSX, ODS tai RTF) merkinnällä `@path`. Komentorivityökalu poimii tiedostoista tekstin ja voi lukea useita tiedostoja kerralla. Se voi tehdä samaan tiedostoon useita muutoksia yhdellä työkalukutsulla. Asiakirjat tallentuvat Markdown- ja Word-muotoon, pyynnöstä myös PDF-muotoon. Diat tallentuvat PowerPoint-muotoon ja luodut kuvat kansioon `./lumo-images/`.

Lumo hakee tietoa verkosta Protonin kautta. Paikalliset `fetch_url`-pyynnöt voivat tavoittaa localhostin. Yksityisten verkko-osoitteiden käyttö vaatii hyväksynnän.

## work.schedules

Jos haluat päivittää TODO.md-tiedoston arkisin kello 9 aamulla, suorita seuraava komento projektikansiossa Linuxissa tai macOS:ssä.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Ajastetut tehtävät käyttävät Lumo-tilaustasi. Crontab käynnistää ne. Linuxissa varalla on käyttäjäkohtainen systemd-ajastin. Oletustila `auto-edit` sallii muutokset projektiin. Valitse `--mode plan`, jos haluat sallia vain lukemisen. Ilman käyttäjää ajettavat tehtävät estävät komentotulkin komennot, työkalujen verkkotoiminnot ja kaikki hyväksyntää vaativat toimet.

## permissions.title

Valitse, mitä Lumo saa muuttaa

## permissions.modes

Vaihda tilaa istunnon aikana näppäinyhdistelmällä Shift+Tab tai komennolla `/mode`.

| Tila | Paikalliset työkalut |
| --- | --- |
| `ask` (oletus) | Lukee tiedostoja. Pyytää luvan muokkauksiin ja komentotulkin komentoihin. |
| `auto-edit` | Tekee tavalliset muokkaukset. Pyytää luvan komentotulkin komentoihin. |
| `yolo` | Käyttää tavallisia työkaluja kysymättä. |
| `plan` | Lukee ja tekee hakuja. |

## permissions.try

Valitse tila ja kokeile uudelleen samoja kuutta työkalukutsua.

## permissions.web

Lisää verkkosisältöä tähän istuntoon.

## permissions.guards

Erikseen merkityt toimet vaativat hyväksynnän myös tilassa `yolo`. Näitä ovat esimerkiksi tiedostojen lähettäminen, `git push`, järjestelmänvalvojan komennot, tunnistetietojen tai `.env`-tiedostojen käyttö ja muutokset projektin ulkopuolella. Jos komentorivityökalu ei voi pyytää lupaa, se estää toimen. Tarkistukset eivät eristä komentotulkkia.

Kun istuntoon tulee ulkopuolista sisältöä, jota ei pidetä luotettuna, `auto-edit` ja `yolo` pyytävät luvan seuraaviin muokkauksiin ja komentoihin. Komentorivityökalu poistaa näkymättömät ohjausmerkit ulkopuolisista tiedostoista ja MCP-tuloksista.

## permissions.rules

Tavallisessa lupakyselyssä `s` tallentaa sallivan säännön tiedostoon `.lumo/settings.local.json` tulevia istuntoja varten. Claude Coden käyttöoikeussäännöissä `deny` ohittaa säännön `ask`, ja `ask` ohittaa säännön `allow`. Salliva sääntö ei ohita toimen erillistä hyväksyntävaatimusta.

## permissions.trust

Suorita projektikansiossa `lumo-cli trust`, jotta projektin koukut ja sallivat säännöt tulevat käyttöön. Sen kysyvät ja kieltävät säännöt ovat voimassa jo sitä ennen.

## data.title

Mitä Lumolle lähetetään ja mitä levylle jää

## data.machine

Tällä tietokoneella

## data.lumo

Lumolle lähetettävät tiedot

## data.network

Lumo-istunnossa tiedosto- ja komentotulkkityökalut toimivat paikallisesti ja palauttavat tulokset Lumolle. Komentorivityökalu salaa jokaisen keskustelupyynnön viestisisällön uudella AES-GCM-avaimella ja salaa myös avaimen Lumoa varten.

Työkalujen määritykset, myös MCP-määritykset, kulkevat salatun sisällön ulkopuolella. Älä sisällytä niihin salaisia tietoja. Koukut ja MCP-palvelimet voivat ottaa yhteyttä muihin palveluihin. [Protokollan kuvaus (italiaksi)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Kun käytät valitsinta `--provider`, valitsemasi OpenAI-yhteensopiva palvelu saa viestit ja työkalujen tulokset JSON-muodossa ilman Lumon viestisalausta. Voit esimerkiksi listata Ollaman mallit ja aloittaa istunnon.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Määritä omat palvelut tiedostossa `~/.config/lumo-cli/providers.json`. Paikalliset työkalut vaativat mallin, joka tukee työkalukutsuja. Muiden palveluntarjoajien kanssa käytössäsi ei ole Lumon kiintiöitä, verkkohakua, kuvien luontia eikä keskeytyneen tehtävän jatkamista.

## data.history

Komentorivityökalu tallentaa keskustelut oletusarvoisesti salaamattomassa JSON-muodossa kansioon `~/.config/lumo-cli/sessions/`. Ne eivät synkronoidu verkkosovellukseen. Jos haluat jättää keskustelun tallentamatta, käynnistä ohjelma valitsimella `--no-save`. Nimeä istunto valitsimella `-n` tai komennolla `/rename`. Jatka tämän kansion viimeisintä istuntoa valitsimella `-c` tai valitse istunto tunnisteella `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Viennin oletusmuoto on Markdown. Lumo voi hakea tämän kansion aiemmista istunnoista ja lukea niitä. Sen `remember`-työkalu kirjoittaa projektin muistiinpanoja tiedostoon `./LUMO.md` tavallisilla muokkausoikeuksilla.

## integrations.title

Claude Code, Proton Mail ja editorien liitännät

## integrations.claude

lumo-cli lukee Claude Coden muotoisia koukkujen, MCP-palvelinten, aliagenttien, vinoviivakomentojen, käyttöoikeuksien ja lisäosien määrityksiä. Se lataa myös Agent Skills -taitoja. Ota Claude Codessa aktivoidut lisäosat käyttöön valitsimella `--claude-plugins`.

Mukana tulevat 15 Proton-lisäosaa sisältävät 68 taitoa Lumon sovelluksista. Aluksi kaikki lisäosat ovat poissa käytöstä. Listaa ne komennolla `lumo-cli proton-plugins` tai ota yksi niistä käyttöön komennolla `lumo-cli proton-plugins enable engineering`.

Tarkista palvelimet komennolla `lumo-cli mcp list`. Kirjaudu selaimessa OAuthilla komennolla `lumo-cli mcp login <name>`. Jos palvelimilla on paljon työkaluja, Lumo voi etsiä ja ottaa niitä käyttöön tarpeen mukaan.

## integrations.mail

Suorita `lumo-cli mcp add proton-mail`. Anna pyydettäessä Proton Mail Bridgestä saamasi käyttäjätunnus ja salasana. Bridge purkaa viestien salauksen tällä tietokoneella. Lumo voi luetella viestejä, hakea niistä ja lukea niitä. Komentorivityökalu käsittelee sähköpostia ulkopuolisena sisältönä. Lähettäminen vaatii aina hyväksynnän, myös tilassa `yolo`.

## integrations.zed

Zed ja muut Agent Client Protocol (ACP) -editorit ajavat komentoa `lumo-cli --acp` vakiosyötteen ja -tulosteen kautta. Kirjaudu kerran sisään päätteessä ja lisää sitten Lumon määritys Zedin `settings.json`-tiedostoon.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Ohjelmat, jotka käyttävät Claude Coden rivinvaihdoilla eroteltua JSON-muotoa, voivat käynnistää komentorivityökalun näillä valitsimilla.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Reasonancen määritysesimerkki](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Mallit, kiintiö ja API-krediitit

## quota.models

Oletusmalli on `lumo-max`. Tilausta käytettäessä tilarivi näyttää Maxin ja Liten viestisaldot erikseen. Mallit `lumo-lite`, `apertus-15` ja `lumo-preview` sekä valinta `auto` käyttävät Liten kiintiötä. Preview-mallin saatavuus voi vaihdella. Uusien kuvien tarkasteluun käytetään Liteä. Kuvien luonnilla on oma kiintiönsä.

## quota.apikey

Kun kirjaudut sisään tilauksellasi, `lumo-cli keys` näyttää avaimet ja niiden vanhenemispäivät. Komento `lumo-cli keys create "laptop"` näyttää uuden avaimen kerran. Komento `lumo-cli keys delete laptop` poistaa sen. Jos haluat käyttää oletusarvoisen tilauksen sijaan API-krediittejä, tallenna avain komennolla `lumo-cli login --with-api-key` ja valitse se komennolla `lumo-cli --auth api-key`.

## quota.rounds

Tilauksen kiintiöstä kuluu yksi viesti joka kierroksella, myös jokaisessa aliagentin vaiheessa. Otsikon luominen automaattisesti maksaa yhden Lite-viestin. Voit ohittaa otsikon luonnin valitsimella `--no-title`. Tarkista tilauksen jäljellä oleva kiintiö komennolla `/limits`.

Tilarivi näyttää, kuinka suuri osa kontekstista on käytössä. Kun käyttö saavuttaa oletusrajan 85 %, komentorivityökalu tyhjentää vanhoja työkalutuloksia viestejä kuluttamatta. Tarvittaessa se tiivistää keskustelun aiempia osia, mikä kuluttaa tilauksesta yhden viestin. Istunnon aikana `read_output` hakee pitkistä tuloksista pois jätetyt osat.

## quota.try

Toista pyyntö

## quota.limits

Projektin mukaan tavanomaisen käytön huomattava ylittäminen voidaan katsoa liialliseksi käytöksi. Palvelun muutokset voivat keskeyttää komentorivityökalun toiminnan. [Projektin etenemissuunnitelma](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Tilausta käyttäessäsi voit arvioida viimeisen vastauksen komennolla `/feedback up` tai `/feedback down`. Proton saa kehotteen ja vastauksen vain suostumuksellasi. Komento `/sign on` lisää Lumon toiseksi tekijäksi tavallisiin `git commit` -komentoihin.

## benchmark.title

Mallien vertailu

## benchmark.caption

Vertailussa tarkastellaan kuuden kokoonpanon pisteitä, viestimääriä ja keskimääräisiä suoritusaikoja viidessä tehtävässä.

## benchmark.results

Projekti arvioi 12. joulukuuta 2026 viisi tehtävää automaattisilla tarkistuksilla asteikolla 0–1. Kukin kokoonpano suoritti ohjelmointitehtävän kerran 20 viestin rajalla ja muut tehtävät kahdesti. Pieni otos rajoittaa vertailua.

| Kokoonpano | Tiedonhaku | Muokkaus | Kirjoittaminen | Ohjelmointi | Harkinta | Pisteiden keskiarvo | Viestejä yhteensä | Aika keskimäärin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max, päättely käytössä | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite, päättely käytössä | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Vertailun tehtävät, tulokset ja rajoitukset (italiaksi)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

## faq.title

Usein kysytyt kysymykset

## faq.cost.question

Maksaako lumo-cli tai tarvitaanko siihen API-krediittejä?

## faq.cost.answer

Komentorivityökalu on ilmainen ja sen lähdekoodi on avoin. Se käyttää oletusarvoisesti samaa tilauskiintiötä kuin Lumon verkkosovellus. Lumon API-avaimen käyttö kuluttaa API-krediittejä.

## faq.password.question

Kuka käsittelee Proton-salasanani?

## faq.password.answer

Kirjaudut Proton-tilillesi selaimessa. Proton käsittelee salasanasi, kaksivaiheisen tunnistautumisen ja pääsyavaimet. Komentorivityökalu saa istuntotunnisteet.

## faq.tokens.question

Missä komentorivityökalu säilyttää kirjautumistunnisteeni?

## faq.tokens.answer

Komentorivityökalu käyttää macOS Keychain- tai Linux Secret Service -säilöä, jos sellainen on saatavilla. Windowsissa tai ilman avainnippua se tallentaa tunnisteet tiedostoon ~/.config/lumo-cli/session.json. Lumon API-avain tallentuu samaan säilöön. Tiedostoon tallennettaessa sen nimi on api-key.json. Tarkista käytössä oleva säilö komennolla lumo-cli status.

## footer.install

[Asenna lumo-cli järjestelmääsi.](#installtitle)

## footer.project

Tarkista asennettu versio komennolla `lumo-cli --version` ja uudempien julkaisujen saatavuus komennolla `lumo-cli update --check`. Komento `lumo-cli update` korvaa itsenäisen ohjelmatiedoston tai tulostaa npm-komennon. Komentorivityökalun komennot, viestit ja ohjeet ovat englanniksi.

[Lähdekoodi](https://github.com/brianidavide/lumo-cli) · [Version v0.12.0 komento-ohje](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Julkaisut](https://github.com/brianidavide/lumo-cli/releases) · [Ilmoita ongelmasta](https://github.com/brianidavide/lumo-cli/issues) · [Osallistumisohje](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only-lisenssi](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Asenna lumo-cli](#installtitle) · [Ensimmäinen istunto](#starttitle) · [Esimerkkimuokkaus](#exampletitle) · [Käyttöoikeudet](#permissionstitle) · [Tiedot ja tallennus](#datatitle) · [Integraatiot](#integrationstitle) · [Mallit ja kiintiö](#quotatitle) · [Mallivertailu](#benchmarktitle) · [UKK](#faqtitle)

## data.replay

Toista salaus

## notfound.title

Sivua ei löydy

## notfound.text

Tätä osoitetta ei ole lumo-cli-sivustolla. Palaa etusivulle tai valitse kieli.

## notfound.home

Siirry etusivulle
