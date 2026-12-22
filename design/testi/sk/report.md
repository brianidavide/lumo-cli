# Kontrola slovenského prekladu pre v0.12.0

Preklad vychádza z konečného anglického znenia v `design/testi/en/`. Posledných päť blokov pochádza z `design/testi/blocchi-nuovi.md`. Podmienky naplánovaných úloh, schvaľovania pošty, účtovania správ a šifrovania som porovnal s anglickou príručkou a jej zadaním.

## Výsledky kontrol

| Kontrola | Výsledok |
| --- | --- |
| Bloky stránky | 70 neprázdnych blokov s rovnakými jedinečnými identifikátormi a v rovnakom poradí |
| Príklady a kód | 12 blokov kódu a 73 úsekov kódu v riadku bez zmeny |
| Ciele odkazov | Všetkých 26 odkazov stránky a 11 odkazov indexu má rovnaký cieľ ako v origináli |
| Doplnkové bloky | Všetkých 9 položiek ponuky má 1 až 3 slová. Štyri spoločné položky sa zhodujú s krátkou navigáciou. Tlačidlá a texty pre chybu 404 spĺňajú zadané dĺžky. |
| Časté otázky | Všetky 3 otázky aj odpovede sa presne zhodujú v `site.md`, `FAQPage` aj `llms.txt` |
| Porovnávací test | Zhoda všetkých hodnôt v 6 riadkoch výsledkov |
| Metaúdaje | Rovnaké kľúče a štruktúra JSON, zachované technické údaje a cena |
| Titulky a opisy v znakoch | Vyhľadávanie 56/131, Open Graph 56/148, Twitter 56/148 |
| Ďalšie texty v znakoch | Alternatívny text obrázka 56, opis aplikácie 149 |

Stránka má 1 490 slov po vynechaní identifikátorov, kódu, cieľov odkazov a tabuliek. Index má 318 slov vrátane nadpisov a častých otázok, bez cieľov odkazov. Počet zahŕňa aj čísla. Pre slovenčinu nástroj `controlli.py` nemá jazykové pravidlá. Gramatiku, dĺžku viet, terminológiu a vecnú zhodu som preto skontroloval ručne.

## Jazykové rozhodnutia

Návod používa vykanie a na tlačidlách neurčitok. Výraz „plan“ v súvislosti s účtovaním prekladám ako „plán Lumo“. Toto označenie zahŕňa aj plány bez poplatku. Rovnomenný režim oprávnení zostáva `plan`. Pre „session“ používam „relácia“ a pre „passkey“ výraz „prístupový kľúč“. Vzorové zadanie, výstup terminálu a ovládacie klávesy zodpovedajú anglickému rozhraniu programu.

„Long pastes fold onscreen“ opisujem ako zbalenie dlhého vloženého textu iba na obrazovke. „Ring the bell“ prekladám ako zvukový signál. „Weekdays“ v príklade plánovania znamená pondelok až piatok podľa príkazu crontab.

Pri kontrole nevznikli ďalšie vecné otázky. Preklad nepridáva nové tvrdenia o produkte.

## Aktualizácia v0.16.1

Aktualizácia sa týka 10 zo 70 blokov v súbore `site.md` podľa zmien v anglickom texte. S originálom sa v týchto blokoch zhoduje všetkých 63 úsekov kódu v riadku aj oba bloky kódu.

Všetkých 26 odkazov na stránke a 12 odkazov v súbore `llms.txt` má rovnaké ciele ako v anglickom origináli. Pribudol odkaz na príručku k pluginom. Všetky 3 časté otázky aj odpovede sa v troch súboroch zhodujú slovo za slovom. Titulok pre vyhľadávače má 56 znakov, opis 131 a opis v `SoftwareApplication` 155.

Nástroj `controlli.py` má jazykové pravidlá iba pre angličtinu a taliančinu. Slovenský text prešiel ručnou kontrolou a v pokynoch používa vykanie.

Výraz *marketplace* označuje v návode na inštaláciu „katalóg“. Formulácia „pri ďalšom kroku zohľadní vašu správu“ vystihuje, kedy sa po stlačení Enter prejaví zmena zadania.

Pri kontrole nezostali otvorené otázky.

## Aggiornamento v0.18 (benchmark)

Skontrolovaných bolo sedem blokov stránky vrátane dvoch nových blokov o pláne testov a jeden riadok v `llms.txt`. Všetky štyri riadky tabuľky sa v číslach zhodujú s anglickým zdrojom. Hodnoty v stĺpci „Model a prístup“ zostávajú v angličtine, pretože ich pri zostavení stránky nástroj porovnáva doslovne. Desatinné čísla používajú čiarku.

Návod zachováva vykanie. Výraz „blind grade“ prekladám ako „hodnotenie naslepo“. Štruktúra odsekov, odkazy a úseky kódu v siedmich blokoch zodpovedajú originálu. Nástroj `controlli.py` nemá pravidlá pre slovenčinu, text preto prešiel ručnou kontrolou. Otvorené otázky: 0.

## Aggiornamento 20/12 (benchmark 0.18)

Oba bloky prešli ručnou jazykovou kontrolou, pretože nástroj `controlli.py` nepodporuje slovenčinu. Všetky štyri riadky tabuľky, poradie odsekov aj cieľ odkazu na README zodpovedajú anglickému textu. Hodnotenia a priemerné poradie majú desatinnú čiarku. Výraz „čísla zapísané priamo v kóde“ opisuje, ako sa hodnoty dostali do prehľadu.

## Aggiornamento 21/12 (sito nuovo)

Návod zachováva vykanie a termín „hodnotenie naslepo“. Pri ručnej kontrole sa overili zadania úloh, poradie pravidiel pri schvaľovaní a rozdiel medzi kvótou plánu a kreditmi API.

105/105 · Overené bolo poradie, príkazy, šablóny a dĺžka podľa počtu slov. Jazyková kontrola bola ručná, controlli.py slovenčinu nepodporuje.
