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
