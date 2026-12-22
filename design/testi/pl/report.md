# Kontrola polskiego tłumaczenia dla v0.12.0

Podstawą tłumaczenia są angielskie pliki w `design/testi/en/`. Pięć dodatkowych bloków pochodzi z `design/testi/blocchi-nuovi.md`.

| Zakres kontroli | Wynik |
| --- | --- |
| Struktura strony | 70 niepustych bloków w kolejności źródłowej. Każdy identyfikator występuje raz. |
| Kod i terminal | 12 bloków kodu i 73 fragmenty wplecione w tekst zgodne z oryginałem. |
| Odsyłacze | 26 na stronie i 11 w `llms.txt`. Wszystkie prowadzą pod te same adresy co w źródle. |
| Nawigacja | Menu rozszerzone ma 9 pozycji. Cztery wspólne pozycje mają te same etykiety i odsyłacze w obu menu. |
| FAQ | 3 pytania i 3 odpowiedzi. Każda para jest identyczna w `site.md`, `FAQPage` i `llms.txt`. |
| Wyniki testu modeli | Wszystkie wartości liczbowe w 6 wierszach zgodne z oryginałem. |
| Metadane | Tytuły mają po 57 znaków. Opis w wyszukiwarce ma 155 znaków, w Open Graph i na Twitterze po 151, a w danych aplikacji 152. |
| Dane strukturalne | Zachowane klucze i typy pól, wersja, systemy, licencja, cena, waluta oraz adresy. |

`controlli.py` obsługuje włoski i angielski. Polską składnię, rejestr i zgodność znaczenia sprawdzono podczas lektury porównawczej. Szczególnej uwagi wymagały zgoda na wysłanie poczty, koszt kroku podagenta i granica szyfrowania wiadomości.

Po pominięciu nagłówków Markdown, tabel, kodu i adresów odsyłaczy strona liczy 1536 słów, a indeks 309. Liczby i etykiety odsyłaczy są wliczone.

## Rejestr i terminologia

Instrukcje mają formę bezosobową lub grzecznościową. Przyciski używają krótkich, zwyczajowych poleceń, takich jak „Kopiuj do schowka”. „Plan Lumo” określa sposób korzystania z usługi, a „tryb `plan`” dotyczy uprawnień. „Klucz dostępu” odpowiada angielskiemu „passkey”, zaś „token sesji” oznacza dane, które po zalogowaniu otrzymuje program.

## Swobodniejsze sformułowania

„Long pastes fold onscreen” opisuje zwinięcie tekstu na ekranie. Drugą część zdania zachowano, aby było jasne, że do Lumo trafia cały tekst. „Ring the bell” oddaje „sygnał dźwiękowy”. W przykładzie harmonogramu „weekdays” oznacza „od poniedziałku do piątku”, zgodnie z przytoczonym poleceniem.

Brak otwartych pytań.

## Aggiornamento v0.16.1

Na stronie zmieniono 10 z 70 bloków. W tych dziesięciu blokach 2 bloki poleceń i 63 fragmenty kodu wplecione w tekst są zgodne z angielskim źródłem. Sprawdzono adresy 26 odsyłaczy na stronie i 12 w indeksie. Wszystkie 3 pytania FAQ i odpowiedzi mają identyczną treść w trzech plikach.

W `seo.json` zmienił się wyłącznie opis `SoftwareApplication` (155 znaków). W `llms.txt` zmieniono dwa akapity i dodano odsyłacz do poradnika dotyczącego wtyczek. Krótki opis wymienia trzy zastosowania, czynności agenta oraz obie metody dostępu.

„Steers the current reply” oddano przez „Lumo uwzględni ją w następnym kroku”, a „marketplace” przez „katalog wtyczek”. `controlli.py` nie obsługuje polskiego. Przy lekturze porównawczej wszystkich dziesięciu bloków sprawdzono m.in. wymagania dotyczące zgody i koszt kroku z nowymi obrazami. Brak otwartych pytań.

## Aggiornamento v0.18 (benchmark)

Sprawdzono siedem bloków względem angielskiego źródła, w tym dwa nowe bloki o planie dalszych prac. Zweryfikowano cztery wiersze tabeli, osiem wartości liczbowych oraz nazwy agentów, wersje, modele i sposoby dostępu. Etykieta w menu odpowiada tytułowi sekcji. Odsyłacze w wynikach i w zmienionym wierszu `llms.txt` prowadzą do tej samej sekcji README.

„Blind grade” oddano przez „ocena anonimowej pracy”, a „average rank” przez „średnie miejsce”. Zastosowano przecinki dziesiętne w ocenach i miejscach. W instrukcjach dotyczących klucza zachowano formy bezosobowe i sprawdzono zapis poleceń. `controlli.py` nie obsługuje polskiego, dlatego tekst sprawdzono ręcznie. Brak otwartych pytań.

## Aggiornamento 20/12 (benchmark 0.18)

Dwa zmienione bloki porównano ręcznie z angielskim źródłem. Sprawdzono cztery wiersze tabeli, osiem wartości liczbowych i oceny przyznane przez każdego z sędziów. Zachowano przecinki dziesiętne i dotychczasowe nazwy modeli. „Wpisane na stałe w kodzie pulpitu” oddaje znaczenie „hardcoded dashboard figures”. `controlli.py` nie obsługuje polskiego. Brak otwartych pytań.

## Aggiornamento 21/12 (sito nuovo)

Zachowano bezosobową formę etykiet. „Anonimowe prace” wskazują, że oceniający nie znają autora. Ręcznie sprawdzono opisy zadań, zasady zatwierdzania i rozróżnienie limitu planu od kredytów API.

105/105 · Sprawdzono kolejność, polecenia, zmienne szablonu i liczbę słów. Tekst sprawdzono językowo ręcznie, ponieważ controlli.py nie obsługuje polskiego.
