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
