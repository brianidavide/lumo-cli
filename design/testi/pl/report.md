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
