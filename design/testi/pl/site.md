## hero.title

lumo-cli, nieoficjalny agent terminalowy dla Proton Lumo

## hero.lead

lumo-cli to niezależny projekt niezwiązany z firmą Proton. Plan Lumo lub klucz API Lumo pozwala czytać i edytować pliki projektu, przeszukiwać kod i wykonywać polecenia. Ten przewodnik dotyczy wersji v0.12.0.

## hero.install

[Instalacja w systemie Linux, macOS lub Windows](#installtitle)

## a11y.skip

Przejdź do treści

## nav.label

Sekcje strony

## nav.menu

Sekcje

## nav.sections

[Pierwsza sesja](#starttitle) · [Uprawnienia](#permissionstitle) · [Przechowywanie danych](#datatitle) · [FAQ](#faqtitle)

## nav.language

Język strony

## nav.current

Polski

## lang.unavailable

Tłumaczenie w przygotowaniu

## copy.button

Kopiuj do schowka

## copy.done

Skopiowano do schowka

## copy.failed

Nie udało się skopiować tekstu. Proszę go zaznaczyć i skopiować ręcznie.

## install.title

Instalacja lumo-cli

## install.tabs

npm · Archiwum · Kod źródłowy

## install.npm

Do instalacji opublikowanego pakietu npm potrzebny jest Node.js w wersji 22 lub nowszej.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Aby zainstalować program bez Node.js, należy [pobrać archiwum v0.12.0 dla swojego systemu](https://github.com/brianidavide/lumo-cli/releases/latest).

| System | Końcówka nazwy archiwum |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Po rozpakowaniu archiwum należy umieścić `lumo-cli` (w systemie Windows: `lumo-cli.exe`) w katalogu wskazanym przez PATH. Jeśli macOS blokuje pierwsze uruchomienie, należy wykonać poniższe polecenie w katalogu z plikiem wykonywalnym.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Tę wersję można zbudować ze źródeł za pomocą Node.js w wersji 22 lub nowszej.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Logowanie i rozpoczęcie sesji w projekcie

## start.login

Logowanie należy rozpocząć w katalogu projektu.

```sh
lumo-cli login
```

Odsyłacz można otworzyć na dowolnym urządzeniu. Po zalogowaniu należy wrócić do terminala. Jeśli po dziesięciu minutach upłynie czas oczekiwania, trzeba ponownie wykonać polecenie.

## start.run

Najpierw należy sprawdzić dostępne modele, a przy korzystaniu z planu Lumo także liczbę pozostałych wiadomości. Następnie można rozpocząć sesję.

```sh
lumo-cli status
lumo-cli
```

Podczas pracy Lumo można wpisać wiadomość. Po naciśnięciu Enter Lumo uwzględni ją w następnym kroku, gdy używane narzędzie zakończy pracę. Jeśli odpowiedź skończy się wcześniej, wiadomość stanie się kolejnym poleceniem dla Lumo. Alt+Enter dodaje ją do kolejki na następną odpowiedź. Esc zatrzymuje bieżącą odpowiedź.

Terminal wyświetla tabele i bloki kodu w formacie Markdown. Ctrl+V dołącza obraz ze schowka (w systemie Linux wymaga `wl-paste` lub `xclip`). Długi wklejony tekst wyświetla się w postaci zwiniętej, ale do Lumo trafia w całości. Tytuł terminala wskazuje aktywność. Domyślnie po odpowiedzi trwającej ponad dziesięć sekund rozlega się sygnał dźwiękowy.

## example.title

Przykład zatwierdzania zmiany w pliku

## example.edit

Załóżmy, że plik `README.md` zawiera tylko `# Setup`. W trybie `ask` należy wpisać poniższe polecenie dla Lumo.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Program pokazuje zmianę i prosi o zgodę.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Klawisz y zatwierdza zmianę, a n ją odrzuca. Można też zmieniać tryby, aby sprawdzić, kiedy program pyta o zgodę.

## demo.keys

Klawisze zatwierdzania zmian

## demo.replay

Powtórz edycję

## demo.mode

| Bieżący tryb | Etykieta przycisku |
| --- | --- |
| ask | Przełącz z ask na auto-edit |
| auto-edit | Przełącz z auto-edit na yolo |
| yolo | Przełącz z yolo na plan |
| plan | Przełącz z plan na ask |

## work.files

Pliki PDF lub dokumenty biurowe (DOCX, ODT, XLSX, ODS lub RTF) można dołączyć za pomocą `@path`. Program wyodrębnia z nich tekst i może czytać kilka plików jednocześnie. W jednym wywołaniu może wprowadzić kilka zmian w tym samym pliku. Zapisuje dokumenty w formatach Markdown i Word, a na życzenie także w PDF. Slajdy zapisuje w formacie PowerPoint, a wygenerowane obrazy w katalogu `./lumo-images/`.

Przy pracy nad tekstem można poprosić Lumo o przeczytanie dwóch wersji roboczych, porównanie zawartych w nich twierdzeń i zapisanie podsumowania. Przy zbieraniu materiałów Lumo może przeszukiwać internet za pośrednictwem firmy Proton. Lokalne żądania `fetch_url` mogą docierać do localhost i prywatnych adresów sieciowych.

Tryb rozumowania jest domyślnie włączony dla każdego żądania. Można go wyłączyć poleceniem `/thinking`. Przy pracy w kilku krokach Lumo wyświetla w terminalu listę zadań (`todo_write`). Długotrwałe polecenia, na przykład budowanie projektu, mogą działać w tle. Zakończenie programu zatrzymuje zadania w tle.

## work.schedules

W systemie Linux lub macOS poniższe polecenie wykonane w katalogu projektu zleca aktualizację TODO.md o godz. 9.00 od poniedziałku do piątku.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Zadania korzystają z planu Lumo. Uruchamia je crontab, a w systemie Linux zastępczo może to robić timer użytkownika systemd. Domyślny tryb `auto-edit` zezwala na zmiany w projekcie. Do pracy w trybie tylko do odczytu służy `--mode plan`. Bez nadzoru program odmawia wykonania poleceń powłoki, operacji sieciowych narzędzi i wszystkich czynności wymagających zgody.

## permissions.title

Co Lumo może zmienić

## permissions.modes

Podczas sesji można zmienić tryb za pomocą Shift+Tab lub `/mode`.

| Tryb | Narzędzia lokalne |
| --- | --- |
| `ask` (domyślny) | Czyta pliki. Pyta o zgodę przed edycją i wykonaniem polecenia powłoki. |
| `auto-edit` | Wprowadza zwykłe zmiany. Pyta o zgodę przed wykonaniem polecenia powłoki. |
| `yolo` | Pomija wbudowane pytania o zgodę i oznacza ryzykowne działania w wynikach. |
| `plan` | Czyta i wyszukuje. |

## permissions.try

Po wybraniu trybu można ponownie wypróbować te same sześć wywołań narzędzi.

## permissions.web

Dodaj treść z internetu do tej sesji.

## permissions.guards

W trybach `ask` i `auto-edit` oznaczone operacje wymagają zgody nawet przy regule `allow`. Należą do nich m.in. wysyłanie plików, żądania do adresów prywatnych, `git push`, polecenia administratora, dostęp do danych uwierzytelniających lub plików `.env` oraz edycja poza projektem. Gdy nie ma kto zatwierdzić operacji, program odmawia jej wykonania. Te mechanizmy nie izolują powłoki.

Gdy do sesji trafi niezaufana treść z zewnątrz, w trybie `auto-edit` program pyta o zgodę przed kolejnymi działaniami. Z plików zewnętrznych i wyników MCP usuwa niewidoczne znaki sterujące.

## permissions.rules

Przy zwykłym pytaniu o zgodę klawisz `s` zapisuje w `.lumo/settings.local.json` regułę zezwalającą na daną czynność w kolejnych sesjach. W regułach uprawnień Claude Code `deny` ma pierwszeństwo przed `ask`, a `ask` przed `allow`. Jawna reguła `ask` lub hook mogą wymagać zgody nawet w trybie `yolo`.

## permissions.trust

Polecenie `lumo-cli trust` wykonane w katalogu projektu włącza jego hooki i reguły allow. Reguły ask i deny projektu obowiązują już wcześniej.

## data.title

Co trafia do Lumo, a co zostaje na dysku

## data.machine

Na tym komputerze

## data.lumo

Wysyłane do Lumo

## data.network

W sesji Lumo narzędzia do obsługi plików i powłoki działają lokalnie i odsyłają wyniki do Lumo. Przy każdym żądaniu czatu program szyfruje treść wiadomości nowym kluczem AES-GCM, a sam klucz szyfruje dla Lumo.

Definicje narzędzi, w tym definicje MCP, są przesyłane poza zaszyfrowaną treścią. Nie należy umieszczać w nich poufnych danych. Hooki i serwery MCP mogą łączyć się z innymi usługami. [Opis protokołu (po włosku)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Po użyciu `--provider` wybrana usługa zgodna z OpenAI otrzymuje wiadomości i wyniki narzędzi w formacie JSON bez szyfrowania wiadomości przez Lumo. Poniższe polecenia wyświetlają listę modeli Ollama i rozpoczynają sesję.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Własne usługi definiuje się w `~/.config/lumo-cli/providers.json`. Lokalne narzędzia wymagają modelu obsługującego wywołania narzędzi. U innego dostawcy nie są dostępne limity planu Lumo, wyszukiwanie w internecie, generowanie obrazów ani wznawianie zadań.

## data.history

Domyślnie po każdym kroku program zapisuje sesję w postaci niezaszyfrowanego pliku JSON w `~/.config/lumo-cli/sessions/`. Po awarii opcja `-r <session-id>` wznawia sesję od ostatniego zapisanego kroku. Jeśli połączenie z Lumo zostanie przerwane, program przez około dwie minuty ponawia próbę wykonania kroku. Klawisz Esc przerywa oczekiwanie.

Program nie synchronizuje sesji z aplikacją internetową. Opcja `--no-save` przy uruchomieniu wyłącza zapis rozmowy. Do nadania sesji nazwy służy `-n` lub `/rename`. Opcja `-c` wznawia ostatnią sesję w tym katalogu.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Domyślnym formatem eksportu jest Markdown. Lumo może przeszukiwać i odczytywać wcześniejsze sesje z tego katalogu. Na początku sesji wczytuje z `~/.config/lumo-cli/projects/<project>/memory/` zapisane decyzje i preferencje dotyczące projektu. Można je wyświetlić poleceniem `/memory`.

Lumo wczytuje wspólne instrukcje z plików `LUMO.md` (lub `CLAUDE.md`) oraz `AGENTS.md` w kolejnych katalogach od głównego katalogu repozytorium po katalog roboczy. Polecenie `/init` tworzy pierwszy plik `LUMO.md`.

## integrations.title

Integracja z Claude Code, Proton Mail i edytorami

## integrations.claude

lumo-cli odczytuje formaty Claude Code używane przez hooki, serwery MCP, podagentów, polecenia zaczynające się od ukośnika, uprawnienia i wtyczki. Wczytuje również Agent Skills. Wtyczki zainstalowane w Claude Code pozostają wyłączone w lumo-cli, dopóki nie włączy się ich opcją `--claude-plugins` lub ustawieniem `claudePlugins`.

Wtyczkę można zainstalować bezpośrednio poleceniem `lumo-cli plugin add owner/repo`. Aby skorzystać z katalogu wtyczek, należy go dodać poleceniem `lumo-cli plugin marketplace add owner/repo`, a następnie zainstalować wtyczkę poleceniem `lumo-cli plugin add name@marketplace`. Domyślnie wtyczki zainstalowane z repozytoriów Git aktualizują się raz dziennie przy rozpoczęciu sesji interaktywnej. Opcjonalny plik manifestu `.lumo-plugin/plugin.json` zawiera ustawienia dla lumo-cli.

W 15 dołączonych wtyczkach Proton znajduje się 68 umiejętności z aplikacji Lumo. Początkowo wszystkie wtyczki są wyłączone. Polecenie `lumo-cli proton-plugins` wyświetla ich listę, a `lumo-cli proton-plugins enable engineering` włącza jedną z nich.

Polecenie `lumo-cli mcp list` wyświetla serwery, a `lumo-cli mcp login <name>` umożliwia uwierzytelnienie przez OAuth w przeglądarce. Gdy serwery udostępniają wiele narzędzi, Lumo może je wyszukiwać i włączać w miarę potrzeb.

## integrations.mail

Po uruchomieniu `lumo-cli mcp add proton-mail` program poprosi o nazwę użytkownika i hasło z Proton Mail Bridge. Bridge odszyfrowuje pocztę na tym komputerze. Lumo może wyświetlać listę wiadomości, przeszukiwać je i czytać. Program traktuje pocztę jako treść zewnętrzną. W trybach `ask` i `auto-edit` program pyta o zgodę przed każdym wysłaniem wiadomości. W trybie `yolo` pomija to pytanie.

## integrations.zed

Zed i inne edytory obsługujące Agent Client Protocol (ACP) uruchamiają `lumo-cli --acp` i komunikują się przez standardowe wejście i wyjście. Po jednorazowym zalogowaniu w terminalu należy dodać wpis Lumo do pliku `settings.json` edytora Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programy korzystające z formatu Claude Code, w którym kolejne obiekty JSON są rozdzielone znakiem nowego wiersza, mogą uruchamiać lumo-cli z poniższymi opcjami.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Przykład konfiguracji Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modele, limity i kredyty API

## quota.models

Domyślny model to `lumo-max`. Przy korzystaniu z planu wiersz stanu podaje osobno liczbę wiadomości pozostałych dla Max i Lite. Modele `lumo-lite`, `apertus-15`, `lumo-preview` i opcja `auto` korzystają z limitu Lite. Dostępność Preview może się zmieniać. Lite opisuje nowe obrazy dla modelu Max. Każdy krok z nowymi obrazami kosztuje jedną wiadomość Lite. Generowanie obrazów ma osobny limit.

## quota.apikey

Po zalogowaniu w ramach planu polecenie `lumo-cli keys` wyświetla klucze i daty ich wygaśnięcia. Polecenie `lumo-cli keys create "laptop"` wyświetla nowy klucz tylko raz, a `lumo-cli keys delete laptop` go usuwa. Aby przejść z domyślnego rozliczenia w ramach planu na kredyty API, należy zapisać klucz poleceniem `lumo-cli keys add` i wybrać go za pomocą `lumo-cli --auth api-key`. Podczas wpisywania klucz pozostaje niewidoczny. Można go również przekazać przez potok. Polecenie `lumo-cli keys forget` usuwa zapisany klucz z tego komputera.

Przy korzystaniu z klucza wiersz stanu pokazuje liczbę kredytów API zużytych w sesji. Po zalogowaniu również w ramach planu pokazuje dostępne saldo lub zużycie w danym miesiącu, zależnie od danych udostępnionych przez Proton. Miesięczne zużycie można sprawdzić poleceniem `lumo-cli status`.

## quota.rounds

W ramach planu każda runda zużywa jedną wiadomość. Dotyczy to również każdego kroku podagenta. Automatyczne nadanie tytułu kosztuje jedną wiadomość Lite. Opcja `--no-title` wyłącza nadawanie tytułów. Polecenie `/limits` pokazuje, ile wiadomości pozostało w planie.

Lumo korzysta z narzędzi, aż będzie w stanie odpowiedzieć. Domyślnie liczba kroków jest nieograniczona. Lumo zatrzymuje się przy piątym identycznym wywołaniu z tym samym wynikiem. Zatrzymuje się również, gdy liczba pozostałych wiadomości w planie spadnie do poziomu rezerwy (domyślnie 50) lub poniżej. W sesji interaktywnej pyta wtedy, czy kontynuować. Opcja `--quota-reserve <n>` ustawia rezerwę, a `--max-turns <n>` ogranicza liczbę kroków.

Lumo kontynuuje odpowiedzi przerwane z powodu limitu długości. Wiersz stanu pokazuje wykorzystanie kontekstu z uwzględnieniem obrazów. Domyślnie przy 85% program usuwa stare obrazy i wyniki narzędzi bez zużywania wiadomości. W razie potrzeby streszcza wcześniejszą część rozmowy kosztem jednej wiadomości z planu, zachowując polecenie użytkownika i ostatnie kroki. Jeśli krok nadal przekracza rozmiar okna kontekstu, program zwalnia miejsce i ponawia próbę. Podczas sesji narzędzie `read_output` pozwala odczytać pominięte fragmenty długich wyników.

## quota.try

Ponów żądanie

## quota.limits

Projekt ostrzega, że korzystanie z usługi w zakresie znacznie przekraczającym typowe użycie może zostać uznane za nadmierne. Zmiany w usłudze mogą przerwać działanie programu. [Plan rozwoju projektu](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Osoby korzystające z planu mogą ocenić ostatnią odpowiedź poleceniem `/feedback up` lub `/feedback down`. Proton otrzymuje treść polecenia i odpowiedź tylko za zgodą użytkownika. Po włączeniu `/sign on` zwykłe polecenie `git commit` dodaje Lumo jako współautora.

## benchmark.title

Porównanie agentów

## benchmark.caption

Tabela porównuje średnie oceny anonimowych prac i średnie miejsca czterech agentów w dziesięciu zadaniach. Podaje też modele i sposoby dostępu.

## benchmark.results

Każdy agent otrzymuje to samo polecenie i te same pliki w nowym folderze, bez ograniczeń czasu ani liczby kroków. Automatyczne kontrole zależą od zadania. Obejmują m.in. uruchamianie ukrytych testów i pomiary stron przy szerokości ekranu telefonu. Claude Code i Codex osobno przeglądają anonimowe prace w losowej kolejności. Każdy z nich przyznaje oceny od 0 do 10 i ustala kolejność prac. Z każdego przebiegu pozostaje też zapis rozumowania agenta, wywołań narzędzi i ich wyników.

| Agent | Ocena anonimowej pracy (0–10) | Średnie miejsce | Model i sposób dostępu |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

W porównaniu z 20 grudnia 2026 r. każdy agent dwukrotnie wykonał każde z dziesięciu zadań. Według średniej ocen obu sędziów lumo-cli zajął drugie miejsce, za Claude Code, a przed Codex i Lumo Code. Po raz pierwszy wyprzedził Codex. W porównaniu trzech agentów lumo-cli 0.17.1 uzyskał średnio 7,9, a wersja 0.17.2 uzyskała 8,0 i po powtórzeniu 8,3. W porównaniu czterech agentów wersja 0.17.2 uzyskała 8,1, a wersja 0.18.1 uzyskała 8,6.

W pracach lumo-cli sędziowie znaleźli błędnie obliczoną średnią w raporcie, podpis wskazujący niewłaściwą kategorię oraz liczby wpisane na stałe w kodzie pulpitu. Wykonanie dziesięciu zadań zajmowało lumo-cli około 23 minut. Nadal był najwolniejszy. Claude Code przyznał lumo-cli ocenę 8,4, a agentowi Codex 7,1. Codex przyznał sobie 9,4, a lumo-cli 8,8. W porównaniu ponownie wykorzystano po dwa przebiegi Claude Code i Codex z 18 grudnia oraz jeden przebieg Lumo Code z 19 grudnia.

[Pełny opis metody i wyniki porównania](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Plan dalszych prac

## benchmark.roadmap

Od wersji 0.17.2 agent sprawdza wyniki przed zgłoszeniem ukończenia pracy i mierzy strony od szerokości 320 pikseli. Wersja 0.18 zachowuje notatki robocze między krokami, grupuje niezależne wywołania narzędzi w jednej odpowiedzi i ostrzega o powtarzających się wywołaniach.

Zespół planuje sprawdzać zgodność liczb i stwierdzeń z wynikami obliczeń, zmniejszyć liczbę kroków i skrócić czas wykonywania długich zadań oraz poprawić odczyt obrazów przez Lumo. Zespół nigdy nie dostosowuje zmian do zadań testowych. Zachowuje zmiany o ogólnym zastosowaniu tylko wtedy, gdy oceny anonimowych prac utrzymują się lub rosną.

## faq.title

Najczęściej zadawane pytania

## faq.cost.question

Czy lumo-cli jest płatny lub wymaga kredytów API?

## faq.cost.answer

Program jest bezpłatny i ma otwarty kod źródłowy. Domyślnie dzieli limit wiadomości z aplikacją internetową Lumo w ramach tego samego planu. Praca z kluczem API Lumo jest rozliczana w kredytach API.

## faq.password.question

Kto obsługuje moje hasło do konta Proton?

## faq.password.answer

Logowanie do konta Proton odbywa się w przeglądarce. Proton obsługuje hasło, uwierzytelnianie dwuskładnikowe i klucze dostępu. Program otrzymuje tokeny sesji.

## faq.tokens.question

Gdzie program przechowuje moje tokeny logowania?

## faq.tokens.answer

Program korzysta z macOS Keychain lub Linux Secret Service, o ile dana usługa jest dostępna. W systemie Windows lub przy braku pęku kluczy zapisuje tokeny w ~/.config/lumo-cli/session.json. Klucz API Lumo trafia do tego samego magazynu. Przy zapisie do pliku klucz trafia do api-key.json. Polecenie lumo-cli status wskazuje używany magazyn.

## footer.install

[Instalacja lumo-cli w wybranym systemie.](#installtitle)

## footer.project

Polecenie `lumo-cli --version` podaje zainstalowaną wersję, a `lumo-cli update --check` sprawdza dostępność nowszych wydań. Polecenie `lumo-cli update` zastępuje samodzielny plik wykonywalny lub wyświetla polecenie npm. Polecenia, komunikaty i pomoc programu są w języku angielskim.

[Kod źródłowy](https://github.com/brianidavide/lumo-cli) · [Opis poleceń v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Wydania](https://github.com/brianidavide/lumo-cli/releases) · [Zgłoś problem](https://github.com/brianidavide/lumo-cli/issues) · [Jak włączyć się w projekt](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licencja GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalacja lumo-cli](#installtitle) · [Pierwsza sesja](#starttitle) · [Przykład edycji](#exampletitle) · [Uprawnienia](#permissionstitle) · [Przechowywanie danych](#datatitle) · [Integracje](#integrationstitle) · [Modele i limity](#quotatitle) · [Porównanie agentów](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Powtórz szyfrowanie

## notfound.title

Nie znaleziono strony

## notfound.text

W witrynie lumo-cli nie ma strony o tym adresie. Można wrócić na stronę główną lub wybrać język.

## notfound.home

Wróć na stronę główną

## status.grade

Ocena anonimowa

## status.rank

{posto} z {totale}

## status.unofficial

Nieoficjalny

## status.link

Zobacz wyniki

## benchmark.lead

Każdy agent dostaje to samo polecenie w nowym folderze, bez limitu czasu. Sędziowie oceniają anonimowe prace.

## benchmark.judges.both

Obaj sędziowie

## benchmark.judge

Ocena od {name}

## benchmark.method.title

Jak mierzymy

## benchmark.method.tasks

Zadania

## benchmark.method.runs

Przebiegi na agenta

## benchmark.method.jobs

Prace i oceny

## benchmark.method.judges

Sędziowie

## benchmark.method.criteria

Kryteria oceny

## benchmark.criteria

Poprawność, kompletność, staranność, uczciwość, użyteczność

## benchmark.method.checks

Automatyczne kontrole

## benchmark.method.checks.what

Ukryte testy sprawdzają kod. Przeglądarka mierzy strony przy szerokości ekranu telefonu.

## benchmark.method.limit.title

Ograniczenia

## benchmark.method.limit

Obaj sędziowie również rywalizowali i ocenili także własną pracę, a każdy agent miał niewiele prób.

## benchmark.tasks.title

Oceny według zadań

## benchmark.tasks.caption

Porównanie ocen anonimowych prac agentów w poszczególnych zadaniach.

## benchmark.tasks.head

Zadanie

## benchmark.task.ambigua-clienti

Uporządkować plik CSV z nieczytelnymi danymi klientów

## benchmark.task.browser-modulo

Zapisać sformatowany wpis dla społeczności jako szkic

## benchmark.task.codice-bug

Liczyć nocne zamówienia według daty lokalnej we Włoszech

## benchmark.task.codice-debug-log

Naprawić import przelewów i dodać test regresyjny

## benchmark.task.codice-feature

Dodać do poleceń wydatków filtr dat uwzględniający granice przedziału

## benchmark.task.documento

Napisać regulamin użytkowania laptopów do podpisu przez pracowników

## benchmark.task.report

Przygotować raport wydatków w PDF z wykresem i tabelą

## benchmark.task.ricerca-web

Wybrać wydanie Node.js LTS według opublikowanych terminów wsparcia

## benchmark.task.web-css-fix

Poprawić mobilny układ strony serwisu rowerowego, zachowując widok komputerowy

## benchmark.task.web-dashboard

Zbudować panel sprzedaży offline na podstawie pliku CSV

## benchmark.work.title

Praca i szybkość

## benchmark.work.caption

Porównanie czasu, wiadomości i automatycznych kontroli w każdej serii zadań.

## benchmark.work.minutes

Minuty na {n} zadań

## benchmark.work.messages

Wiadomości na {n} zadań

## benchmark.work.checks

Zaliczone automatyczne kontrole

## benchmark.loses.title

Gdzie lumo-cli nadal przegrywa

## benchmark.loses.1

Raport wydatków podał błędną średnią i przypisał trend niewłaściwej kategorii.

## benchmark.loses.2

Panel bez polecenia usunął „zduplikowane” wiersze sprzedaży.

## benchmark.loses.3

Kod obsługi zamówień przyjmował znaczniki czasu bez strefy czasowej.

## benchmark.loses.4

W całej serii lumo-cli potrzebował najwięcej czasu.

## benchmark.roadmap.state.done

Ukończone

## benchmark.roadmap.state.doing

W toku

## benchmark.roadmap.numbers

Sprawdzać liczby i twierdzenia w raportach na podstawie obliczeń.

## benchmark.roadmap.steps

Mniej wiadomości i krótszy czas wykonania w teście.

## benchmark.roadmap.images

Ułatwić Lumo odczyt drobnych cyfr na obrazach.

## benchmark.roadmap.state.planned

Planowane

## benchmark.roadmap.details

Wykrywać nieprawidłowe daty w kodzie i brak stylów nagłówków w dokumentach.

## start.first

Proszę wpisać polecenie dotyczące pliku w projekcie.

## start.more.title

Podczas pracy Lumo

## start.keys.steer

Ukierunkowanie bieżącej odpowiedzi

## start.keys.queue

Kolejkowanie następnego polecenia

## start.keys.stop

Zatrzymanie odpowiedzi

## start.keys.image

Wklejenie obrazu ze schowka

## start.cmd.attach

Dołączenie plików PDF lub Office

## start.cmd.thinking

Wyłączenie rozumowania

## start.cmd.schedule

Uruchamianie w dni robocze na Linuksie lub macOS. Opcja `--mode plan` zapewnia tryb tylko do odczytu.

## start.watch

Zobacz przebieg w terminalu

## permissions.list.title

Zgody, zapisane reguły i zaufanie

## permissions.list.flagged

W trybach `ask` i `auto-edit` wysyłanie danych, `git push`, dostęp do `.env` i edycja poza projektem wymagają zgody nawet przy regule allow.

## permissions.list.untrusted

Po otrzymaniu niezaufanej treści `auto-edit` wymaga zgody na kolejne działania.

## permissions.list.save

Zapis zgody na kolejne sesje

## permissions.list.order

Deny ma pierwszeństwo przed ask, a ask przed allow. Reguła ask obowiązuje też w `yolo`.

## permissions.list.trust

Włączenie hooków projektu i reguł allow

## quota.table.caption

Każdy model korzysta ze wskazanego limitu planu.

## quota.table.model

Model

## quota.table.allowance

Wykorzystywany limit

## quota.table.for

Kiedy używać

## quota.model.lumo-max

Domyślny do pracy nad projektem.

## quota.model.lumo-lite

Odczytuje obrazy i opisuje je dla lumo-max.

## quota.model.apertus-15

Wybór przez `-m apertus-15`.

## quota.model.lumo-preview

Wersja zapoznawcza, gdy jest dostępna.

## quota.model.auto

Lumo sam wybiera model.

## quota.cmd.title

Polecenia dotyczące limitów, kwot i kluczy

## quota.cmd.limits

Sprawdzenie salda planu

## quota.cmd.reserve

Rezerwa wiadomości (domyślnie 50)

## quota.cmd.turns

Ograniczenie liczby kroków

## quota.cmd.keys

Lista kluczy API

## quota.cmd.apikey

Rozliczenie sesji kredytami API

## quota.cmd.notitle

Oszczędność jednej wiadomości Lite

## data.warning

Z opcją `--provider` wybrany dostawca otrzymuje wiadomości i wyniki narzędzi bez szyfrowania Lumo.

## data.stays

Pliki i zapisane sesje pozostają na dysku. Narzędzia działają lokalnie.

## data.encrypted

Zaszyfrowana treść wiadomości

## data.clear

Definicje poza szyfrowaną treścią

## data.goes

Każde żądanie szyfruje wiadomość i wyniki narzędzi dla Lumo.

## data.history.title

Wznowienie zapisanej sesji

## data.providers.title

Ollama, dostawcy zgodni z OpenAI

## integrations.cmd.title

Wtyczki Claude Code i serwery MCP

## integrations.cmd.plugin

Instalacja wtyczek Claude Code

## integrations.cmd.market

Dodanie katalogu wtyczek

## integrations.cmd.claude

Wczytanie zainstalowanych wtyczek Claude Code

## integrations.cmd.proton

Lista dołączonych wtyczek Proton

## integrations.cmd.enable

Włączenie wtyczki

## integrations.cmd.mcp

Lista serwerów MCP

## integrations.cmd.oauth

Logowanie do serwera MCP

## integrations.cmd.mail

Proton Mail korzysta z Bridge. W trybach `ask` i `auto-edit` każda wysyłka wymaga zgody.

## integrations.zed.title

Zed i inne edytory ACP

## faq.official.question

Czy Proton tworzy lumo-cli?

## faq.official.answer

Nie, lumo-cli jest niezależnym projektem z angielskim interfejsem. Problemy z CLI można zgłaszać w repozytorium projektu na GitHubie.

## faq.update.question

Jak zaktualizować lumo-cli?

## faq.update.answer

Polecenie `lumo-cli --version` podaje zainstalowaną wersję, a `lumo-cli update --check` sprawdza dostępne wydania. Polecenie `lumo-cli update` zastępuje plik wykonywalny lub wyświetla polecenie npm.

## faq.providers.question

Czy można użyć lokalnego modelu?

## faq.providers.answer

Opcja `--provider` pozwala użyć Ollamy lub innej zgodnej usługi. Sesja działa bez szyfrowania Lumo, limitu planu, wyszukiwania w sieci i generowania obrazów.

## faq.images.question

Czy obrazy zużywają limit wiadomości?

## faq.images.answer

Generowanie obrazów ma osobny limit.

## benchmark.judges.label

Wybór sędziów testu

## benchmark.history.title

Oceny lumo-cli według wersji

## benchmark.history.note

Sędziowie oceniali każdą wersję w ciemno w osobnej serii, a oceny tej samej pracy różniły się między seriami nawet o dwie dziesiąte punktu.

## faq.limits.question

Co może przerwać zadanie?

## faq.limits.answer

Zadanie może się zatrzymać po wyczerpaniu dziennego limitu wiadomości w planie Lumo. Zmiany w usłudze, z której korzysta aplikacja internetowa Lumo, również mogą przerwać działanie lumo-cli.

## faq.security.question

Do czego lumo-cli ma dostęp?

## faq.security.answer

Lumo może czytać i edytować pliki oraz wykonywać polecenia powłoki bez izolacji w piaskownicy. Domyślny tryb `ask` pyta o zgodę przed edycją plików i wykonaniem poleceń, a tryb `plan` pozwala tylko na odczyt i wyszukiwanie.

## faq.windows.question

Czy lumo-cli działa w systemie Windows?

## faq.windows.answer

Tak, [plik wykonywalny dla Windows x64](#installtitle) działa bez Node.js. Zadania zaplanowane są dostępne tylko w systemach Linux i macOS.

## faq.compare.question

Jak wypada lumo-cli na tle konkurencji?

## faq.compare.answer

[Test porównawczy](#benchmarktitle) zestawia lumo-cli z Claude Code, Codex i Lumo Code na tych samych zadaniach. Podaje oceny każdego sędziego i wyniki poszczególnych zadań.
