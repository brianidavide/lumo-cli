# Kontrola českého překladu pro v0.12.0

Překlad vychází z konečného anglického znění v `design/testi/en/`. Posledních pět bloků pochází z `design/testi/blocchi-nuovi.md`. Podmínky plánovaných úloh, schvalování pošty, účtování zpráv a šifrování jsem porovnal s anglickou příručkou a jejím zadáním.

## Výsledky kontrol

| Kontrola | Výsledek |
| --- | --- |
| Bloky stránky | 70 neprázdných bloků se stejnými jedinečnými identifikátory a ve stejném pořadí |
| Příklady a kód | 12 bloků kódu a 73 úseků kódu v řádku beze změny |
| Cíle odkazů | Všech 26 odkazů stránky a 11 odkazů indexu má stejný cíl jako v originálu |
| Doplňkové bloky | Všech 9 položek nabídky má 1 až 3 slova. Čtyři společné položky se shodují s krátkou navigací. Tlačítka a texty pro chybu 404 splňují zadané délky. |
| Časté dotazy | Všechny 3 otázky i odpovědi se přesně shodují v `site.md`, `FAQPage` i `llms.txt` |
| Srovnávací test | Shoda všech hodnot v 6 řádcích výsledků |
| Metadata | Stejné klíče a struktura JSON, zachovány technické údaje a cena |
| Titulky a popisy ve znacích | Vyhledávání 56/133, Open Graph 56/146, Twitter 56/146 |
| Další texty ve znacích | Alternativní text obrázku 56, popis aplikace 152 |

Stránka má 1 479 slov po vynechání identifikátorů, kódu, cílů odkazů a tabulek. Index má 312 slov včetně nadpisů a častých dotazů, bez cílů odkazů. Počet zahrnuje i čísla. Pro češtinu nástroj `controlli.py` nemá jazyková pravidla. Gramatiku, délku vět, terminologii a věcnou shodu jsem proto zkontroloval ručně.

## Jazyková rozhodnutí

Návod čtenáři vyká, tlačítka používají infinitiv. Výraz „plan“ v souvislosti s účtováním překládám jako „tarif“. Stejnojmenný režim oprávnění zůstává `plan`. Pro „session“ používám „relace“ a pro „passkey“ výraz „přístupový klíč“. Vzorové zadání, výstup terminálu a ovládací klávesy odpovídají anglickému rozhraní programu.

„Long pastes fold onscreen“ popisuji jako sbalení dlouhého vloženého textu pouze na obrazovce. „Ring the bell“ překládám jako zvukový signál. „Weekdays“ u příkladu plánování znamená pondělí až pátek podle příkazu crontab.

Při kontrole nevznikly další věcné otázky. Překlad nepřidává nová tvrzení o produktu.

## Aggiornamento v0.16.1

Změnilo se 10 ze 70 bloků stránky. Oba příklady příkazů a všech 63 úseků kódu v řádku v těchto blocích odpovídají anglickému znění. V `llms.txt` se změnily dva řádky a přibyl odkaz na příručku k pluginům. Cíle i pořadí všech 12 odkazů odpovídají anglické předloze. V JSON se změnil pouze popis aplikace. Titulek pro vyhledávání má 56 znaků a meta popis 133. Všechny tři otázky i odpovědi se na všech třech místech doslova shodují.

`controlli.py` nemá pravidla pro češtinu. U všech deseti bloků jsem ručně zkontroloval větnou stavbu, stručnost, terminologii a věcnou shodu. „Enter steers the current reply“ překládám jako „Stisknutím Enter upřesníte zadání pro aktuální odpověď“. Kdy se zpráva uplatní, uvádí následující věta. „Marketplace“ překládám jako „tržiště“. Žádné otázky nezůstaly otevřené.

## Aggiornamento v0.18 (benchmark)

Pět původních bloků se změnilo a dva bloky o dalším vývoji přibyly. V sedmi blocích odpovídá anglické předloze všech devět úseků kódu v řádku, deset cílů odkazů a členění na odstavce. U všech čtyř agentů byly ověřeny obě číselné hodnoty i údaje o modelu a přístupu. V `llms.txt` byl nahrazen jeden řádek s odkazem na výsledky v README.

Nástroj `controlli.py` nemá pravidla pro češtinu. Text prošel ruční jazykovou a věcnou kontrolou. Návod čtenáři vyká. Výraz „blind grade“ překládám jako „známka naslepo“. Desetinné hodnoty mají českou čárku. Žádné otevřené otázky.

## Aggiornamento 20/12 (benchmark 0.18)

Oba bloky byly porovnány s anglickou předlohou. Výsledky mají čtyři odstavce a tabulku se čtyřmi řádky pro agenty, plán dalšího vývoje má dva odstavce. Kontrola zahrnovala všech osm číselných hodnot v tabulce i cíl odkazu na README. Text zachovává dosavadní věcný tón a výrazy „známka naslepo“ a „průměrné umístění“. Jazyková kontrola proběhla ručně, protože `controlli.py` nemá pravidla pro češtinu.

## Aggiornamento 21/12 (sito nuovo)

Návod zachovává vykání a používá termín „známka naslepo“. Ruční kontrola zahrnovala zadání úloh, potvrzování v jednotlivých režimech a rozdíl mezi limitem tarifu a kredity API.

105/105 · Ověřeno pořadí, příkazy, šablony a délka podle počtu slov. Jazyková kontrola byla ruční, controlli.py češtinu nepodporuje.
