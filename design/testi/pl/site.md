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

Aby zainstalować program bez Node.js, należy [pobrać archiwum v0.12.0 dla swojego systemu](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| System | Końcówka nazwy archiwum |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Podczas odpowiedzi klawisz Enter wysyła poprawkę, gdy bieżące narzędzie zakończy pracę. Jeśli odpowiedź już się zakończyła, poprawka staje się kolejnym poleceniem dla Lumo. Alt+Enter dodaje tekst do kolejki na następną odpowiedź. Esc zatrzymuje bieżącą odpowiedź.

Ctrl+V dołącza obraz ze schowka (w systemie Linux wymaga `wl-paste` lub `xclip`). Długi wklejony tekst wyświetla się w postaci zwiniętej, ale do Lumo trafia w całości. Tytuł terminala wskazuje aktywność. Domyślnie po odpowiedzi trwającej ponad dziesięć sekund rozlega się sygnał dźwiękowy.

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

Lumo przeszukuje internet za pośrednictwem firmy Proton. Lokalne żądania `fetch_url` mogą łączyć się z localhost. W przypadku adresów prywatnych wymagają zgody.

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
| `yolo` | Uruchamia zwykłe narzędzia bez pytania. |
| `plan` | Czyta i wyszukuje. |

## permissions.try

Po wybraniu trybu można ponownie wypróbować te same sześć wywołań narzędzi.

## permissions.web

Dodaj treść z internetu do tej sesji.

## permissions.guards

Nawet w trybie `yolo` operacje oznaczone przez program wymagają zgody. Należą do nich m.in. wysyłanie plików, `git push`, polecenia administratora, dostęp do danych uwierzytelniających lub plików `.env` oraz edycja poza projektem. Gdy program nie może zapytać o zgodę, odmawia wykonania takich operacji. Te mechanizmy nie izolują powłoki.

Gdy do sesji trafi niezaufana treść z zewnątrz, w trybach `auto-edit` i `yolo` program pyta o zgodę przed dalszą edycją i wykonywaniem poleceń. Z plików zewnętrznych i wyników MCP usuwa niewidoczne znaki sterujące.

## permissions.rules

Przy zwykłym pytaniu o zgodę klawisz `s` zapisuje w `.lumo/settings.local.json` regułę zezwalającą na daną czynność w kolejnych sesjach. W regułach uprawnień Claude Code `deny` ma pierwszeństwo przed `ask`, a `ask` przed `allow`. Reguła zezwalająca nie znosi wymogu zatwierdzenia oznaczonej operacji.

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

Domyślnie program zapisuje rozmowy jako niezaszyfrowane pliki JSON w `~/.config/lumo-cli/sessions/`. Nie synchronizuje ich z aplikacją internetową. Opcja `--no-save` przy uruchomieniu wyłącza zapis rozmowy. Do nadania sesji nazwy służy `-n` lub `/rename`. Opcja `-c` wznawia ostatnią sesję w tym katalogu, a `-r <session-id>` sesję o podanym identyfikatorze.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Domyślnym formatem eksportu jest Markdown. Lumo może przeszukiwać i odczytywać wcześniejsze sesje z tego katalogu. Narzędzie `remember` zapisuje notatki projektu w `./LUMO.md` zgodnie ze zwykłymi uprawnieniami do edycji.

## integrations.title

Integracja z Claude Code, Proton Mail i edytorami

## integrations.claude

lumo-cli odczytuje formaty Claude Code używane przez hooki, serwery MCP, podagentów, polecenia zaczynające się od ukośnika, uprawnienia i wtyczki. Wczytuje również Agent Skills. Opcja `--claude-plugins` pozwala używać wtyczek włączonych w Claude Code.

W 15 dołączonych wtyczkach Proton znajduje się 68 umiejętności z aplikacji Lumo. Początkowo wszystkie wtyczki są wyłączone. Polecenie `lumo-cli proton-plugins` wyświetla ich listę, a `lumo-cli proton-plugins enable engineering` włącza jedną z nich.

Polecenie `lumo-cli mcp list` wyświetla serwery, a `lumo-cli mcp login <name>` umożliwia uwierzytelnienie przez OAuth w przeglądarce. Gdy serwery udostępniają wiele narzędzi, Lumo może je wyszukiwać i włączać w miarę potrzeb.

## integrations.mail

Po uruchomieniu `lumo-cli mcp add proton-mail` program poprosi o nazwę użytkownika i hasło z Proton Mail Bridge. Bridge odszyfrowuje pocztę na tym komputerze. Lumo może wyświetlać listę wiadomości, przeszukiwać je i czytać. Program traktuje pocztę jako treść zewnętrzną. Wysłanie wiadomości zawsze wymaga zgody, nawet w trybie `yolo`.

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

Domyślny model to `lumo-max`. Przy korzystaniu z planu wiersz stanu podaje osobno liczbę wiadomości pozostałych dla Max i Lite. Modele `lumo-lite`, `apertus-15`, `lumo-preview` i opcja `auto` korzystają z limitu Lite. Dostępność Preview może się zmieniać. Do analizy nowych obrazów służy Lite. Generowanie obrazów ma osobny limit.

## quota.apikey

Po zalogowaniu w ramach planu polecenie `lumo-cli keys` wyświetla klucze i daty ich wygaśnięcia. Polecenie `lumo-cli keys create "laptop"` wyświetla nowy klucz tylko raz, a `lumo-cli keys delete laptop` go usuwa. Aby przejść z domyślnego rozliczenia w ramach planu na kredyty API, należy zapisać klucz poleceniem `lumo-cli login --with-api-key` i wybrać go za pomocą `lumo-cli --auth api-key`.

## quota.rounds

W ramach planu każda runda zużywa jedną wiadomość. Dotyczy to również każdego kroku podagenta. Automatyczne nadanie tytułu kosztuje jedną wiadomość Lite. Opcja `--no-title` wyłącza nadawanie tytułów. Polecenie `/limits` pokazuje, ile wiadomości pozostało w planie.

Wiersz stanu pokazuje wykorzystanie kontekstu. Domyślnie przy 85% program usuwa stare wyniki narzędzi bez zużywania wiadomości. W razie potrzeby streszcza wcześniejszą część rozmowy kosztem jednej wiadomości z planu. Podczas sesji narzędzie `read_output` pozwala odczytać pominięte fragmenty długich wyników.

## quota.try

Ponów żądanie

## quota.limits

Projekt ostrzega, że korzystanie z usługi w zakresie znacznie przekraczającym typowe użycie może zostać uznane za nadmierne. Zmiany w usłudze mogą przerwać działanie programu. [Plan rozwoju projektu](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Osoby korzystające z planu mogą ocenić ostatnią odpowiedź poleceniem `/feedback up` lub `/feedback down`. Proton otrzymuje treść polecenia i odpowiedź tylko za zgodą użytkownika. Po włączeniu `/sign on` zwykłe polecenie `git commit` dodaje Lumo jako współautora.

## benchmark.title

Porównanie modeli

## benchmark.caption

Test porównuje wyniki, liczbę wiadomości i średni czas wykonania dla sześciu konfiguracji i pięciu zadań.

## benchmark.results

12 grudnia 2026 r. zespół projektu automatycznie ocenił wykonanie pięciu zadań w skali od 0 do 1. W każdej konfiguracji zadanie programistyczne wykonano raz, z limitem 20 wiadomości, a każde z pozostałych zadań dwukrotnie. Mała próba ogranicza możliwość porównywania wyników.

| Konfiguracja | Wyszukiwanie informacji | Redakcja | Pisanie | Programowanie | Ocena | Średni wynik | Łączna liczba wiadomości | Średni czas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max z rozumowaniem | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite z rozumowaniem | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Zadania testowe, wyniki i ograniczenia (po włosku)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Instalacja lumo-cli](#installtitle) · [Pierwsza sesja](#starttitle) · [Przykład edycji](#exampletitle) · [Uprawnienia](#permissionstitle) · [Przechowywanie danych](#datatitle) · [Integracje](#integrationstitle) · [Modele i limity](#quotatitle) · [Porównanie modeli](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Powtórz szyfrowanie

## notfound.title

Nie znaleziono strony

## notfound.text

W witrynie lumo-cli nie ma strony o tym adresie. Można wrócić na stronę główną lub wybrać język.

## notfound.home

Wróć na stronę główną
