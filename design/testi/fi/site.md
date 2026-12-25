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

Jos haluat asentaa ohjelman ilman Node.js:ää, [lataa järjestelmällesi sopiva v0.12.0-arkisto](https://github.com/brianidavide/lumo-cli/releases/latest).

| Järjestelmä | Arkistonimen loppuosa |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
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

Voit kirjoittaa Lumon työskennellessä. Jos painat Enteriä, viestisi ohjaa vastausta seuraavassa vaiheessa. Lumo odottaa ensin, että käynnissä oleva työkalu saa työnsä valmiiksi. Jos vastaus valmistuu ensin, viestistä tulee seuraava kehote. Alt+Enter siirtää viestin jonoon seuraavaa vastausta varten. Esc keskeyttää nykyisen vastauksen.

Pääte näyttää Markdown-taulukot ja koodilohkot. Ctrl+V liittää kuvan leikepöydältä. Linuxissa tähän tarvitaan `wl-paste` tai `xclip`. Pitkä liitetty teksti näkyy näytössä lyhennettynä ja välittyy Lumolle kokonaan. Päätteen otsikko kertoo, milloin ohjelma työskentelee. Oletusarvoisesti pääte antaa äänimerkin, jos vastaukseen kuluu yli kymmenen sekuntia.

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

Kirjoitustyössä voit pyytää Lumoa lukemaan kaksi luonnosta, vertaamaan niiden väitteitä ja tallentamaan yhteenvedon. Tutkimustyötä varten Lumo voi hakea tietoa verkosta Protonin kautta. Paikalliset `fetch_url`-pyynnöt voivat tavoittaa localhostin ja yksityisverkon osoitteet.

Päättely on oletuksena käytössä kaikissa pyynnöissä. Poista se käytöstä komennolla `/thinking`. Kun työssä on useita vaiheita, Lumo näyttää tehtävälistansa (`todo_write`) päätteessä. Pitkään kestävät komennot, kuten ohjelman kääntäminen, voivat jatkua taustalla. Taustatyöt pysähtyvät, kun komentorivityökalu suljetaan.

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
| `yolo` | Ohittaa sisäänrakennetut lupakyselyt ja merkitsee riskialttiit toimet tulosteeseen. |
| `plan` | Lukee ja tekee hakuja. |

## permissions.try

Valitse tila ja kokeile uudelleen samoja kuutta työkalukutsua.

## permissions.web

Lisää verkkosisältöä tähän istuntoon.

## permissions.guards

Tiloissa `ask` ja `auto-edit` merkityt toimet vaativat hyväksynnän myös silloin, kun niihin sovelletaan `allow`-sääntöä. Näitä ovat esimerkiksi tiedostojen lähettäminen, pyynnöt yksityisverkon osoitteisiin, `git push`, järjestelmänvalvojan komennot, tunnistetietojen tai `.env`-tiedostojen käyttö ja muutokset projektin ulkopuolella. Jos hyväksyjää ei ole, komentorivityökalu estää toimen. Tarkistukset eivät eristä komentotulkkia.

Kun istuntoon tulee ulkopuolista sisältöä, jota ei pidetä luotettuna, `auto-edit` pyytää luvan ennen seuraavia toimia. Komentorivityökalu poistaa näkymättömät ohjausmerkit ulkopuolisista tiedostoista ja MCP-tuloksista.

## permissions.rules

Tavallisessa lupakyselyssä `s` tallentaa sallivan säännön tiedostoon `.lumo/settings.local.json` tulevia istuntoja varten. Claude Coden käyttöoikeussäännöissä `deny` ohittaa säännön `ask`, ja `ask` ohittaa säännön `allow`. Erikseen määritetty `ask`-sääntö tai koukku voi vaatia hyväksynnän myös tilassa `yolo`.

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

Komentorivityökalu tallentaa istunnon oletusarvoisesti jokaisen vaiheen jälkeen salaamattomassa JSON-muodossa kansioon `~/.config/lumo-cli/sessions/`. Jos ohjelma kaatuu, voit jatkaa viimeksi tallennetusta vaiheesta valitsimella `-r <session-id>`. Jos yhteys Lumoon katkeaa, komentorivityökalu yrittää samaa vaihetta uudelleen noin kahden minuutin ajan. Esc lopettaa odotuksen.

Istunnot eivät synkronoidu verkkosovellukseen. Jos haluat jättää keskustelun tallentamatta, käynnistä ohjelma valitsimella `--no-save`. Nimeä istunto valitsimella `-n` tai komennolla `/rename`. Jatka tämän kansion viimeisintä istuntoa valitsimella `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Viennin oletusmuoto on Markdown. Lumo voi hakea tämän kansion aiemmista istunnoista ja lukea niitä. Istunnon alussa Lumo lukee kansiosta `~/.config/lumo-cli/projects/<project>/memory/` projektin aiemmat päätökset ja siihen tallennetut mieltymykset. Näet ne komennolla `/memory`.

Lumo lukee yhteiset ohjeet tiedostoista `LUMO.md` (tai `CLAUDE.md`) ja `AGENTS.md` kaikista kansioista tietovaraston juuresta työkansioon asti. Suorita `/init`, niin saat ensimmäisen `LUMO.md`-tiedoston.

## integrations.title

Claude Code, Proton Mail ja editorien liitännät

## integrations.claude

lumo-cli lukee Claude Coden muotoisia koukkujen, MCP-palvelinten, aliagenttien, vinoviivakomentojen, käyttöoikeuksien ja lisäosien määrityksiä. Se lataa myös Agent Skills -taitoja. Claude Codeen asennetut lisäosat ovat poissa käytöstä lumo-cli:ssä, kunnes otat ne käyttöön valitsimella `--claude-plugins` tai asetuksella `claudePlugins`.

Asenna lisäosa suoraan komennolla `lumo-cli plugin add owner/repo`. Jos käytät lisäosaluetteloa, suorita ensin `lumo-cli plugin marketplace add owner/repo` ja sitten `lumo-cli plugin add name@marketplace`. Gitistä asennetut lisäosat päivittyvät oletusarvoisesti kerran päivässä vuorovaikutteisen istunnon alkaessa. lumo-cli:n asetukset voi määrittää valinnaisessa `.lumo-plugin/plugin.json`-manifestitiedostossa.

Mukana tulevat 15 Proton-lisäosaa sisältävät 68 taitoa Lumon sovelluksista. Aluksi kaikki lisäosat ovat poissa käytöstä. Listaa ne komennolla `lumo-cli proton-plugins` tai ota yksi niistä käyttöön komennolla `lumo-cli proton-plugins enable engineering`.

Tarkista palvelimet komennolla `lumo-cli mcp list`. Kirjaudu selaimessa OAuthilla komennolla `lumo-cli mcp login <name>`. Jos palvelimilla on paljon työkaluja, Lumo voi etsiä ja ottaa niitä käyttöön tarpeen mukaan.

## integrations.mail

Suorita `lumo-cli mcp add proton-mail`. Anna pyydettäessä Proton Mail Bridgestä saamasi käyttäjätunnus ja salasana. Bridge purkaa viestien salauksen tällä tietokoneella. Lumo voi luetella viestejä, hakea niistä ja lukea niitä. Komentorivityökalu käsittelee sähköpostia ulkopuolisena sisältönä. Tiloissa `ask` ja `auto-edit` se pyytää luvan jokaiseen lähetykseen. Tilassa `yolo` se ohittaa tämän kyselyn.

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

Oletusmalli on `lumo-max`. Tilausta käytettäessä tilarivi näyttää Maxin ja Liten viestisaldot erikseen. Mallit `lumo-lite`, `apertus-15` ja `lumo-preview` sekä valinta `auto` käyttävät Liten kiintiötä. Preview-mallin saatavuus voi vaihdella. Lite kuvailee uudet kuvat Maxille. Siihen kuluu yksi Lite-viesti jokaisessa vaiheessa, jossa on uusia kuvia. Kuvien luonnilla on oma kiintiönsä.

## quota.apikey

Kun kirjaudut sisään tilauksellasi, `lumo-cli keys` näyttää avaimet ja niiden vanhenemispäivät. Komento `lumo-cli keys create "laptop"` näyttää uuden avaimen kerran. Komento `lumo-cli keys delete laptop` poistaa sen. Jos haluat käyttää oletusarvoisen tilauksen sijaan API-krediittejä, tallenna avain komennolla `lumo-cli keys add` ja valitse se komennolla `lumo-cli --auth api-key`. Avain ei näy näytöllä, kun syötät sen. Voit myös välittää avaimen komennolle putken kautta. Komento `lumo-cli keys forget` poistaa tallennetun avaimen tältä tietokoneelta.

Kun käytät avainta, tilarivillä näkyy istunnon aikana kulutettujen API-krediittien määrä. Jos olet kirjautunut sisään myös tilauksellasi, näet lisäksi jäljellä olevan saldon tai kuluvan kuukauden kulutuksen sen mukaan, kumman tiedon Proton antaa. Voit tarkistaa kuukauden kulutuksen komennolla `lumo-cli status`.

## quota.rounds

Tilauksen kiintiöstä kuluu yksi viesti joka kierroksella, myös jokaisessa aliagentin vaiheessa. Otsikon luominen automaattisesti maksaa yhden Lite-viestin. Voit ohittaa otsikon luonnin valitsimella `--no-title`. Tarkista tilauksen jäljellä oleva kiintiö komennolla `/limits`.

Lumo käyttää työkaluja, kunnes se pystyy vastaamaan. Vaiheiden määrää ei oletusarvoisesti rajoiteta. Lumo pysähtyy, kun viides samanlainen työkalukutsu antaa saman tuloksen tai kun tilauksen viestejä on jäljellä enintään varalle jätetty määrä (oletuksena 50). Vuorovaikutteisessa istunnossa Lumo kysyy, jatketaanko. Aseta varalle jätettävien viestien määrä valitsimella `--quota-reserve <n>` tai vaiheiden enimmäismäärä valitsimella `--max-turns <n>`.

Lumo jatkaa pituusrajan vuoksi kesken jäänyttä vastausta. Tilarivi näyttää, kuinka suuri osa kontekstista on käytössä, kuvat mukaan lukien. Kun käyttö saavuttaa oletusrajan 85 %, komentorivityökalu poistaa vanhat kuvat ja työkalujen aiemmat tulosteet viestejä kuluttamatta. Tarvittaessa se tiivistää keskustelun aiempia osia ja säilyttää pyynnön sekä viimeisimmät vaiheet. Tiivistämiseen kuluu tilauksen kiintiöstä yksi viesti. Jos vaihe ei vieläkään mahdu konteksti-ikkunaan, työkalu tekee tilaa ja yrittää uudelleen. Istunnon aikana `read_output` hakee pitkistä tuloksista pois jätetyt osat.

## quota.try

Toista pyyntö

## quota.limits

Projektin mukaan tavanomaisen käytön huomattava ylittäminen voidaan katsoa liialliseksi käytöksi. Palvelun muutokset voivat keskeyttää komentorivityökalun toiminnan. [Projektin etenemissuunnitelma](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Tilausta käyttäessäsi voit arvioida viimeisen vastauksen komennolla `/feedback up` tai `/feedback down`. Proton saa kehotteen ja vastauksen vain suostumuksellasi. Komento `/sign on` lisää Lumon toiseksi tekijäksi tavallisiin `git commit` -komentoihin.

## benchmark.title

Agenttien vertailu

## benchmark.caption

Taulukossa näkyvät neljän agentin keskimääräiset sokkoarvosanat ja sijoitukset kymmenessä tehtävässä sekä kunkin käyttämä malli ja sen käyttötapa.

## benchmark.results

Kukin agentti saa saman pyynnön ja samat tiedostot uuteen kansioon. Aikaa tai vaiheiden määrää ei rajoiteta. Automaattiset tarkistukset vaihtelevat tehtävän mukaan. Niihin kuuluu esimerkiksi piilotestien suorittaminen ja sivujen mittaaminen puhelimen näytön leveydellä. Claude Code ja Codex käyvät kumpikin nimettömät tulokset läpi satunnaisessa järjestyksessä, antavat niille arvosanat asteikolla 0–10 ja asettavat ne paremmuusjärjestykseen. Jokaisesta ajosta tallennetaan myös agentin päättely, työkalukutsut ja niiden tulokset.

| Agentti | Sokkoarvosana (0–10) | Keskimääräinen sijoitus | Malli ja käyttötapa |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

Joulukuun 20. päivän 2026 vertailussa kukin agentti teki kaikki kymmenen tehtävää kahdesti. Kahden arvioijan arvosanojen keskiarvon perusteella lumo-cli sijoittui toiseksi Claude Coden jälkeen ja Codexin ja Lumo Coden edelle. Tämä oli ensimmäinen kerta, kun lumo-cli sijoittui Codexin edelle. Kolmen agentin vertailussa lumo-cli 0.17.1 sai keskiarvoksi 7,9. Versio 0.17.2 sai arvosanan 8,0 ja uusinta-ajossa 8,3. Neljän agentin vertailussa versio 0.17.2 sai arvosanan 8,1 ja versio 0.18.1 arvosanan 8,6.

Arvioijat löysivät lumo-cli:n raportista väärin lasketun keskiarvon ja kuvatekstin, jossa mainittiin väärä luokka. Koontinäytön luvut oli kirjoitettu suoraan koodiin. Kymmeneen tehtävään kului lumo-cli:ltä noin 23 minuuttia, ja se oli edelleen hitain agentti. Claude Code antoi lumo-cli:lle arvosanan 8,4 ja Codexille 7,1. Codex antoi itselleen arvosanan 9,4 ja lumo-cli:lle 8,8. Vertailussa käytettiin uudelleen Claude Coden ja Codexin molempia ajoja joulukuun 18. päivältä sekä yhtä Lumo Coden ajoa joulukuun 19. päivältä.

[Vertailumenetelmät ja kaikki tulokset](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Kehityssuunnitelma

## benchmark.roadmap

Versiosta 0.17.2 alkaen lumo-cli tarkistaa työn ennen kuin ilmoittaa sen valmistuneen ja mittaa sivuja 320 pikselin leveydestä alkaen. Versio 0.18 säilyttää muistiinpanot vaiheiden välillä, kokoaa toisistaan riippumattomat työkalukutsut samaan vastaukseen ja varoittaa toistuvista kutsuista.

Suunnitelmissa on tarkistaa luvut ja aineistoa koskevat väitteet laskelmista, vähentää pitkien tehtävien vaiheita, lyhentää niihin kuluvaa aikaa ja parantaa Lumon kykyä tulkita kuvia. Projekti tekee vain yleiskäyttöisiä muutoksia eikä sovita niitä vertailutehtäviin. Muutos pidetään vain, jos sokkoarvosanat pysyvät ennallaan tai paranevat.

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

[Asenna lumo-cli](#installtitle) · [Ensimmäinen istunto](#starttitle) · [Esimerkkimuokkaus](#exampletitle) · [Käyttöoikeudet](#permissionstitle) · [Tiedot ja tallennus](#datatitle) · [Integraatiot](#integrationstitle) · [Mallit ja kiintiö](#quotatitle) · [Agenttien vertailu](#benchmarktitle) · [UKK](#faqtitle)

## data.replay

Toista salaus

## notfound.title

Sivua ei löydy

## notfound.text

Tätä osoitetta ei ole lumo-cli-sivustolla. Palaa etusivulle tai valitse kieli.

## notfound.home

Siirry etusivulle

## status.grade

Sokkoarvosana

## status.rank

{posto}/{totale}

## status.unofficial

Epävirallinen

## status.link

Katso vertailu

## benchmark.lead

Kukin agentti saa saman tehtävän uudessa kansiossa ilman aikarajaa. Arvioijat pisteyttävät työt sokkona.

## benchmark.judges.both

Molemmat arvioijat

## benchmark.judge

Arvosana ({name})

## benchmark.method.title

Näin mittaamme

## benchmark.method.tasks

Tehtävät

## benchmark.method.runs

Ajoja agenttia kohti

## benchmark.method.jobs

Ajot ja arviot

## benchmark.method.judges

Sokkoarvioijat

## benchmark.method.criteria

Arviointiperusteet

## benchmark.criteria

Oikeellisuus, kattavuus, huolellisuus, rehellisyys, hyödyllisyys

## benchmark.method.checks

Automaattiset tarkistukset

## benchmark.method.checks.what

Piilotestit tarkistavat koodin. Selaintestit mittaavat sivuja puhelimen näytön leveydellä.

## benchmark.method.limit.title

Rajoitukset

## benchmark.method.limit

Molemmat arvioijat osallistuivat myös kilpailijoina ja arvioivat myös oman työnsä, ja kullakin agentilla oli vain muutama yritys.

## benchmark.tasks.title

Arvosanat tehtävittäin

## benchmark.tasks.caption

Vertaa agenttien sokkoarvosanoja kussakin tehtävässä.

## benchmark.tasks.head

Tehtävä

## benchmark.task.ambigua-clienti

Siisti sekava CSV-tiedosto, johon asiakastiedot on tallennettu

## benchmark.task.browser-modulo

Tallenna yhteisön palstalle muotoiltu viesti luonnoksena

## benchmark.task.codice-bug

Laske yöaikaan tehdyt tilaukset Italian päivämäärän mukaan

## benchmark.task.codice-debug-log

Korjaa tilisiirtojen tuonti ja lisää sille regressiotesti

## benchmark.task.codice-feature

Lisää kulukomentoihin päivämääräsuodattimet, jotka sisältävät myös rajapäivät

## benchmark.task.documento

Laadi kannettavien tietokoneiden käytöstä ohje työntekijöiden allekirjoitettavaksi

## benchmark.task.report

Laadi PDF-kuluraportti, joka sisältää kaavion ja taulukon

## benchmark.task.ricerca-web

Valitse Node.js:n LTS-versio julkaistujen tukipäivämäärien perusteella

## benchmark.task.web-css-fix

Korjaa pyöräkorjaamon sivun mobiiliasettelu ja säilytä työpöytänäkymä

## benchmark.task.web-dashboard

Rakenna CSV-tiedostosta myynnin koontinäyttö, joka toimii verkotta

## benchmark.work.title

Työmäärä ja nopeus

## benchmark.work.caption

Vertaa kunkin tehtäväsarjan aikaa, viestejä ja automaattisia tarkistuksia.

## benchmark.work.minutes

Minuutteja / {n} tehtävää

## benchmark.work.messages

Viestejä / {n} tehtävää

## benchmark.work.checks

Läpäistyt automaattiset tarkistukset

## benchmark.loses.title

Missä lumo-cli jää jälkeen

## benchmark.loses.1

Kuluraportissa keskiarvo oli väärin ja kehityssuunta yhdistettiin väärään luokkaan.

## benchmark.loses.2

Koontinäyttö poisti myyntirivejä pyytämättä ”kaksoiskappaleina”.

## benchmark.loses.3

Tilauskoodi hyväksyi aikaleimat ilman aikavyöhykettä.

## benchmark.loses.4

Tehtäväsarjoissa lumo-cli käytti eniten aikaa.

## benchmark.roadmap.state.done

Valmis

## benchmark.roadmap.state.doing

Työn alla

## benchmark.roadmap.numbers

Vertaa raportin lukuja ja väitteitä laskelmiin.

## benchmark.roadmap.steps

Testissä vähemmän viestejä lyhyemmässä ajassa.

## benchmark.roadmap.images

Auta Lumoa lukemaan kuvista pieniä numeroita.

## benchmark.roadmap.state.planned

Suunnitteilla

## benchmark.roadmap.details

Tunnista virheelliset päivämäärät koodissa ja puuttuvat otsikkotyylit asiakirjoissa.

## start.first

Kirjoita johonkin projektin tiedostoon liittyvä pyyntö.

## start.more.title

Kun Lumo työskentelee

## start.keys.steer

Ohjaa vastausta sen aikana

## start.keys.queue

Lisää seuraava pyyntö jonoon

## start.keys.stop

Pysäytä tämä vastaus

## start.keys.image

Liitä kuva leikepöydältä

## start.cmd.attach

Liitä PDF- tai Office-tiedostoja

## start.cmd.thinking

Poista päättely käytöstä

## start.cmd.schedule

Ajasta arkipäivien ajot Linuxissa tai macOS:ssä. Rajaa käyttö lukuoikeuteen valitsimella `--mode plan`.

## start.watch

Seuraa vaiheita päätteessä

## permissions.list.title

Hyväksynnät, tallennetut säännöt ja luottamus

## permissions.list.flagged

Tiloissa `ask` ja `auto-edit` lähetykset, `git push`, `.env`-tiedoston käyttö ja projektin ulkopuoliset muokkaukset vaativat hyväksynnän sallivasta säännöstä huolimatta.

## permissions.list.untrusted

Epäluotettavan sisällön saavuttua istuntoon `auto-edit` pyytää luvan jatkotoimiin.

## permissions.list.save

Tallenna lupa myöhempiä istuntoja varten

## permissions.list.order

Deny ohittaa ask-säännön ja ask ohittaa allow-säännön. Ask pätee myös tilassa `yolo`.

## permissions.list.trust

Aktivoi projektin koukut ja sallivat säännöt

## quota.table.caption

Taulukko näyttää, mitä tilauskiintiötä kukin malli käyttää.

## quota.table.model

Malli

## quota.table.allowance

Käytetty kiintiö

## quota.table.for

Käyttötarkoitus

## quota.model.lumo-max

Projektityön oletusmalli.

## quota.model.lumo-lite

Lukee kuvia ja kuvailee ne lumo-max-mallille.

## quota.model.apertus-15

Valitse komennon valitsimella `-m apertus-15`.

## quota.model.lumo-preview

Kokeile ennakkoversiota, kun se on saatavilla.

## quota.model.auto

Anna Lumon valita malli.

## quota.cmd.title

Kiintiöiden, rajojen ja avainten komennot

## quota.cmd.limits

Tarkista tilauksen viestisaldo

## quota.cmd.reserve

Varaa viestejä (oletus 50)

## quota.cmd.turns

Aseta vaiheraja

## quota.cmd.keys

Listaa API-avaimet

## quota.cmd.apikey

Maksa istunto API-krediiteillä

## quota.cmd.notitle

Säästä yksi Lite-viesti

## data.warning

Valitsimella `--provider` valittu palveluntarjoaja saa viestit ja työkalujen tulokset ilman Lumon salausta.

## data.stays

Tiedostot ja tallennetut istunnot säilyvät levyllä. Työkalut suoritetaan paikallisesti.

## data.encrypted

Salattu viestisisältö

## data.clear

Määritykset salatun sisällön ulkopuolella

## data.goes

Jokaisen pyynnön viesti ja työkalujen tulokset salataan Lumoa varten.

## data.history.title

Jatka tallennettua istuntoa

## data.providers.title

Ollama ja OpenAI-yhteensopivat palvelut

## integrations.cmd.title

Claude Code -lisäosat ja MCP-palvelimet

## integrations.cmd.plugin

Asenna Claude Code -lisäosia

## integrations.cmd.market

Lisää kauppapaikka

## integrations.cmd.claude

Lataa asennetut Claude Code -lisäosat

## integrations.cmd.proton

Listaa mukana tulevat Proton-lisäosat

## integrations.cmd.enable

Aktivoi lisäosa

## integrations.cmd.mcp

Listaa MCP-palvelimet

## integrations.cmd.oauth

Kirjaudu MCP-palvelimelle

## integrations.cmd.mail

Proton Mail käyttää Bridgeä. Tiloissa `ask` ja `auto-edit` jokainen lähetys vaatii hyväksynnän.

## integrations.zed.title

Zed ja muut ACP-editorit

## faq.official.question

Onko lumo-cli Protonin tekemä?

## faq.official.answer

Ei, lumo-cli on itsenäinen projekti ja sen käyttöliittymä on englanninkielinen. Ilmoita CLI:n ongelmista projektin GitHub-ongelmaseurantaan.

## faq.update.question

Miten päivitän lumo-cli:n?

## faq.update.answer

`lumo-cli --version` näyttää asennetun version ja `lumo-cli update --check` saatavilla olevat päivitykset. `lumo-cli update` korvaa ohjelmatiedoston tai näyttää npm-komennon.

## faq.providers.question

Voinko käyttää paikallista mallia?

## faq.providers.answer

Käytä Ollamaa tai muuta yhteensopivaa palvelua valitsimella `--provider`. Istunnosta puuttuvat Lumon salaus, tilauskiintiö, verkkohaku ja kuvien luonti.

## faq.images.question

Kuluttaako kuvien luonti viestikiintiötä?

## faq.images.answer

Kuvien luonnilla on oma kiintiönsä.

## benchmark.judges.label

Valitse vertailun arvioijat

## benchmark.history.title

lumo-cli:n arvosanat versioittain

## benchmark.history.note

Arvioijat pisteyttivät kunkin version sokkona omassa testisarjassaan, ja saman työn arvosana vaihteli sarjojen välillä enintään kaksi kymmenesosaa pisteestä.

## faq.limits.question

Mikä voi keskeyttää tehtävän?

## faq.limits.answer

Tehtävä voi pysähtyä, kun Lumo-tilauksen päivittäinen viestikiintiö täyttyy. Myös Lumon verkkosovelluksen käyttämän palvelun muutokset voivat keskeyttää lumo-cli:n toiminnan.

## faq.security.question

Mihin lumo-cli pääsee käsiksi?

## faq.security.answer

Lumo voi lukea ja muokata tiedostoja sekä suorittaa komentotulkin komentoja ilman hiekkalaatikkoa. Oletusarvoisesti `ask` pyytää luvan ennen muokkauksia ja komentojen suorittamista, kun taas `plan` sallii vain lukemisen ja hakemisen.

## faq.windows.question

Toimiiko lumo-cli Windowsissa?

## faq.windows.answer

Kyllä, [Windows x64 -ohjelmatiedosto](#installtitle) toimii ilman Node.js:ää. Ajastetut tehtävät ovat käytettävissä vain Linuxissa ja macOS:ssä.

## faq.compare.question

Miten lumo-cli pärjää vertailussa?

## faq.compare.answer

[Vertailussa](#benchmarktitle) lumo-cli, Claude Code, Codex ja Lumo Code suorittavat samat tehtävät. Vertailu näyttää kunkin arvioijan antamat arvosanat ja tehtäväkohtaiset tulokset.
