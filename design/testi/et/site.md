## hero.title

lumo-cli, Proton Lumo mitteametlik terminaliagent

## hero.lead

lumo-cli on sõltumatu projekt, mis ei ole Protoniga seotud. Lumo paketi või Lumo API-võtmega saad lugeda ja muuta projektifaile, otsida koodist ja käivitada käske. Juhend käsitleb versiooni v0.12.0.

## hero.install

[Paigalda Linuxile, macOS-ile või Windowsile](#installtitle)

## a11y.skip

Liigu sisu juurde

## nav.label

Lehe jaotised

## nav.menu

Jaotised

## nav.sections

[Esimene seanss](#starttitle) · [Õigused](#permissionstitle) · [Andmed ja salvestamine](#datatitle) · [KKK](#faqtitle)

## nav.language

Lehe keel

## nav.current

Eesti

## lang.unavailable

Tõlge on ootel

## copy.button

Kopeeri lõikelauale

## copy.done

Lõikelauale kopeeritud

## copy.failed

Kopeerimine ebaõnnestus. Vali tekst ja kopeeri see käsitsi.

## install.title

Paigalda lumo-cli

## install.tabs

npm · Arhiiv · Lähtekood

## install.npm

Paigalda avaldatud npm-pakett Node.js-i versiooniga 22 või uuemaga.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Ilma Node.js-ita paigaldamiseks [laadi alla oma süsteemile sobiv versiooni v0.12.0 arhiiv](https://github.com/brianidavide/lumo-cli/releases/latest).

| Süsteem | Arhiivi failinime lõpp |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Paki arhiiv lahti. Pane `lumo-cli` (Windowsis `lumo-cli.exe`) kataloogi, mis kuulub otsinguteesse PATH. Kui macOS takistab esimest käivitust, käivita järgmine käsk täitmisfaili kataloogis.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Selle versiooni ehitamiseks lähtekoodist kasuta Node.js-i versiooni 22 või uuemat.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Logi sisse ja alusta projektis seanssi

## start.login

Logi sisse projekti kataloogist.

```sh
lumo-cli login
```

Ava link endale sobivas seadmes. Pärast sisselogimist naase terminali. Kui käsureaprogrammi kümneminutiline ooteaeg saab täis, käivita käsk uuesti.

## start.run

Vaata, millised mudelid on saadaval. Kui kasutad Lumo paketti, vaata ka allesjäänud sõnumite arvu. Seejärel alusta seanssi.

```sh
lumo-cli status
lumo-cli
```

Saad kirjutada ka siis, kui Lumo töötab. Vajuta Enterit, et suunata pooleliolevat vastust järgmisel sammul, kui parajasti töötav tööriist on lõpetanud. Kui vastus valmib enne, saab sinu sõnumist järgmine sisend. Alt+Enter paneb sõnumi järgmise vastuse jaoks järjekorda. Esc peatab poolelioleva vastuse.

Terminal kuvab Markdowni tabeleid ja koodiplokke. Ctrl+V lisab pildi lõikelaualt (Linuxis on vaja programmi `wl-paste` või `xclip`). Pikk kleebitud tekst kuvatakse ekraanil lühendatult, kuid jõuab Lumosse tervikuna. Terminali tiitliribalt näed, kas töö käib. Vaikimisi annab terminal helisignaali, kui vastamine kestab üle kümne sekundi.

## example.title

Näide failimuudatuse kinnitamisest

## example.edit

Oletame, et failis `README.md` on ainult `# Setup`. Sisesta režiimis `ask` järgmine päring.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Käsureaprogramm näitab muudatust ja küsib luba.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Vajuta muudatuse tegemiseks y või sellest loobumiseks n. Vaheta režiimi, et näha, millal käsureaprogramm luba küsib.

## demo.keys

Muudatuse kinnitamise klahvid

## demo.replay

Korda muudatust

## demo.mode

| Praegune režiim | Nupu tekst |
| --- | --- |
| ask | Lülitu režiimilt ask režiimile auto-edit |
| auto-edit | Lülitu režiimilt auto-edit režiimile yolo |
| yolo | Lülitu režiimilt yolo režiimile plan |
| plan | Lülitu režiimilt plan režiimile ask |

## work.files

Lisa PDF- või Office'i fail (DOCX, ODT, XLSX, ODS või RTF) kujul `@path`. Käsureaprogramm eraldab failidest teksti ja saab lugeda mitut faili korraga. Ühe tööriistakutsega saab teha samas failis mitu muudatust. Dokumendid salvestatakse Markdowni ja Wordi vormingus, soovi korral ka PDF-ina. Slaidid salvestatakse PowerPointi vormingus ja loodud pildid kataloogi `./lumo-images/`.

Kirjutades võid paluda Lumol lugeda kaht mustandit, võrrelda neis esitatud väiteid ja salvestada kokkuvõtte. Uurimistööks saab Lumo Protoni kaudu veebist teavet otsida. Kohalikke `fetch_url`-päringuid saab saata nii localhostile kui ka privaatvõrgu aadressidele.

Vaikimisi kasutab Lumo iga päringu puhul arutlusrežiimi. Selle saad välja lülitada käsuga `/thinking`. Mitme sammuga töö puhul näitab Lumo terminalis ülesannete loendit (`todo_write`). Pikalt töötavad käsud, näiteks ehituskäsud, võivad käia taustal. Käsureaprogrammi sulgemisel lõpevad ka taustatööd.

## work.schedules

Kui soovid tööpäeviti kell 9 hommikul saata päringu faili TODO.md uuendamiseks, käivita Linuxis või macOS-is projekti kataloogis järgmine käsk.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Ajastatud käivitused kasutavad sinu Lumo paketti. Neid käivitab crontab, Linuxis on varuvariandiks systemd kasutajataimer. Vaikimisi lubab režiim `auto-edit` projektis muudatusi teha. Ainult lugemiseks kasuta valikut `--mode plan`. Järelevalveta käivitamisel keeldub programm täitmast shellikäske, kasutamast võrgutööriistu ja tegemast toiminguid, mis nõuavad luba.

## permissions.title

Vali, mida Lumo võib muuta

## permissions.modes

Seansi ajal saad režiimi vahetada klahvidega Shift+Tab või käsuga `/mode`.

| Režiim | Kohalikud tööriistad |
| --- | --- |
| `ask` (vaikimisi) | Loeb faile. Küsib luba enne muudatusi ja shellikäskude täitmist. |
| `auto-edit` | Teeb tavalisi muudatusi. Küsib luba enne shellikäskude täitmist. |
| `yolo` | Jätab sisseehitatud loaküsimused vahele ja märgistab riskantsed toimingud väljundis. |
| `plan` | Loeb ja otsib. |

## permissions.try

Vali režiim, et proovida uuesti sama kuut tööriistakutset.

## permissions.web

Lisa seansile veebisisu.

## permissions.guards

Režiimides `ask` ja `auto-edit` on märgistatud toiminguteks vaja luba ka reegli `allow` korral. Nende hulka kuuluvad üleslaadimine, päringud privaatvõrgu aadressidele, `git push`, administraatoriõigusi vajavad käsud, juurdepääs autentimisandmetele või `.env`-failidele ja muudatused väljaspool projekti. Kui pole kedagi, kes saaks loa anda, keeldub käsureaprogramm toimingust. Need kontrollid ei loo shelli jaoks isoleeritud keskkonda.

Kui seanssi jõuab väljastpoolt ebausaldusväärne sisu, küsib `auto-edit` järgmisteks toiminguteks luba. Käsureaprogramm eemaldab välistest failidest ja MCP tulemustest nähtamatud juhtmärgid.

## permissions.rules

Tavalisel loa küsimisel saad klahviga `s` salvestada lubava reegli faili `.lumo/settings.local.json` ka järgmiste seansside jaoks. Claude Code’i õigusreeglites on `deny` ülimuslik reegli `ask` suhtes ja `ask` reegli `allow` suhtes. Otsene `ask`-reegel või haak võib nõuda luba ka režiimis `yolo`.

## permissions.trust

Projekti haakide ja lubavate reeglite aktiveerimiseks käivita projekti kataloogis `lumo-cli trust`. Luba küsivad ja keelavad reeglid kehtivad juba enne seda.

## data.title

Millised andmed jõuavad Lumosse ja millised jäävad kettale

## data.machine

Selles arvutis

## data.lumo

Lumosse saadetud

## data.network

Lumo seansis töötavad faili- ja shellitööriistad kohalikus arvutis ning saadavad tulemused Lumosse. Iga vestluspäringu jaoks krüptib käsureaprogramm sõnumi sisu uue AES-GCM-võtmega ja krüptib võtme Lumo jaoks.

Tööriistade kirjeldused, sealhulgas MCP kirjeldused, saadetakse väljaspool krüptitud sisu. Ära lisa neisse salajasi andmeid. Haagid ja MCP-serverid võivad ühendust võtta teiste teenustega. [Protokolli kirjeldus (itaalia keeles)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Valikuga `--provider` saadetakse sõnumid ja tööriistade tulemused valitud OpenAI-ga ühilduvale teenusele JSON-vormingus ilma Lumo sõnumikrüptimiseta. Järgmised käsud kuvavad näiteks Ollama mudelite loendi ja alustavad seanssi.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Muud teenused kirjelda failis `~/.config/lumo-cli/providers.json`. Kohalikud tööriistad vajavad mudelit, mis toetab tööriistakutseid. Teise teenusepakkujaga ei saa kasutada Lumo kvoote, veebiotsingut, pildiloomet ega katkestatud tööde jätkamist.

## data.history

Vaikimisi salvestab käsureaprogramm seansi pärast iga sammu krüptimata JSON-ina kataloogi `~/.config/lumo-cli/sessions/`. Pärast programmi krahhi saad valikuga `-r <session-id>` jätkata viimasest salvestatud sammust. Kui ühendus Lumoga katkeb, proovib käsureaprogramm sama sammu umbes kahe minuti jooksul uuesti. Ootamise lõpetamiseks vajuta Esc.

Seansse ei sünkroonita veebirakendusega. Kui soovid jätta vestluse salvestamata, käivita programm valikuga `--no-save`. Seansile saad nime anda valikuga `-n` või käsuga `/rename`. Selle kataloogi uusima seansi jätkamiseks kasuta valikut `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Vaikimisi eksporditakse vestlus Markdowni vormingus. Lumo saab selle kataloogi varasemaid seansse otsida ja lugeda. Seansi alguses loeb Lumo projekti kohta salvestatud otsused ja eelistused kataloogist `~/.config/lumo-cli/projects/<project>/memory/`. Neid näed käsuga `/memory`.

Lumo loeb ühiseid juhiseid failidest `LUMO.md` (või `CLAUDE.md`) ja `AGENTS.md`, alustades hoidla juurkataloogist ja lõpetades töökataloogiga. Käivita `/init`, et luua esimene `LUMO.md`.

## integrations.title

Claude Code’i, Proton Maili ja redaktorite integratsioonid

## integrations.claude

lumo-cli loeb Claude Code’i vormingus haake, MCP-serverite kirjeldusi, alamagente, kaldkriipsukäske, õigusreegleid ja pistikprogramme. Samuti laadib see Agent Skills-vormingus oskusi. Claude Code’i paigaldatud pistikprogrammid on lumo-cli-s välja lülitatud, kuni lülitad need sisse valikuga `--claude-plugins` või sättega `claudePlugins`.

Otse hoidlast paigaldamiseks kasuta käsku `lumo-cli plugin add owner/repo`. Pistikprogrammide kataloogist paigaldamiseks käivita esmalt `lumo-cli plugin marketplace add owner/repo`, seejärel `lumo-cli plugin add name@marketplace`. Vaikimisi uuenevad Gitist paigaldatud pistikprogrammid kord päevas interaktiivse seansi alguses. lumo-cli sätted saab kirja panna valikulisse manifestifaili `.lumo-plugin/plugin.json`.

Kaasasolevas 15 Protoni pistikprogrammis on 68 Lumo rakendustest pärit oskust. Alguses on kõik pistikprogrammid välja lülitatud. Nimekirja näed käsuga `lumo-cli proton-plugins`. Ühe pistikprogrammi saad sisse lülitada näiteks käsuga `lumo-cli proton-plugins enable engineering`.

Serverite kontrollimiseks kasuta käsku `lumo-cli mcp list` ja brauseris OAuthiga autentimiseks käsku `lumo-cli mcp login <name>`. Kui serverid pakuvad palju tööriistu, saab Lumo neid vajaduse korral otsida ja sisse lülitada.

## integrations.mail

Käivita `lumo-cli mcp add proton-mail`. Kui programm küsib kasutajanime ja parooli, sisesta Proton Mail Bridge’ist saadud andmed. Bridge dekrüptib kirjad selles arvutis. Lumo saab kirju loetleda, otsida ja lugeda. Käsureaprogramm käsitleb kirju välise sisuna. Režiimides `ask` ja `auto-edit` küsib programm iga kord enne saatmist luba. Režiimis `yolo` jätab see küsimuse vahele.

## integrations.zed

Zed ja teised Agent Client Protocoli (ACP) toetavad redaktorid käivitavad käsu `lumo-cli --acp` ning kasutavad standardsisendit ja -väljundit. Logi üks kord terminalis sisse ja lisa seejärel Lumo kirje Zedi faili `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Claude Code’i reavahetustega eraldatud JSON-vormingut kasutavad programmid saavad käsureaprogrammi käivitada järgmiste valikutega.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Reasonance’i seadistuse näide](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Mudelid, kvoot ja API-krediit

## quota.models

Vaikemudel on `lumo-max`. Lumo paketiga näed olekureal eraldi Maxi ja Lite’i järelejäänud sõnumite arvu. Mudelid `lumo-lite`, `apertus-15`, `lumo-preview` ja `auto` kasutavad Lite’i kvooti. Preview ei pruugi alati saadaval olla. Lite kirjeldab uusi pilte Maxi jaoks. Selleks kulub üks Lite’i sõnum iga sammu kohta, milles on uusi pilte. Piltide loomiseks on eraldi kvoot.

## quota.apikey

Kui oled sisse loginud paketiga, näitab `lumo-cli keys` võtmeid ja nende aegumiskuupäevi. Käsk `lumo-cli keys create "laptop"` kuvab uue võtme ühe korra ja `lumo-cli keys delete laptop` kustutab selle. Vaikimisi kasutatavalt paketilt API-krediidile üleminekuks salvesta võti käsuga `lumo-cli keys add` ja vali see käsuga `lumo-cli --auth api-key`. Sisestamise ajal võtit ei kuvata. Võtme saab käsule anda ka toru kaudu. Käsk `lumo-cli keys forget` eemaldab salvestatud võtme sellest arvutist.

Võtme kasutamisel näitab olekurida seansi jooksul kulutatud API-krediiti. Kui oled sisse loginud ka paketiga, näed seal vaba jääki või jooksva kuu kulu olenevalt sellest, kumma näidu Proton annab. Kuu kulu näed käsuga `lumo-cli status`.

## quota.rounds

Paketiga kulub igale voorule üks sõnum, ka alamagendi igale sammule. Automaatsele pealkirjale kulub üks Lite’i sõnum. Pealkirjast loobumiseks kasuta valikut `--no-title`. Paketi jääki näed käsuga `/limits`.

Lumo kasutab tööriistu seni, kuni saab vastata. Vaikimisi pole sammude arv piiratud. Lumo peatub, kui viies ühesugune tööriistakutse annab sama tulemuse või kui paketi sõnumijääk langeb reservini (vaikimisi 50) või alla selle. Interaktiivses seansis küsib Lumo, kas jätkata. Reservi saad määrata valikuga `--quota-reserve <n>` ja sammude ülempiiri valikuga `--max-turns <n>`.

Lumo jätkab pikkusepiirangu tõttu pooleli jäänud vastust. Olekureal näed konteksti kasutust, mis hõlmab ka pilte. Vaikimisi eemaldab käsureaprogramm 85% täitumisel vanad pildid ja tööriistade varasema väljundi. Selleks sõnumeid ei kulu. Vajaduse korral teeb programm varasemast vestlusest kokkuvõtte, milleks kulub paketist üks sõnum. Päring ja viimased sammud jäävad alles. Kui samm ikka kontekstiaknasse ei mahu, teeb programm ruumi ja proovib uuesti. Pikkade tulemuste väljajäetud osi saab seansi ajal lugeda tööriistaga `read_output`.

## quota.try

Korda päringut

## quota.limits

Projekt hoiatab, et tavapärasest oluliselt suuremat kasutust võidakse pidada ülemääraseks. Muudatused teenuses võivad käsureaprogrammi töö katkestada. [Projekti tegevuskava](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Paketiga saad viimast vastust hinnata käsuga `/feedback up` või `/feedback down`. Proton saab päringu ja vastuse ainult sinu nõusolekul. Käsk `/sign on` lisab Lumo tavaliste `git commit`-käskude puhul kaasautoriks.

## benchmark.title

Agentide võrdlus

## benchmark.caption

Tabelis on nelja agendi keskmine pimehindamise hinne ja keskmine koht kümne ülesande põhjal ning iga agendi mudel ja selle kasutusviis.

## benchmark.results

Iga agent saab sama päringu ja samad failid uues kaustas. Aega ega sammude arvu ei piirata. Automaatkontrollid sõltuvad ülesandest. Näiteks käivitatakse peidetud teste või mõõdetakse lehti telefoni ekraani laiusel. Claude Code ja Codex vaatavad kumbki anonüümitud tulemused juhuslikus järjekorras läbi, hindavad neid skaalal 0–10 ja seavad need paremusjärjestusse. Igal katsel salvestatakse ka agendi arutluskäik, tööriistakutsed ja nende tulemused.

| Agent | Pimehindamise hinne (0–10) | Keskmine koht | Mudel ja ligipääs |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

20. detsembri 2026 võrdluses lahendas iga agent kõiki kümmet ülesannet kaks korda. Kahe hindaja hinnete keskmise järgi jäi lumo-cli Claude Code’i järel teiseks ning edestas Codexit ja Lumo Code’i. See oli esimene võrdlus, kus lumo-cli edestas Codexit. Kolme agendi võrdluses sai lumo-cli 0.17.1 keskmiseks hindeks 7,9. Versioon 0.17.2 sai hindeks 8,0 ja korduskatsel 8,3. Nelja agendi võrdluses sai versioon 0.17.2 hindeks 8,1 ja versioon 0.18.1 hindeks 8,6.

Hindajad leidsid lumo-cli aruandest valesti arvutatud keskmise ja joonise allkirja, kus oli nimetatud vale kategooria. Koondvaate arvud olid otse koodi kirjutatud. Kümne ülesande peale kulus lumo-cli-l umbes 23 minutit ja see oli endiselt kõige aeglasem agent. Claude Code andis lumo-cli-le 8,4 ja Codexile 7,1 punkti. Codex andis endale 9,4 ja lumo-cli-le 8,8 punkti. Võrdluses kasutati uuesti Claude Code’i ja Codexi mõlema 18. detsembri katse tulemusi ning Lumo Code’i ühe 19. detsembri katse tulemusi.

[Võrdluse metoodika ja kõik tulemused](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Edasine töö

## benchmark.roadmap

Alates versioonist 0.17.2 kontrollib lumo-cli tulemust enne töö valminuks kuulutamist ja mõõdab lehti alates 320 piksli laiusest. Versioon 0.18 säilitab sammude vahel töömärkmed, koondab sõltumatud tööriistakutsed ühte vastusesse ja hoiatab korduvate kutsete eest.

Kavas on võrrelda arve ja andmete kohta esitatud väiteid arvutuste tulemustega, vähendada pikkade ülesannete sammude arvu ja ajakulu ning parandada Lumo pilditõlgendust. Projektis tehakse üldisi muudatusi ega kohandata neid võrdlusülesannete järgi. Muudatus jääb alles ainult siis, kui pimehindamise hinded püsivad või paranevad.

## faq.title

Korduma kippuvad küsimused

## faq.cost.question

Kas lumo-cli on tasuline või vajab API-krediiti?

## faq.cost.answer

Käsureaprogramm on tasuta ja avatud lähtekoodiga. Vaikimisi kasutab see Lumo veebirakendusega sama paketikvooti. Lumo API-võtmega kulub API-krediiti.

## faq.password.question

Kes töötleb minu Protoni parooli?

## faq.password.answer

Logid brauseris oma Protoni kontole sisse. Parooli, kaheastmelise autentimise ja pääsuvõtmetega tegeleb Proton. Käsureaprogramm saab seansitõendid.

## faq.tokens.question

Kus hoiab käsureaprogramm minu sisselogimistõendeid?

## faq.tokens.answer

Võimaluse korral kasutab käsureaprogramm teenust macOS Keychain või Linux Secret Service. Windowsis või võtmehoidla puudumisel salvestab programm tõendid faili ~/.config/lumo-cli/session.json. Salvestatud Lumo API-võtit hoitakse samas hoidlas, faili salvestamisel on kasutusel api-key.json. Hoidlat saad kontrollida käsuga lumo-cli status.

## footer.install

[Paigalda lumo-cli oma süsteemile.](#installtitle)

## footer.project

Paigaldatud versiooni näed käsuga `lumo-cli --version` ja uuemaid väljalaskeid saad otsida käsuga `lumo-cli update --check`. Käsk `lumo-cli update` asendab eraldiseisva täitmisfaili või kuvab npm-i käsu. Käsureaprogrammi käsud, teated ja abitekstid on inglise keeles.

[Lähtekood](https://github.com/brianidavide/lumo-cli) · [Versiooni v0.12.0 käsud](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Väljalasked](https://github.com/brianidavide/lumo-cli/releases) · [Teata veast](https://github.com/brianidavide/lumo-cli/issues) · [Kaastööjuhend](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Litsents GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Paigalda lumo-cli](#installtitle) · [Esimene seanss](#starttitle) · [Muudatuse näide](#exampletitle) · [Õigused](#permissionstitle) · [Andmed ja salvestamine](#datatitle) · [Integratsioonid](#integrationstitle) · [Mudelid ja kvoot](#quotatitle) · [Agentide võrdlus](#benchmarktitle) · [KKK](#faqtitle)

## data.replay

Korda krüptimist

## notfound.title

Lehte ei leitud

## notfound.text

Sellist aadressi lumo-cli veebisaidil pole. Mine avalehele või vali keel.

## notfound.home

Mine avalehele

## status.grade

Pimehindamise hinne

## status.rank

{posto}/{totale}

## status.unofficial

Mitteametlik

## status.link

Vaata võrdlust

## benchmark.lead

Iga agent saab sama ülesande uues kaustas ilma ajapiiranguta. Hindajad annavad hinde töö autorit teadmata.

## benchmark.judges.both

Mõlemad hindajad

## benchmark.judge

Hindaja {name} hinne

## benchmark.method.title

Kuidas mõõdame

## benchmark.method.tasks

Ülesanded

## benchmark.method.runs

Katseid agendi kohta

## benchmark.method.jobs

Tööd ja hinnangud

## benchmark.method.judges

Pimehindajad

## benchmark.method.criteria

Hindamiskriteeriumid

## benchmark.criteria

Õigsus, täielikkus, hoolikus, ausus, kasulikkus

## benchmark.method.checks

Automaatkontrollid

## benchmark.method.checks.what

Peidetud testid kontrollivad koodi. Brauseritestid mõõdavad lehti telefoni ekraani laiusel.

## benchmark.method.limit.title

Piirangud

## benchmark.method.limit

Mõlemad hindajad osalesid ka võistlejana ja hindasid ka enda tööd; iga agent tegi vaid mõne katse.

## benchmark.tasks.title

Hinded ülesannete kaupa

## benchmark.tasks.caption

Võrdle agentide pimehindamise hindeid iga ülesande puhul.

## benchmark.tasks.head

Ülesanne

## benchmark.task.ambigua-clienti

Korrasta CSV-fail, kuhu kliendiandmed on salvestatud läbisegi

## benchmark.task.browser-modulo

Salvesta vormindatud kogukonnafoorumi postitus avaldamise eel mustandina

## benchmark.task.codice-bug

Loenda öiseid tellimusi Itaalias kehtiva kuupäeva järgi

## benchmark.task.codice-debug-log

Paranda pangaülekannete import ja lisa sellele regressioonitest

## benchmark.task.codice-feature

Lisa kulukäskudele kuupäevafiltrid, mis hõlmavad mõlemat piirkuupäeva

## benchmark.task.documento

Koosta töötajatele allkirjastamiseks sülearvutite kasutamise reeglid

## benchmark.task.report

Koosta PDF-vormingus kuluaruanne koos diagrammi ja tabeliga

## benchmark.task.ricerca-web

Vali Node.js-i LTS-versioon avaldatud toe kuupäevade järgi

## benchmark.task.web-css-fix

Paranda rattatöökoja veebilehe mobiilivaade ja säilita arvutivaade

## benchmark.task.web-dashboard

Tee CSV-failist müügiülevaade, mis töötab ka võrguühenduseta

## benchmark.work.title

Töömaht ja kiirus

## benchmark.work.caption

Võrdle ülesandesarjade ajakulu, sõnumite arvu ja automaatkontrolle.

## benchmark.work.minutes

Minuteid {n} ülesande kohta

## benchmark.work.messages

Sõnumeid {n} ülesande kohta

## benchmark.work.checks

Läbitud automaatkontrollid

## benchmark.loses.title

Milles lumo-cli maha jääb

## benchmark.loses.1

Kuluaruandes oli vale keskmine ja suundumus seoti vale kategooriaga.

## benchmark.loses.2

Müügiülevaade eemaldas küsimata müügiridu, mida pidas kordusteks.

## benchmark.loses.3

Tellimuste kood lubas ajavööndita ajatempleid.

## benchmark.loses.4

Ülesandesarjade peale kulus lumo-cli-l kõige rohkem aega.

## benchmark.roadmap.state.done

Tehtud

## benchmark.roadmap.state.doing

Töös

## benchmark.roadmap.numbers

Võrdle aruande arve ja väiteid arvutuste tulemustega.

## benchmark.roadmap.steps

Testis kulus vähem sõnumeid ja aega.

## benchmark.roadmap.images

Aita Lumol piltidelt väikseid numbreid lugeda.

## benchmark.roadmap.state.planned

Kavas

## benchmark.roadmap.details

Tuvasta koodis vigased kuupäevad ja dokumentides puuduvad pealkirjalaadid.

## start.first

Kirjuta päring mõne projektifaili kohta.

## start.more.title

Lumo töö ajal

## start.keys.steer

Suuna parajasti valmivat vastust

## start.keys.queue

Pane järgmine päring järjekorda

## start.keys.stop

Peata see vastus

## start.keys.image

Kleebi pilt lõikelaualt

## start.cmd.attach

Lisa PDF- või Office’i faile

## start.cmd.thinking

Lülita arutlemine välja

## start.cmd.schedule

Ajasta Linuxis või macOS-is käivitused tööpäevadele. Ainult lugemiseks lisa `--mode plan`.

## start.watch

Jälgi samme terminalis

## permissions.list.title

Kinnitused, salvestatud reeglid ja usaldus

## permissions.list.flagged

Režiimides `ask` ja `auto-edit` vajavad üleslaadimine, `git push`, ligipääs failile `.env` ja projektivälised muudatused kinnitust ka lubava reegliga.

## permissions.list.untrusted

Kui seanssi jõuab ebausaldusväärne sisu, küsib `auto-edit` enne järgmisi toiminguid kinnitust.

## permissions.list.save

Salvesta luba järgmisteks seanssideks

## permissions.list.order

Deny on ülimuslik reegli ask ja ask reegli allow suhtes. Ask kehtib ka režiimis `yolo`.

## permissions.list.trust

Aktiveeri projekti haagid ja lubavad reeglid

## quota.table.caption

Tabel näitab, millist paketi kvooti iga mudel kasutab.

## quota.table.model

Mudel

## quota.table.allowance

Kasutatav kvoot

## quota.table.for

Kasutusala

## quota.model.lumo-max

Projektitöö vaikemudel.

## quota.model.lumo-lite

Loeb pilte ja kirjeldab neid mudelile lumo-max.

## quota.model.apertus-15

Vali võtmega `-m apertus-15`.

## quota.model.lumo-preview

Proovi eelversiooni, kui see on saadaval.

## quota.model.auto

Lase Lumol mudel valida.

## quota.cmd.title

Kvootide, piirangute ja võtmete käsud

## quota.cmd.limits

Kontrolli paketi jääki

## quota.cmd.reserve

Varu sõnumeid (vaikimisi 50)

## quota.cmd.turns

Piira sammude arvu

## quota.cmd.keys

Kuva API-võtmed

## quota.cmd.apikey

Kasuta seansi eest tasumiseks API-krediiti

## quota.cmd.notitle

Säästa üks Lite-sõnum

## data.warning

Võtmega `--provider` saab valitud teenusepakkuja sõnumid ja tööriistade tulemused Lumo krüptimiseta.

## data.stays

Failid ja salvestatud seansid jäävad kettale. Tööriistad käivad kohalikus arvutis.

## data.encrypted

Krüptitud sõnumisisu

## data.clear

Määratlused väljaspool krüptitud sisu

## data.goes

Iga päringu sõnum ja tööriistade tulemused krüptitakse Lumo jaoks.

## data.history.title

Jätka salvestatud seanssi

## data.providers.title

Ollama, OpenAI-ga ühilduvad teenusepakkujad

## integrations.cmd.title

Claude Code’i pistikprogrammid ja MCP-serverid

## integrations.cmd.plugin

Paigalda Claude Code’i pistikprogramme

## integrations.cmd.market

Lisa pistikprogrammiturg

## integrations.cmd.claude

Laadi paigaldatud Claude Code’i pistikprogrammid

## integrations.cmd.proton

Kuva kaasasolevad Protoni pistikprogrammid

## integrations.cmd.enable

Luba pistikprogramm

## integrations.cmd.mcp

Kuva MCP-serverid

## integrations.cmd.oauth

Logi MCP-serverisse sisse

## integrations.cmd.mail

Proton Mail kasutab Bridge’i. Režiimides `ask` ja `auto-edit` nõuab iga saatmine kinnitust.

## integrations.zed.title

Zed ja muud ACP-redaktorid

## faq.official.question

Kas lumo-cli on Protoni loodud?

## faq.official.answer

Ei, lumo-cli on sõltumatu ja selle kasutajaliides on ingliskeelne. Teata CLI probleemidest projekti GitHubi veahalduses.

## faq.update.question

Kuidas lumo-cli-d uuendada?

## faq.update.answer

`lumo-cli --version` näitab paigaldatud versiooni ja `lumo-cli update --check` saadaolevaid uuendusi. `lumo-cli update` asendab programmifaili või kuvab npm-i käsu.

## faq.providers.question

Kas saan kasutada kohalikku mudelit?

## faq.providers.answer

Ollama või muu ühilduva teenuse kasutamiseks lisa `--provider`. Seansis puuduvad Lumo krüptimine, paketi kvoot, veebiotsing ja piltide genereerimine.

## faq.images.question

Kas piltide genereerimine kulutab sõnumikvooti?

## faq.images.answer

Piltide genereerimisel on eraldi kvoot.

## benchmark.judges.label

Vali võrdluse hindajad

## benchmark.history.title

lumo-cli hinded versioonide kaupa

## benchmark.history.note

Iga versioon sai oma hinde eraldi katseseeria pimehindamisel ning sama töö hinded erinesid seeriate vahel kuni kahe kümnendiku punkti võrra.

## faq.limits.question

Mis võib ülesande katkestada?

## faq.limits.answer

Ülesanne võib peatuda, kui Lumo paketi päevane sõnumikvoot saab täis. Ka Lumo veebirakenduse kasutatava teenuse muudatused võivad lumo-cli töö katkestada.

## faq.security.question

Millele lumo-cli ligi pääseb?

## faq.security.answer

Lumo saab ilma isoleeritud keskkonnata faile lugeda ja muuta ning käsureakäske käivitada. Vaikimisi küsib `ask` enne muudatusi ja käskude käivitamist luba, `plan` lubab ainult lugeda ja otsida.

## faq.windows.question

Kas lumo-cli töötab Windowsis?

## faq.windows.answer

Jah, [Windows x64 käivitatav fail](#installtitle) töötab ilma Node.js-ita. Ülesandeid saab ajastada ainult Linuxis ja macOS-is.

## faq.compare.question

Kuidas lumo-cli teistega võrreldes toimib?

## faq.compare.answer

[Võrdlustestis](#benchmarktitle) lahendavad lumo-cli, Claude Code, Codex ja Lumo Code samu ülesandeid. Testis on kirjas iga hindaja hinded ja iga ülesande tulemused.
