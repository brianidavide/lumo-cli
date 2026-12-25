## hero.title

lumo-cli, un agent neoficial pentru Proton Lumo în terminal

## hero.lead

lumo-cli este un proiect independent, fără afiliere la Proton. Cu planul tău Lumo sau cu o cheie API Lumo poți citi și edita fișierele proiectului, căuta în cod și rula comenzi. Ghidul descrie versiunea v0.12.0.

## hero.install

[Instalează pe Linux, macOS sau Windows](#installtitle)

## a11y.skip

Sari la conținut

## nav.label

Secțiunile paginii

## nav.menu

Secțiuni

## nav.sections

[Prima sesiune](#starttitle) · [Permisiuni](#permissionstitle) · [Date și stocare](#datatitle) · [Întrebări frecvente](#faqtitle)

## nav.language

Limba paginii

## nav.current

Română

## lang.unavailable

Traducere în așteptare

## copy.button

Copiază în clipboard

## copy.done

Text copiat în clipboard

## copy.failed

Copierea a eșuat. Selectează și copiază textul manual.

## install.title

Instalează lumo-cli

## install.tabs

npm · Arhivă · Cod sursă

## install.npm

Instalează pachetul publicat pe npm folosind Node.js 22 sau o versiune ulterioară.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Pentru instalare fără Node.js, [descarcă arhiva v0.12.0 pentru sistemul tău](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistem | Sufixul numelui arhivei |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Dezarhivează fișierele. Pune `lumo-cli` (`lumo-cli.exe` pe Windows) într-un director din PATH. Dacă macOS blochează prima pornire, rulează comanda de mai jos din directorul executabilului.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Compilează această versiune din codul sursă cu Node.js 22 sau o versiune ulterioară.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Autentifică-te și începe o sesiune în proiect

## start.login

Autentifică-te din directorul proiectului.

```sh
lumo-cli login
```

Deschide linkul pe orice dispozitiv. După autentificare, revino în terminal. Dacă după zece minute expiră timpul de așteptare, rulează din nou comanda.

## start.run

Verifică modelele și, dacă folosești un plan Lumo, numărul de mesaje rămase. Apoi începe o sesiune.

```sh
lumo-cli status
lumo-cli
```

Poți scrie în timp ce Lumo lucrează. Apasă Enter pentru ca Lumo să țină cont de mesaj la pasul următor. Dacă un instrument rulează deja, Lumo așteaptă să se încheie execuția. Dacă răspunsul se încheie mai întâi, mesajul devine următoarea cerere. Alt+Enter pune mesajul în așteptare pentru următorul răspuns. Esc oprește răspunsul în curs.

Terminalul afișează tabele Markdown și blocuri de cod. Ctrl+V atașează o imagine din clipboard (pe Linux ai nevoie de `wl-paste` sau `xclip`). Când lipești un text lung, terminalul îl afișează restrâns, iar Lumo îl primește integral. Titlul terminalului indică activitatea. Implicit, terminalul emite un semnal sonor dacă răspunsul durează mai mult de zece secunde.

## example.title

Cum aprobi modificarea unui fișier

## example.edit

Să presupunem că `README.md` conține doar `# Setup`. În modul `ask`, introdu cererea de mai jos.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Interfața în linie de comandă (CLI) afișează modificarea și îți cere aprobarea.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Apasă y pentru a aplica modificarea sau n pentru a o refuza. Schimbă modul pentru a vedea când îți cere CLI-ul aprobarea.

## demo.keys

Taste pentru aprobarea modificării

## demo.replay

Reia modificarea

## demo.mode

| Mod curent | Textul butonului |
| --- | --- |
| ask | Treci de la ask la auto-edit |
| auto-edit | Treci de la auto-edit la yolo |
| yolo | Treci de la yolo la plan |
| plan | Treci de la plan la ask |

## work.files

Atașează fișiere PDF sau Office (DOCX, ODT, XLSX, ODS sau RTF) cu `@path`. CLI-ul extrage textul și poate citi mai multe fișiere împreună. Poate modifica un fișier în mai multe locuri cu un singur apel. Salvează documentele în formatele Markdown și Word, iar la cerere și în PDF. Salvează prezentările în format PowerPoint și imaginile generate în `./lumo-images/`.

Când redactezi un text, îi poți cere lui Lumo să citească două versiuni de lucru, să compare afirmațiile din ele și să salveze un rezumat. Pentru cercetare, Lumo poate căuta pe web prin Proton. Cererile locale `fetch_url` pot accesa localhost și adrese din rețele private.

Raționamentul este activat implicit pentru toate cererile. Îl poți dezactiva cu `/thinking`. Când are de parcurs mai mulți pași, Lumo afișează lista de sarcini (`todo_write`) în terminal. Comenzile de lungă durată, cum sunt cele de compilare, pot rula în fundal. Sarcinile din fundal se opresc la închiderea CLI-ului.

## work.schedules

Pe Linux sau macOS, rulează comanda din directorul proiectului pentru a cere actualizarea fișierului TODO.md la ora 9 în fiecare zi de luni până vineri.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Execuțiile folosesc planul tău Lumo. Le pornește crontab sau, ca soluție de rezervă pe Linux, un temporizator systemd de utilizator. Modul implicit `auto-edit` permite modificări în proiect. Folosește `--mode plan` pentru acces doar în citire. Execuțiile nesupravegheate refuză comenzile shell, operațiile de rețea ale instrumentelor și orice acțiune care necesită aprobare.

## permissions.title

Alege ce poate modifica Lumo

## permissions.modes

Apasă Shift+Tab sau folosește `/mode` pentru a schimba modul în timpul sesiunii.

| Mod | Instrumente locale |
| --- | --- |
| `ask` (implicit) | Citește fișiere. Cere aprobare înainte de modificări și comenzi shell. |
| `auto-edit` | Face modificările obișnuite. Cere aprobare înainte de comenzile shell. |
| `yolo` | Omite cererile de aprobare integrate și semnalează acțiunile riscante în rezultat. |
| `plan` | Citește și caută. |

## permissions.try

Alege un mod pentru a încerca din nou aceleași șase apeluri de instrumente.

## permissions.web

Adaugă conținut web în această sesiune.

## permissions.guards

În modurile `ask` și `auto-edit`, acțiunile semnalate necesită aprobare chiar dacă există o regulă `allow`. Printre ele se numără încărcările de date, cererile către adrese private, `git push` și comenzile cu drepturi de administrator. Aprobarea se cere și pentru accesul la datele de autentificare sau la fișierele `.env` și pentru modificările din afara proiectului. Dacă nu are cine să le aprobe, CLI-ul refuză aceste acțiuni. Verificările nu izolează shell-ul.

După ce în sesiune intră conținut extern care nu este de încredere, modul `auto-edit` cere aprobare înainte de alte acțiuni. CLI-ul elimină caracterele de control invizibile din fișierele externe și din rezultatele MCP.

## permissions.rules

Când ți se cere o aprobare obișnuită, tasta `s` salvează în `.lumo/settings.local.json` o regulă care permite acțiunea și în sesiunile viitoare. În regulile de permisiuni Claude Code, `deny` are prioritate față de `ask`, iar `ask` față de `allow`. O regulă explicită `ask` sau un hook poate impune aprobarea chiar și în `yolo`.

## permissions.trust

Rulează `lumo-cli trust` în directorul proiectului pentru a-i activa hook-urile și regulile care permit acțiuni. Regulile care cer aprobare sau interzic acțiuni se aplică și înainte de acest pas.

## data.title

Ce ajunge la Lumo și ce rămâne pe disc

## data.machine

Pe acest calculator

## data.lumo

Date trimise către Lumo

## data.network

Într-o sesiune Lumo, instrumentele pentru fișiere și shell rulează local și trimit rezultatele către Lumo. Pentru fiecare cerere din conversație, CLI-ul criptează conținutul mesajelor cu o nouă cheie AES-GCM, apoi criptează cheia pentru Lumo.

Definițiile instrumentelor, inclusiv cele MCP, se transmit în afara conținutului criptat. Nu include secrete în ele. Hook-urile și serverele MCP pot contacta alte servicii. [Note despre protocol (în italiană)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Cu `--provider`, serviciul compatibil cu OpenAI pe care îl alegi primește mesajele și rezultatele instrumentelor în format JSON, fără criptarea mesajelor oferită de Lumo. De exemplu, poți afișa modelele Ollama și începe o sesiune.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Configurează serviciile personalizate în `~/.config/lumo-cli/providers.json`. Instrumentele locale necesită un model care poate apela instrumente. Cu alt furnizor nu ai acces la cotele Lumo, la căutarea pe web, la generarea de imagini sau la sarcinile pe care le poți relua.

## data.history

Implicit, după fiecare pas, CLI-ul salvează sesiunea în format JSON necriptat în `~/.config/lumo-cli/sessions/`. Dacă programul se închide neașteptat, poți relua sesiunea de la ultimul pas salvat cu `-r <session-id>`. Dacă se întrerupe conexiunea la Lumo, CLI-ul reîncearcă pasul timp de aproximativ două minute. Apasă Esc pentru a opri așteptarea.

Sesiunile nu se sincronizează cu aplicația web. Pornește cu `--no-save` dacă nu vrei să salvezi conversația. Dă un nume sesiunii cu `-n` sau `/rename`. Reia cea mai recentă sesiune din acest director cu `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Formatul implicit de export este Markdown. Lumo poate căuta în sesiunile anterioare asociate acestui director și le poate citi. La începutul sesiunii, încarcă deciziile și preferințele proiectului din `~/.config/lumo-cli/projects/<project>/memory/`. Folosește `/memory` pentru a le vedea.

Lumo citește instrucțiunile comune din fișierele `LUMO.md` (sau `CLAUDE.md`) și `AGENTS.md`, de la rădăcina depozitului până la directorul de lucru. Rulează `/init` pentru a crea primul fișier `LUMO.md`.

## integrations.title

Integrare cu Claude Code, Proton Mail și editoare

## integrations.claude

lumo-cli citește formatele Claude Code pentru hook-uri, servere MCP, subagenți, comenzi cu bară oblică, permisiuni și pluginuri. Încarcă și Agent Skills. Pluginurile instalate în Claude Code rămân dezactivate în lumo-cli până când le activezi cu `--claude-plugins` sau prin setarea `claudePlugins`.

Pentru instalarea directă a unui plugin, folosește `lumo-cli plugin add owner/repo`. Pentru instalarea dintr-un catalog de pluginuri, rulează `lumo-cli plugin marketplace add owner/repo`, apoi `lumo-cli plugin add name@marketplace`. Implicit, pluginurile instalate din Git se actualizează o dată pe zi, la pornirea unei sesiuni interactive. Fișierul manifest opțional `.lumo-plugin/plugin.json` conține setările pentru lumo-cli.

Cele 15 pluginuri Proton incluse conțin 68 de abilități din aplicațiile Lumo. Inițial, toate pluginurile sunt dezactivate. Vezi lista cu `lumo-cli proton-plugins` sau activează unul cu `lumo-cli proton-plugins enable engineering`.

Folosește `lumo-cli mcp list` pentru a verifica serverele și `lumo-cli mcp login <name>` pentru autentificare OAuth în browser. Când serverele pun la dispoziție multe instrumente, Lumo le poate găsi și activa la cerere.

## integrations.mail

Rulează `lumo-cli mcp add proton-mail`. Când ți se cere, introdu numele de utilizator și parola din Proton Mail Bridge. Bridge decriptează e-mailurile pe acest calculator. Lumo poate afișa lista mesajelor, poate căuta în ele și le poate citi. CLI-ul tratează e-mailurile drept conținut extern. În `ask` și `auto-edit`, CLI-ul cere aprobare la fiecare trimitere. În `yolo`, omite această cerere.

## integrations.zed

Zed și alte editoare compatibile cu Agent Client Protocol (ACP) rulează `lumo-cli --acp` prin intrarea și ieșirea standard. Autentifică-te o dată în terminal, apoi adaugă intrarea pentru Lumo în fișierul `settings.json` al editorului Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programele care folosesc formatul JSON al Claude Code, cu câte un obiect pe linie, pot porni CLI-ul cu aceste opțiuni.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Exemplu de configurare pentru Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modele, cote și credite API

## quota.models

Modelul implicit este `lumo-max`. Dacă folosești un plan, linia de stare afișează separat soldurile Max și Lite. Modelele `lumo-lite`, `apertus-15`, `lumo-preview` și opțiunea `auto` consumă din cota Lite. Disponibilitatea modelului Preview poate varia. Lite descrie imaginile noi pentru Max. Fiecare pas cu imagini noi consumă un mesaj Lite. Generarea de imagini are o cotă separată.

## quota.apikey

Când te autentifici prin planul Lumo, `lumo-cli keys` afișează cheile și datele de expirare. Comanda `lumo-cli keys create "laptop"` afișează noua cheie o singură dată, iar `lumo-cli keys delete laptop` o șterge. Pentru a trece de la planul folosit implicit la credite API, salvează o cheie cu `lumo-cli keys add` și selecteaz-o cu `lumo-cli --auth api-key`. Cheia rămâne ascunsă în timp ce o introduci. Comanda poate citi cheia și printr-un pipe. Cu `lumo-cli keys forget` ștergi cheia salvată de pe acest calculator.

Când folosești o cheie, linia de stare arată creditele API consumate în sesiune. Dacă te-ai autentificat și prin plan, vezi și soldul rămas sau consumul din luna curentă, în funcție de datele furnizate de Proton. Pentru a verifica consumul lunar, rulează `lumo-cli status`.

## quota.rounds

Pe un plan Lumo, fiecare rundă consumă un mesaj, inclusiv fiecare pas al unui subagent. Generarea automată a unui titlu costă un mesaj Lite. Folosește `--no-title` pentru a omite titlurile automate. Introdu `/limits` pentru a vedea soldul planului.

Lumo folosește instrumentele până când poate răspunde. Implicit, numărul de pași este nelimitat. Lumo se oprește la al cincilea apel identic cu același rezultat sau când numărul de mesaje rămase în plan ajunge la nivelul rezervei ori scade sub el. Rezerva implicită este de 50 de mesaje. În sesiunile interactive, CLI-ul te întreabă dacă vrei să continui. Stabilește rezerva cu `--quota-reserve <n>` sau limita de pași cu `--max-turns <n>`.

Lumo continuă răspunsurile întrerupte la atingerea limitei de lungime. Linia de stare arată cât din context este ocupat, inclusiv de imagini. La pragul implicit de 85%, CLI-ul elimină imaginile vechi și rezultatele vechi ale instrumentelor fără să consume mesaje. Dacă este necesar, rezumă schimburile anterioare, folosind un mesaj din plan, și păstrează cererea și ultimii pași. Dacă un pas depășește și acum fereastra de context, CLI-ul eliberează spațiu și reîncearcă pasul. În timpul sesiunii, `read_output` recuperează părțile omise din rezultatele lungi.

## quota.try

Reia cererea

## quota.limits

Proiectul avertizează că o utilizare mult peste nivelul obișnuit poate fi considerată excesivă. Modificările serviciului pot întrerupe funcționarea CLI-ului. [Planul de dezvoltare al proiectului](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Dacă folosești un plan, poți evalua ultimul răspuns cu `/feedback up` sau `/feedback down`. Proton primește cererea și răspunsul numai cu acordul tău. Folosește `/sign on` pentru a adăuga Lumo drept coautor la comenzile `git commit` simple.

## benchmark.title

Evaluarea agenților

## benchmark.caption

Tabelul compară patru agenți după nota medie la evaluarea în orb și poziția medie în clasament pentru zece sarcini și indică modelele și metodele de acces.

## benchmark.results

Fiecare agent primește aceeași cerere și aceleași fișiere într-un director nou, fără limită de timp sau de pași. Verificările automate diferă de la o sarcină la alta și includ teste ascunse și măsurarea paginilor la lățimea ecranului unui telefon. Claude Code și Codex examinează fiecare rezultatele anonimizate în ordine aleatorie, le dau note de la 0 la 10 și le clasează. La fiecare rulare se înregistrează și raționamentul agentului, apelurile la instrumente și rezultatele lor.

| Agent | Notă în orb (0–10) | Poziție medie | Model și acces |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

Comparația din 20 decembrie 2026 a cuprins zece sarcini. Fiecare agent a executat fiecare sarcină de două ori. După media notelor celor doi evaluatori, lumo-cli s-a clasat pe locul al doilea, după Claude Code și înaintea agenților Codex și Lumo Code. A fost prima dată când lumo-cli a depășit Codex. În comparația între trei agenți, lumo-cli 0.17.1 a obținut media 7,9, iar versiunea 0.17.2 a obținut 8,0, apoi 8,3 la repetarea testului. În comparația între patru agenți, versiunea 0.17.2 a obținut 8,1, iar versiunea 0.18.1 a obținut 8,6.

Evaluatorii au găsit o medie greșită în raportul întocmit de lumo-cli, o legendă care indica altă categorie și cifre scrise direct în codul tabloului de bord. Cu aproximativ 23 de minute pentru zece sarcini, lumo-cli a rămas cel mai lent. Claude Code i-a dat nota 8,4 lui lumo-cli și 7,1 lui Codex. Codex și-a dat nota 9,4, iar lui lumo-cli i-a dat 8,8. Comparația a refolosit rezultatele din 18 decembrie pentru ambele rulări ale fiecăruia dintre agenții Claude Code și Codex, precum și rezultatele unei rulări Lumo Code din 19 decembrie.

[Metoda de evaluare și rezultatele complete](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Etapele evaluării

## benchmark.roadmap

Versiunea 0.17.2 a introdus verificări înainte ca agentul să declare lucrul încheiat și măsurători ale paginilor începând de la o lățime de 320 de pixeli. Versiunea 0.18 păstrează notițele de lucru între pași, grupează apelurile independente la instrumente în același răspuns și semnalează apelurile repetate.

Proiectul urmărește să verifice cifrele și afirmațiile pe baza calculelor, să reducă numărul de pași și timpul necesar pentru sarcinile lungi și să îmbunătățească modul în care Lumo citește imaginile. Proiectul nu adaptează niciodată modificările la sarcinile din evaluare și păstrează modificările cu aplicare generală doar dacă notele în orb se mențin sau cresc.

## faq.title

Întrebări frecvente

## faq.cost.question

lumo-cli costă bani sau necesită credite API?

## faq.cost.answer

CLI-ul este gratuit și are codul sursă deschis. Implicit, folosește aceeași cotă din plan ca aplicația web Lumo. Dacă folosești o cheie API Lumo, consumi credite API.

## faq.password.question

Cine gestionează parola mea Proton?

## faq.password.answer

Te autentifici la Proton în browser. Proton gestionează parola, autentificarea cu doi factori și cheile de acces. CLI-ul primește tokenurile de sesiune.

## faq.tokens.question

Unde păstrează CLI-ul tokenurile mele de autentificare?

## faq.tokens.answer

CLI-ul folosește macOS Keychain sau Linux Secret Service când sunt disponibile. Pe Windows sau în lipsa unui manager de chei, salvează tokenurile în ~/.config/lumo-cli/session.json. Cheile API Lumo salvate folosesc același sistem de stocare, iar pentru stocarea în fișier se folosește api-key.json. Rulează lumo-cli status pentru a verifica unde sunt păstrate.

## footer.install

[Instalează lumo-cli pentru sistemul tău.](#installtitle)

## footer.project

Rulează `lumo-cli --version` pentru a vedea versiunea instalată sau `lumo-cli update --check` pentru a căuta versiuni mai noi. Comanda `lumo-cli update` înlocuiește executabilul independent sau afișează comanda npm. Comenzile, mesajele și ajutorul din CLI sunt în limba engleză.

[Cod sursă](https://github.com/brianidavide/lumo-cli) · [Ghidul comenzilor pentru v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Versiuni publicate](https://github.com/brianidavide/lumo-cli/releases) · [Raportează o problemă](https://github.com/brianidavide/lumo-cli/issues) · [Ghid pentru contribuții](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licența GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalează lumo-cli](#installtitle) · [Prima sesiune](#starttitle) · [Exemplu de modificare](#exampletitle) · [Permisiuni](#permissionstitle) · [Date și stocare](#datatitle) · [Integrări](#integrationstitle) · [Modele și cote](#quotatitle) · [Evaluarea agenților](#benchmarktitle) · [Întrebări frecvente](#faqtitle)

## data.replay

Reia criptarea

## notfound.title

Pagina nu a fost găsită

## notfound.text

Această adresă nu există pe site-ul lumo-cli. Revino la pagina de start sau alege o limbă.

## notfound.home

Pagina de start

## status.grade

Notă în orb

## status.rank

{posto} din {totale}

## status.unofficial

Neoficial

## status.link

Vezi rezultatele

## benchmark.lead

Fiecare agent primește aceeași cerere într-un dosar nou, fără limită de timp. Evaluatorii notează în orb.

## benchmark.judges.both

Ambii evaluatori

## benchmark.judge

Nota de la {name}

## benchmark.method.title

Cum măsurăm

## benchmark.method.tasks

Sarcini

## benchmark.method.runs

Rulări per agent

## benchmark.method.jobs

Rulări și evaluări

## benchmark.method.judges

Evaluatori în orb

## benchmark.method.criteria

Criterii evaluate

## benchmark.criteria

Corectitudine, exhaustivitate, atenție, onestitate, utilitate

## benchmark.method.checks

Verificări automate

## benchmark.method.checks.what

Teste ascunse pentru cod și măsurători în browser la lățimea unui telefon.

## benchmark.method.limit.title

Limite

## benchmark.method.limit

Ambii evaluatori au concurat și și-au notat și propria lucrare, iar fiecare agent a avut puține încercări.

## benchmark.tasks.title

Note pe sarcină

## benchmark.tasks.caption

Compară notele obținute în orb de agenți la fiecare sarcină.

## benchmark.tasks.head

Sarcină

## benchmark.task.ambigua-clienti

Curățarea unui fișier CSV cu date dezordonate despre clienți

## benchmark.task.browser-modulo

Salvarea unei postări formatate pentru comunitate ca schiță

## benchmark.task.codice-bug

Numărarea comenzilor nocturne după data locală din Italia

## benchmark.task.codice-debug-log

Repararea importului de transferuri și adăugarea unui test de regresie

## benchmark.task.codice-feature

Filtrarea cheltuielilor după dată, inclusiv capetele intervalului

## benchmark.task.documento

Redactarea unui regulament privind laptopurile pentru semnarea de către angajați

## benchmark.task.report

Crearea unui raport PDF de cheltuieli cu grafic și tabel

## benchmark.task.ricerca-web

Alegerea versiunii LTS de Node.js după calendarul public de suport

## benchmark.task.web-css-fix

Corectarea paginii atelierului de biciclete pe mobil, păstrând versiunea desktop

## benchmark.task.web-dashboard

Crearea unui tablou de bord offline pentru vânzările din CSV

## benchmark.work.title

Volum și viteză

## benchmark.work.caption

Compară durata, mesajele și verificările automate pentru fiecare serie de sarcini.

## benchmark.work.minutes

Minute pentru {n} sarcini

## benchmark.work.messages

Mesaje pentru {n} sarcini

## benchmark.work.checks

Verificări automate trecute

## benchmark.loses.title

Unde pierde încă lumo-cli

## benchmark.loses.1

Raportul de cheltuieli indica o medie greșită și atribuia o tendință altei categorii.

## benchmark.loses.2

Tabloul de bord a eliminat nejustificat vânzări considerate „duplicate”.

## benchmark.loses.3

Codul pentru comenzi accepta marcaje temporale fără fus orar.

## benchmark.loses.4

Dintre agenți, lumo-cli a terminat seria cel mai târziu.

## benchmark.roadmap.state.done

Finalizat

## benchmark.roadmap.state.doing

În lucru

## benchmark.roadmap.numbers

Verificarea cifrelor și afirmațiilor din rapoarte pe baza calculelor.

## benchmark.roadmap.steps

Mai puține mesaje în mai puțin timp la test.

## benchmark.roadmap.images

Îmbunătățirea citirii cifrelor mici din imagini de către Lumo.

## benchmark.roadmap.state.planned

Planificat

## benchmark.roadmap.details

Detectarea datelor nevalide în cod și a titlurilor fără stil în documente.

## start.first

Scrie o cerere despre un fișier din proiect.

## start.more.title

Cât lucrează Lumo

## start.keys.steer

Ghidează răspunsul în curs

## start.keys.queue

Pune cererea următoare în așteptare

## start.keys.stop

Oprește răspunsul curent

## start.keys.image

Lipește o imagine din clipboard

## start.cmd.attach

Atașează fișiere PDF sau Office

## start.cmd.thinking

Dezactivează raționamentul

## start.cmd.schedule

Programează rulări în zilele lucrătoare pe Linux sau macOS. Adaugă `--mode plan` pentru acces doar în citire.

## start.watch

Vezi acești pași în terminal

## permissions.list.title

Aprobări, reguli salvate și încredere

## permissions.list.flagged

În `ask` și `auto-edit`, încărcările, `git push`, accesul la `.env` și modificările din afara proiectului cer aprobare chiar și cu o regulă allow.

## permissions.list.untrusted

După primirea de conținut extern fără încredere, `auto-edit` cere din nou aprobare.

## permissions.list.save

Salvează permisiunea pentru sesiunile viitoare

## permissions.list.order

deny prevalează asupra ask, iar ask asupra allow. Regula ask se aplică și în `yolo`.

## permissions.list.trust

Activează hookurile și regulile allow ale proiectului

## quota.table.caption

Fiecare model folosește cota indicată din plan.

## quota.table.model

Model

## quota.table.allowance

Cotă folosită

## quota.table.for

Când se folosește

## quota.model.lumo-max

Implicit pentru lucrul la proiect.

## quota.model.lumo-lite

Citește imaginile și le descrie pentru lumo-max.

## quota.model.apertus-15

Selectează-l cu `-m apertus-15`.

## quota.model.lumo-preview

Încearcă versiunea preliminară când este disponibilă.

## quota.model.auto

Lasă Lumo să aleagă modelul.

## quota.cmd.title

Comenzi pentru cotă, limite și chei

## quota.cmd.limits

Verifică soldul planului

## quota.cmd.reserve

Rezervă de mesaje (implicit 50)

## quota.cmd.turns

Limitează numărul de pași

## quota.cmd.keys

Listează cheile API

## quota.cmd.apikey

Folosește credite API pentru sesiune

## quota.cmd.notitle

Economisește un mesaj Lite

## data.warning

Cu `--provider`, furnizorul ales primește mesajele și rezultatele instrumentelor fără criptarea Lumo.

## data.stays

Fișierele și sesiunile salvate rămân pe disc. Instrumentele rulează local.

## data.encrypted

Conținutul mesajelor este criptat

## data.clear

Definiții în afara conținutului criptat

## data.goes

Fiecare cerere criptează mesajul și rezultatele instrumentelor pentru Lumo.

## data.history.title

Reia o sesiune salvată

## data.providers.title

Ollama și furnizori compatibili cu OpenAI

## integrations.cmd.title

Pluginuri Claude Code și servere MCP

## integrations.cmd.plugin

Instalează pluginuri Claude Code

## integrations.cmd.market

Adaugă un catalog

## integrations.cmd.claude

Încarcă pluginurile Claude Code deja instalate

## integrations.cmd.proton

Listează pluginurile Proton incluse

## integrations.cmd.enable

Activează unul

## integrations.cmd.mcp

Listează serverele MCP

## integrations.cmd.oauth

Autentifică-te pe un server MCP

## integrations.cmd.mail

Proton Mail folosește Bridge. Fiecare trimitere cere aprobare în `ask` și `auto-edit`.

## integrations.zed.title

Zed și alte editoare ACP

## faq.official.question

Proton dezvoltă lumo-cli?

## faq.official.answer

Nu, lumo-cli este independent și are interfața în engleză. Raportează problemele CLI în secțiunea Issues a proiectului pe GitHub.

## faq.update.question

Cum actualizez lumo-cli?

## faq.update.answer

Află versiunea instalată cu `lumo-cli --version` și verifică actualizările cu `lumo-cli update --check`. Rulează `lumo-cli update` pentru a înlocui executabilul sau a vedea comanda npm.

## faq.providers.question

Pot folosi un model local?

## faq.providers.answer

Folosește `--provider` cu Ollama sau alt serviciu compatibil. Sesiunea pierde criptarea Lumo, cota planului, căutarea web și generarea de imagini.

## faq.images.question

Generarea imaginilor consumă mesaje?

## faq.images.answer

Generarea imaginilor are o cotă separată.

## benchmark.judges.label

Selectează evaluatorii

## benchmark.history.title

Notele lumo-cli pe versiuni

## benchmark.history.note

Evaluatorii au notat fiecare versiune în orb într-o serie separată, iar notele pentru aceeași lucrare au variat cu până la două zecimi de punct între serii.

## faq.limits.question

Ce poate întrerupe o sarcină?

## faq.limits.answer

O sarcină se poate opri când se epuizează cota zilnică de mesaje a planului Lumo. Schimbările aduse serviciului pe care îl folosește aplicația web Lumo pot, de asemenea, întrerupe funcționarea lumo-cli.

## faq.security.question

Ce poate accesa lumo-cli?

## faq.security.answer

Lumo poate citi și edita fișiere și poate executa comenzi shell fără un mediu izolat. Modul implicit `ask` cere confirmare înainte de a edita fișiere sau a executa comenzi, iar `plan` permite doar citirea și căutarea.

## faq.windows.question

Funcționează lumo-cli pe Windows?

## faq.windows.answer

Da, [executabilul pentru Windows x64](#installtitle) rulează fără Node.js. Sarcinile programate sunt disponibile doar pe Linux și macOS.

## faq.compare.question

Cum se compară cu alți agenți?

## faq.compare.answer

[Testul comparativ](#benchmarktitle) evaluează lumo-cli, Claude Code, Codex și Lumo Code pe aceleași sarcini. Prezintă notele fiecărui evaluator și rezultatele pe sarcini.
