## hero.title

lumo-cli, neslužbeni terminalski agent za Proton Lumo

## hero.lead

lumo-cli je neovisan projekt i nije povezan s tvrtkom Proton. Uz paket Lumo ili ključ za Lumo API možete čitati i uređivati projektne datoteke, pretraživati kôd i izvršavati naredbe. Ovaj vodič opisuje inačicu v0.12.0.

## hero.install

[Instalacija za Linux, macOS ili Windows](#installtitle)

## a11y.skip

Prijeđi na sadržaj

## nav.label

Odjeljci stranice

## nav.menu

Odjeljci

## nav.sections

[Prva sesija](#starttitle) · [Dopuštenja](#permissionstitle) · [Podaci i pohrana](#datatitle) · [Česta pitanja](#faqtitle)

## nav.language

Jezik stranice

## nav.current

Hrvatski

## lang.unavailable

Prijevod još nije dostupan

## copy.button

Kopiraj u međuspremnik

## copy.done

Kopirano u međuspremnik

## copy.failed

Kopiranje nije uspjelo. Označite tekst i kopirajte ga ručno.

## install.title

Instalacija alata lumo-cli

## install.tabs

npm · Arhiva · Izvorni kôd

## install.npm

Instalirajte objavljeni paket npm uz Node.js 22 ili noviji.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Za instalaciju bez okruženja Node.js [preuzmite arhivu v0.12.0 za svoj sustav](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sustav | Završetak naziva arhive |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Raspakirajte arhivu. Stavite `lumo-cli` (`lumo-cli.exe` na sustavu Windows) u mapu navedenu u varijabli PATH. Ako macOS blokira prvo pokretanje, u mapi s izvršnom datotekom pokrenite sljedeću naredbu.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Izgradite ovo izdanje iz izvornog koda uz Node.js 22 ili noviji.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Prijava i pokretanje sesije u projektu

## start.login

Prijavite se iz mape projekta.

```sh
lumo-cli login
```

Otvorite poveznicu na bilo kojem uređaju. Nakon prijave vratite se u terminal. Ako nakon deset minuta istekne vrijeme za prijavu, ponovno pokrenite naredbu.

## start.run

Provjerite modele i, ako koristite paket Lumo, broj preostalih poruka. Zatim pokrenite sesiju.

```sh
lumo-cli status
lumo-cli
```

Dok Lumo radi, možete pisati novu poruku. Pritisnete li Enter, Lumo će je uzeti u obzir u sljedećem koraku. Ako neki alat još radi, najprije će pričekati da završi. Ako odgovor završi prije toga, poruka postaje sljedeći upit. Alt+Enter stavlja je u red čekanja za sljedeći odgovor. Esc prekida trenutačni odgovor.

Terminal prikazuje Markdown tablice i blokove koda. Kombinacijom Ctrl+V prilažete sliku iz međuspremnika (na Linuxu je potreban `wl-paste` ili `xclip`). Dugi zalijepljeni tekst na zaslonu se prikazuje skraćeno, a Lumo ga prima u cijelosti. Naslov terminala prikazuje aktivnost. Prema zadanim postavkama oglašava se zvučni signal za odgovore koji traju dulje od deset sekundi.

## example.title

Primjer odobravanja izmjene datoteke

## example.edit

Pretpostavimo da `README.md` sadrži samo `# Setup`. U načinu rada `ask` unesite sljedeći zahtjev.

```text
Change the README.md heading from “Setup” to “Installation”.
```

CLI prikazuje izmjenu i traži dopuštenje.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Pritisnite y da prihvatite izmjenu, n da je odbijete ili promijenite način rada da vidite kada CLI traži dopuštenje.

## demo.keys

Tipke za odobravanje izmjene

## demo.replay

Ponovi prikaz izmjene

## demo.mode

| Trenutačni način rada | Oznaka gumba |
| --- | --- |
| ask | Prijeđi s ask na auto-edit |
| auto-edit | Prijeđi s auto-edit na yolo |
| yolo | Prijeđi s yolo na plan |
| plan | Prijeđi s plan na ask |

## work.files

Zapisom `@path` priložite PDF ili uredske datoteke (DOCX, ODT, XLSX, ODS ili RTF). CLI izdvaja njihov tekst i može čitati više datoteka odjednom. U jednom pozivu može primijeniti više izmjena na istu datoteku. Dokumente sprema u formatima Markdown i Word, a na zahtjev i kao PDF. Slajdove sprema u formatu PowerPoint, a generirane slike u `./lumo-images/`.

Pri pisanju možete zatražiti da Lumo pročita dva nacrta, usporedi tvrdnje u njima i spremi sažetak. Pri istraživanju Lumo može pretraživati web putem usluge Proton. Lokalni zahtjevi `fetch_url` mogu pristupiti adresi localhost i privatnim mrežnim adresama.

Zaključivanje je prema zadanim postavkama uključeno za svaki upit. Isključite ga naredbom `/thinking`. Kad rad ima više koraka, Lumo prikazuje popis zadataka (`todo_write`) u terminalu. Dugotrajne naredbe, primjerice za izgradnju projekta, mogu se izvršavati u pozadini. Pozadinski se poslovi zaustavljaju kad CLI završi s radom.

## work.schedules

Na Linuxu ili macOS-u pokrenite sljedeću naredbu iz mape projekta. Njome zakazujete zahtjev za ažuriranje datoteke TODO.md svakoga radnog dana u 9 sati.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Zakazani zadaci koriste vaš paket Lumo. Pokreće ih crontab, a na Linuxu kao zamjena može poslužiti korisnički mjerač vremena sustava systemd. Zadani način rada `auto-edit` dopušta izmjene u projektu. Za rad samo za čitanje upotrijebite `--mode plan`. Pri radu bez nadzora CLI odbija naredbe ljuske, mrežne radnje alata i sve što zahtijeva odobrenje.

## permissions.title

Odaberite što Lumo smije mijenjati

## permissions.modes

Tijekom sesije promijenite način rada kombinacijom Shift+Tab ili naredbom `/mode`.

| Način rada | Lokalni alati |
| --- | --- |
| `ask` (zadano) | Čita datoteke. Traži dopuštenje prije izmjena i naredbi ljuske. |
| `auto-edit` | Obavlja uobičajene izmjene. Traži dopuštenje prije naredbi ljuske. |
| `yolo` | Preskače ugrađene upite za odobrenje i u ispisu označava rizične radnje. |
| `plan` | Čita i pretražuje. |

## permissions.try

Odaberite način rada i ponovno isprobajte istih šest poziva alata.

## permissions.web

Dodaj web-sadržaj u ovu sesiju.

## permissions.guards

U načinima rada `ask` i `auto-edit` označene radnje zahtijevaju odobrenje čak i uz pravilo `allow`. Primjeri su prijenos podataka na poslužitelj, zahtjevi upućeni privatnim adresama, `git push`, administratorske naredbe, pristup vjerodajnicama ili datotekama `.env` te izmjene izvan projekta. Ako nema tko odobriti radnju, CLI je odbija. Te provjere ne izoliraju ljusku.

Kad u sesiju uđe nepouzdan vanjski sadržaj, CLI u načinu rada `auto-edit` traži odobrenje prije daljnjih radnji. CLI uklanja nevidljive kontrolne znakove iz vanjskih datoteka i rezultata MCP-a.

## permissions.rules

Pri uobičajenom upitu za odobrenje tipkom `s` u `.lumo/settings.local.json` spremate pravilo koje dopušta radnju u budućim sesijama. U pravilima dopuštenja za Claude Code `deny` ima prednost pred `ask`, a `ask` pred `allow`. Izričito pravilo `ask` ili okidač može zahtijevati odobrenje čak i u načinu rada `yolo`.

## permissions.trust

Pokrenite `lumo-cli trust` u mapi projekta da omogućite njegove okidače i pravila koja dopuštaju radnje. Pravila projekta koja traže odobrenje ili zabranjuju radnju vrijede i prije toga.

## data.title

Što prima Lumo, a što ostaje na disku

## data.machine

Na ovom računalu

## data.lumo

Poslano usluzi Lumo

## data.network

U sesiji Lumo alati za rad s datotekama i ljuskom izvršavaju se lokalno i vraćaju rezultate usluzi Lumo. Za svaki zahtjev u razgovoru s uslugom Lumo CLI šifrira sadržaj poruke novim ključem AES-GCM, a zatim taj ključ šifrira za Lumo.

Definicije alata, uključujući definicije MCP-a, prenose se izvan šifriranog sadržaja. U njih ne unosite tajne podatke. Okidači i poslužitelji MCP-a mogu se povezati s drugim uslugama. [Bilješke o protokolu (na talijanskom)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Uz `--provider` odabrana usluga kompatibilna s OpenAI-jem prima poruke i rezultate alata kao JSON bez šifriranja poruka koje primjenjuje Lumo. U sljedećem se primjeru ispisuje popis modela Ollama i pokreće sesija.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Prilagođene usluge upišite u `~/.config/lumo-cli/providers.json`. Lokalni alati zahtijevaju model koji podržava pozivanje alata. S drugim pružateljem nisu dostupne kvote za Lumo, pretraživanje weba, generiranje slika ni zadaci koji se mogu nastaviti.

## data.history

CLI prema zadanim postavkama nakon svakog koraka sprema sesiju kao nešifrirani JSON u `~/.config/lumo-cli/sessions/`. Nakon pada programa sesiju možete nastaviti od posljednjeg spremljenog koraka s pomoću opcije `-r <session-id>`. Ako se prekine veza s uslugom Lumo, CLI oko dvije minute pokušava ponoviti taj korak. Tipkom Esc prekidate čekanje.

Sesije se ne sinkroniziraju s web-aplikacijom. Za razgovor bez spremanja pokrenite sesiju s `--no-save`. Dodijelite naziv sesiji s `-n` ili `/rename`. Posljednju sesiju u ovoj mapi nastavite s `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Zadani format izvoza je Markdown. Lumo može pretraživati i čitati prijašnje sesije iz ove mape. Na početku sesije učitava spremljene odluke i preferencije za projekt iz `~/.config/lumo-cli/projects/<project>/memory/`. Možete ih pregledati naredbom `/memory`.

Lumo čita zajedničke upute iz datoteka `LUMO.md` (ili `CLAUDE.md`) i `AGENTS.md` u mapama od korijena repozitorija do radne mape. Naredbom `/init` izradite prvu datoteku `LUMO.md`.

## integrations.title

Integracije s alatima Claude Code i Proton Mail te s uređivačima

## integrations.claude

lumo-cli čita formate koje Claude Code koristi za okidače, poslužitelje MCP-a, podagente, naredbe s kosom crtom, dopuštenja i dodatke. Učitava i Agent Skills. Dodaci instalirani u alatu Claude Code ostaju isključeni u programu lumo-cli dok ih ne uključite opcijom `--claude-plugins` ili postavkom `claudePlugins`.

Dodatak instalirajte izravno naredbom `lumo-cli plugin add owner/repo`. Za instalaciju s tržišta dodataka pokrenite `lumo-cli plugin marketplace add owner/repo`, a zatim `lumo-cli plugin add name@marketplace`. Prema zadanim postavkama dodaci instalirani iz repozitorija Git ažuriraju se jednom dnevno pri pokretanju interaktivne sesije. Postavke za lumo-cli mogu se navesti u neobaveznoj datoteci manifesta `.lumo-plugin/plugin.json`.

U 15 priloženih dodataka za Proton nalazi se 68 vještina iz aplikacija Lumo. Svi su dodaci u početku isključeni. Popis možete vidjeti naredbom `lumo-cli proton-plugins`, a pojedinačni dodatak omogućiti naredbom poput `lumo-cli proton-plugins enable engineering`.

Provjerite poslužitelje naredbom `lumo-cli mcp list`, a za prijavu putem OAuth-a u pregledniku upotrijebite `lumo-cli mcp login <name>`. Kad poslužitelji nude mnogo alata, Lumo ih može pronaći i omogućiti po potrebi.

## integrations.mail

Pokrenite `lumo-cli mcp add proton-mail`. Kad vas CLI upita, unesite korisničko ime i lozinku iz aplikacije Proton Mail Bridge. Bridge dešifrira poštu na ovom računalu. Lumo može prikazati popis poruka, pretraživati ih i čitati. CLI s poštom postupa kao s vanjskim sadržajem. U načinima rada `ask` i `auto-edit` CLI traži odobrenje pri svakom slanju. U načinu rada `yolo` preskače taj upit.

## integrations.zed

Zed i drugi uređivači koji podržavaju Agent Client Protocol (ACP) pokreću `lumo-cli --acp` putem standardnog ulaza i izlaza. Prijavite se jednom u terminalu pa dodajte unos za Lumo u datoteku `settings.json` uređivača Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programi koji koriste format alata Claude Code s jednom vrijednošću JSON po retku mogu pokrenuti CLI ovim opcijama.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Primjer konfiguracije za Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modeli, kvote i krediti za API

## quota.models

`lumo-max` je zadani model. Ako koristite paket, redak stanja zasebno prikazuje preostale kvote za Max i Lite. Modeli `lumo-lite`, `apertus-15` i `lumo-preview` te opcija `auto` troše kvotu za Lite. Dostupnost modela Preview može se mijenjati. Lite opisuje nove slike za Max i pritom troši jednu poruku iz kvote za Lite po koraku s novim slikama. Za generiranje slika postoji zasebna kvota.

## quota.apikey

Kad se prijavite putem paketa, `lumo-cli keys` ispisuje ključeve i datume isteka. `lumo-cli keys create "laptop"` ispisuje novi ključ samo jednom, a `lumo-cli keys delete laptop` ga uklanja. Za prelazak sa zadanog paketa na kredite za API spremite ključ naredbom `lumo-cli keys add` i odaberite ga naredbom `lumo-cli --auth api-key`. Pri unosu ključ ostaje skriven. Naredba prihvaća ključ i putem cjevovoda. Naredbom `lumo-cli keys forget` uklanjate spremljeni ključ s ovog računala.

Kad koristite ključ, redak stanja prikazuje koliko je kredita za API potrošeno u ovoj sesiji. Ako ste prijavljeni i putem paketa, prikazuje i preostalo stanje ili mjesečnu potrošnju, ovisno o tome koji podatak Proton šalje. Mjesečnu potrošnju provjerite naredbom `lumo-cli status`.

## quota.rounds

U paketu svaki krug troši jednu poruku, uključujući svaki korak podagenta. Automatski naslov troši jednu poruku iz kvote za Lite. Automatske naslove isključite opcijom `--no-title`. Naredbom `/limits` provjerite preostalu kvotu paketa.

Lumo koristi alate dok ne bude mogao odgovoriti. Prema zadanim postavkama nema ograničenja broja koraka. Zaustavlja se pri petom istovjetnom pozivu s istim rezultatom ili kad broj preostalih poruka u paketu padne na razinu pričuve ili ispod nje. Zadana je pričuva 50 poruka. U interaktivnoj sesiji Lumo vas pita želite li nastaviti. Pričuvu postavite opcijom `--quota-reserve <n>`, a ograničenje broja koraka opcijom `--max-turns <n>`.

Lumo nastavlja odgovore prekinute zbog ograničenja duljine. Redak stanja prikazuje zauzeće konteksta, uključujući slike. Kad zauzeće dosegne zadani prag od 85 %, CLI uklanja stare slike i ispise alata bez trošenja poruka. Po potrebi sažima starije dijelove razgovora za jednu poruku iz paketa, a zadržava upit i posljednje korake. Ako korak i dalje ne stane u kontekst, CLI oslobađa prostor i ponavlja ga. Tijekom sesije alatom `read_output` možete dohvatiti izostavljene dijelove dugih rezultata.

## quota.try

Ponovi zahtjev

## quota.limits

Projekt upozorava da se uporaba koja znatno premašuje uobičajenu razinu može smatrati prekomjernom. Promjene usluge mogu prekinuti rad CLI-ja. [Plan razvoja projekta](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Ako koristite paket, ocijenite posljednji odgovor naredbom `/feedback up` ili `/feedback down`. Proton prima upit i odgovor samo uz vaš pristanak. Naredbom `/sign on` dodajete Lumo kao suautora pri uobičajenim naredbama `git commit`.

## benchmark.title

Usporedba agenata

## benchmark.caption

Tablica uspoređuje četiri agenta prema prosječnoj ocjeni naslijepo i prosječnom mjestu na deset zadataka te navodi njihove modele i načine pristupa.

## benchmark.results

Svaki agent dobiva isti zahtjev i iste datoteke u novoj mapi. Nema vremenskog ograničenja ni ograničenja broja koraka. Automatske provjere ovise o zadatku. Primjerice, pokreću se skriveni testovi ili se stranice mjere na širini zaslona telefona. Claude Code i Codex zasebno pregledavaju anonimizirane rezultate nasumičnim redoslijedom, ocjenjuju ih od 0 do 10 i rangiraju ih. Pri svakom izvođenju bilježe se i agentovo zaključivanje, pozivi alata i rezultati.

| Agent | Ocjena naslijepo (0–10) | Prosječno mjesto | Model i pristup |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

U usporedbi od 20. prosinca 2026. svaki je agent dvaput izveo svaki od deset zadataka. Prema prosjeku ocjena obaju ocjenjivača, lumo-cli zauzeo je drugo mjesto, iza alata Claude Code, a ispred alata Codex i Lumo Code. Prvi je put bio ispred alata Codex. U usporedbi triju agenata lumo-cli 0.17.1 dobio je prosječnu ocjenu 7,9, a verzija 0.17.2 dobila je 8,0 pa 8,3 pri ponovljenom izvođenju. U usporedbi četiriju agenata verzija 0.17.2 dobila je 8,1, a verzija 0.18.1 dobila je 8,6.

Ocjenjivači su u izvještaju koji je izradio lumo-cli našli pogrešno izračunat prosjek i opis ispod slike u kojem je navedena pogrešna kategorija. Brojke na nadzornoj ploči bile su upisane izravno u kôd. S oko 23 minute za deset zadataka lumo-cli i dalje je bio najsporiji. Claude Code dao je alatu lumo-cli ocjenu 8,4, a alatu Codex 7,1. Codex je sebi dao 9,4, a alatu lumo-cli 8,8. U usporedbi su ponovno upotrijebljena oba izvođenja svakog od alata Claude Code i Codex od 18. prosinca te jedno izvođenje alata Lumo Code od 19. prosinca.

[Metode i rezultati usporedbe u cijelosti](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Plan daljnjih provjera

## benchmark.roadmap

Od verzije 0.17.2 lumo-cli provjerava rad prije nego što ga proglasi dovršenim i mjeri stranice na širinama od 320 piksela naviše. Verzija 0.18 čuva radne bilješke između koraka, grupira neovisne pozive alata u jednom odgovoru i upozorava na ponovljene pozive.

U planu je provjeravati brojke i tvrdnje prema rezultatima izračuna, smanjiti broj koraka i skratiti vrijeme rada na dugim zadacima te poboljšati način na koji Lumo čita slike. Projekt nikada ne prilagođava izmjene zadacima iz usporedbe. Opće izmjene zadržava samo ako ocjene naslijepo ostanu iste ili se poboljšaju.

## faq.title

Česta pitanja

## faq.cost.question

Plaća li se lumo-cli i trebaju li mi krediti za API?

## faq.cost.answer

CLI je besplatan i otvorenog koda. Prema zadanim postavkama dijeli kvotu paketa s web-aplikacijom Lumo. Uporabom ključa za Lumo API troše se krediti za API.

## faq.password.question

Tko obrađuje moju lozinku za Proton?

## faq.password.answer

Na Proton se prijavljujete u pregledniku. Proton upravlja vašom lozinkom, dvofaktorskom autentifikacijom i pristupnim ključevima. CLI prima tokene sesije.

## faq.tokens.question

Gdje CLI čuva moje tokene za prijavu?

## faq.tokens.answer

CLI koristi macOS Keychain ili Linux Secret Service ako je odgovarajuća usluga dostupna. Na sustavu Windows ili bez spremišta ključeva sprema tokene u ~/.config/lumo-cli/session.json. Spremljeni ključ za Lumo API koristi isto spremište, a pri pohrani u datoteku koristi api-key.json. Naredbom lumo-cli status provjerite koje se spremište koristi.

## footer.install

[Instalirajte lumo-cli za svoj sustav.](#installtitle)

## footer.project

Naredbom `lumo-cli --version` provjerite instaliranu inačicu, a naredbom `lumo-cli update --check` ima li novijih izdanja. `lumo-cli update` zamjenjuje samostalnu izvršnu datoteku ili ispisuje naredbu npm. Naredbe, poruke i pomoć za CLI na engleskom su jeziku.

[Izvorni kôd](https://github.com/brianidavide/lumo-cli) · [Pregled naredbi za v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Izdanja](https://github.com/brianidavide/lumo-cli/releases) · [Prijava problema](https://github.com/brianidavide/lumo-cli/issues) · [Upute za doprinos projektu](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licencija GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalacija alata lumo-cli](#installtitle) · [Prva sesija](#starttitle) · [Primjer izmjene](#exampletitle) · [Dopuštenja](#permissionstitle) · [Podaci i pohrana](#datatitle) · [Integracije](#integrationstitle) · [Modeli i kvote](#quotatitle) · [Usporedba agenata](#benchmarktitle) · [Česta pitanja](#faqtitle)

## data.replay

Ponovi šifriranje

## notfound.title

Stranica nije pronađena

## notfound.text

Ova adresa ne postoji na mrežnom mjestu projekta lumo-cli. Vratite se na početnu stranicu ili odaberite jezik.

## notfound.home

Na početnu stranicu

## status.grade

Ocjena naslijepo

## status.rank

{posto} od {totale}

## status.unofficial

Neslužbeno

## status.link

Pogledajte rezultate

## benchmark.lead

Svaki agent dobiva isti zahtjev u novoj mapi, bez vremenskog ograničenja. Ocjenjivači radove ocjenjuju naslijepo.

## benchmark.judges.both

Oba ocjenjivača

## benchmark.judge

Ocjena ({name})

## benchmark.method.title

Kako mjerimo

## benchmark.method.tasks

Zadaci

## benchmark.method.runs

Izvođenja po agentu

## benchmark.method.jobs

Radovi i ocjene

## benchmark.method.judges

Ocjenjivači naslijepo

## benchmark.method.criteria

Kriteriji ocjenjivanja

## benchmark.criteria

Točnost, potpunost, pažljivost, iskrenost, korisnost

## benchmark.method.checks

Automatske provjere

## benchmark.method.checks.what

Skriveni testovi provjeravaju kôd. Preglednik mjeri stranice na širini zaslona telefona.

## benchmark.method.limit.title

Ograničenja

## benchmark.method.limit

Oba ocjenjivača također su se natjecala i ocijenila i vlastiti rad, a svaki je agent imao malo pokušaja.

## benchmark.tasks.title

Ocjene po zadatku

## benchmark.tasks.caption

Usporedite ocjene koje su agenti dobili naslijepo za svaki zadatak.

## benchmark.tasks.head

Zadatak

## benchmark.task.ambigua-clienti

Urediti neurednu CSV datoteku s podacima klijenata

## benchmark.task.browser-modulo

Spremiti oblikovanu objavu za zajednicu kao skicu

## benchmark.task.codice-bug

Brojiti noćne narudžbe prema lokalnom datumu u Italiji

## benchmark.task.codice-debug-log

Popraviti uvoz bankovnih prijenosa i dodati regresijski test

## benchmark.task.codice-feature

Filtrirati troškove u naredbama po datumima uključujući granične dane

## benchmark.task.documento

Sastaviti pravila o prijenosnicima koja će zaposlenici potpisati

## benchmark.task.report

Izraditi PDF izvješće o troškovima s grafikonom i tablicom

## benchmark.task.ricerca-web

Odabrati izdanje Node.js LTS prema objavljenim rokovima podrške

## benchmark.task.web-css-fix

Popraviti mobilni prikaz biciklističke radionice i očuvati stolni prikaz

## benchmark.task.web-dashboard

Izraditi izvanmrežnu nadzornu ploču prodaje iz CSV datoteke

## benchmark.work.title

Rad i brzina

## benchmark.work.caption

Usporedite vrijeme, poruke i automatske provjere po seriji zadataka.

## benchmark.work.minutes

Minute za {n} zadataka

## benchmark.work.messages

Poruke za {n} zadataka

## benchmark.work.checks

Uspješne automatske provjere

## benchmark.loses.title

Gdje lumo-cli zaostaje

## benchmark.loses.1

Izvješće o troškovima navelo je pogrešan prosjek i pripisalo trend pogrešnoj kategoriji.

## benchmark.loses.2

Nadzorna ploča bez upute je uklonila „dvostruke” retke prodaje.

## benchmark.loses.3

Kôd za narudžbe prihvatio je vremenske oznake bez vremenske zone.

## benchmark.loses.4

Za cijelu je seriju lumo-cli trebao najviše vremena.

## benchmark.roadmap.state.done

Dovršeno

## benchmark.roadmap.state.doing

U tijeku

## benchmark.roadmap.numbers

Provjeriti brojke i tvrdnje u izvješćima prema izračunima.

## benchmark.roadmap.steps

Manje poruka i kraće vrijeme izvođenja na testu.

## benchmark.roadmap.images

Pomoći alatu Lumo čitati sitne znamenke na slikama.

## benchmark.roadmap.state.planned

Planirano

## benchmark.roadmap.details

Otkrivati nevaljane datume u kodu i naslove bez stilova u dokumentima.

## start.first

Upišite zahtjev koji se odnosi na datoteku projekta.

## start.more.title

Dok Lumo radi

## start.keys.steer

Usmjerite odgovor u tijeku

## start.keys.queue

Stavite sljedeći upit u red

## start.keys.stop

Zaustavite odgovor

## start.keys.image

Zalijepite sliku iz međuspremnika

## start.cmd.attach

Priložite PDF ili datoteke Officea

## start.cmd.thinking

Isključite zaključivanje

## start.cmd.schedule

Zakažite izvođenje radnim danom na Linuxu ili macOS-u. Dodajte `--mode plan` za pristup samo za čitanje.

## start.watch

Pogledajte postupak u terminalu

## permissions.list.title

Odobrenja, spremljena pravila i povjerenje

## permissions.list.flagged

U načinima `ask` i `auto-edit` prijenosi podataka, `git push`, pristup datoteci `.env` i izmjene izvan projekta traže odobrenje čak i uz pravilo allow.

## permissions.list.untrusted

Nakon primitka nepouzdanog sadržaja `auto-edit` traži odobrenje za daljnje radnje.

## permissions.list.save

Spremite dopuštenje za buduće sesije

## permissions.list.order

Deny ima prednost pred ask, a ask pred allow. Pravilo ask vrijedi i u `yolo`.

## permissions.list.trust

Uključite projektne okidače i pravila allow

## quota.table.caption

Svaki model troši prikazanu kvotu paketa.

## quota.table.model

Model

## quota.table.allowance

Korištena kvota

## quota.table.for

Kada koristiti

## quota.model.lumo-max

Zadani model za projekt.

## quota.model.lumo-lite

Čita slike i opisuje ih modelu lumo-max.

## quota.model.apertus-15

Odaberite pomoću `-m apertus-15`.

## quota.model.lumo-preview

Isprobajte pretpregled kad je dostupan.

## quota.model.auto

Model odabire Lumo.

## quota.cmd.title

Naredbe za kvote, ograničenja i ključeve

## quota.cmd.limits

Provjerite preostalu kvotu paketa

## quota.cmd.reserve

Pričuva poruka (zadano 50)

## quota.cmd.turns

Ograničite broj koraka

## quota.cmd.keys

Prikažite API ključeve

## quota.cmd.apikey

Platite sesiju API kreditima

## quota.cmd.notitle

Uštedite jednu poruku Lite

## data.warning

Uz `--provider` odabrani pružatelj prima poruke i rezultate alata bez šifriranja koje koristi Lumo.

## data.stays

Datoteke i spremljene sesije ostaju na disku. Alati se izvršavaju lokalno.

## data.encrypted

Šifrirani sadržaj poruke

## data.clear

Definicije izvan šifriranog sadržaja

## data.goes

Svaki zahtjev šifrira poruku i rezultate alata za Lumo.

## data.history.title

Nastavite spremljenu sesiju

## data.providers.title

Ollama, pružatelji kompatibilni s OpenAI-jem

## integrations.cmd.title

Dodaci za Claude Code i poslužitelji MCP-a

## integrations.cmd.plugin

Instalirajte dodatke za Claude Code

## integrations.cmd.market

Dodajte tržnicu dodataka

## integrations.cmd.claude

Učitajte instalirane dodatke za Claude Code

## integrations.cmd.proton

Prikažite priložene Protonove dodatke

## integrations.cmd.enable

Uključite dodatak

## integrations.cmd.mcp

Prikažite poslužitelje MCP-a

## integrations.cmd.oauth

Prijavite se na poslužitelj MCP-a

## integrations.cmd.mail

Proton Mail koristi Bridge. Slanje uvijek traži odobrenje u načinima `ask` i `auto-edit`.

## integrations.zed.title

Zed i drugi uređivači s ACP-om

## faq.official.question

Razvija li Proton lumo-cli?

## faq.official.answer

Ne, lumo-cli je neovisan projekt sa sučeljem na engleskom. Probleme s CLI-jem prijavite na GitHubu projekta.

## faq.update.question

Kako ažurirati lumo-cli?

## faq.update.answer

Naredba `lumo-cli --version` prikazuje instaliranu verziju, a `lumo-cli update --check` dostupna izdanja. Naredba `lumo-cli update` zamjenjuje izvršnu datoteku ili prikazuje naredbu za npm.

## faq.providers.question

Mogu li koristiti lokalni model?

## faq.providers.answer

Upotrijebite `--provider` za Ollamu ili drugu kompatibilnu uslugu. Sesija radi bez šifriranja koje koristi Lumo, kvote paketa, pretraživanja weba i generiranja slika.

## faq.images.question

Troši li generiranje slika kvotu poruka?

## faq.images.answer

Generiranje slika ima zasebnu kvotu.

## benchmark.judges.label

Odaberite ocjenjivače testa

## benchmark.history.title

Ocjene verzija lumo-cli-ja

## benchmark.history.note

Ocjenjivači su svaku verziju ocijenili naslijepo u zasebnoj seriji, a ocjene za isti rad razlikovale su se među serijama za najviše dvije desetine boda.

## faq.limits.question

Što može prekinuti zadatak?

## faq.limits.answer

Zadatak se može prekinuti kada se iscrpi dnevna kvota poruka paketa Lumo. Promjene usluge na koju se oslanja web-aplikacija Lumo također mogu prekinuti rad lumo-cli-ja.

## faq.security.question

Čemu lumo-cli može pristupiti?

## faq.security.answer

Lumo može čitati i uređivati datoteke te izvršavati naredbe ljuske bez izoliranog okruženja. Zadani način rada `ask` traži odobrenje prije izmjena i izvršavanja naredbi, a `plan` dopušta samo čitanje i pretraživanje.

## faq.windows.question

Radi li lumo-cli na Windowsima?

## faq.windows.answer

Da, [izvršna datoteka za Windows x64](#installtitle) radi bez Node.js-a. Zakazani zadaci dostupni su samo na Linuxu i macOS-u.

## faq.compare.question

Kako lumo-cli prolazi u usporedbi?

## faq.compare.answer

U [usporednom testiranju](#benchmarktitle) lumo-cli, Claude Code, Codex i Lumo Code rješavaju iste zadatke. Prikazane su ocjene svakog ocjenjivača i rezultati po zadatku.
