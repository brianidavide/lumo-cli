# A magyar fordítás ellenőrzése a v0.12.0 kiadáshoz

A magyar szöveg a `design/testi/en/` végleges angol fájljai alapján készült. Az öt kiegészítő blokk forrása a `design/testi/blocchi-nuovi.md`.

| Ellenőrzés | Eredmény |
| --- | --- |
| Oldalszerkezet | 70 kitöltött blokk az eredeti sorrendben. Minden azonosító egyszer szerepel. |
| Kód és terminálkimenet | Mind a 12 kódblokk és a szövegbe ágyazott 73 kódrészlet egyezik az eredetivel. |
| Hivatkozások | Az oldal 26 és a `llms.txt` 11 hivatkozásának célja egyezik a forrással. |
| Navigáció | A teljes menü 9 elemet tartalmaz. A rövid menü 4 elemének felirata és hivatkozása a teljes menüben is ugyanaz. |
| Gyakori kérdések | Mindhárom kérdés és válasz szó szerint egyezik a `site.md`, a `FAQPage` és a `llms.txt` szövegében. |
| Mérések | Az összehasonlítás mind a 6 sorának számai egyeznek az eredetivel. |
| Metaadatok | A címek egyenként 54 karakteresek. A keresési leírás 147, az Open Graph- és Twitter-leírás egyenként 155, az alkalmazás leírása 149 karakter. |
| Strukturált adatok | A kulcsok, mezőtípusok, verzió, rendszerek, licenc, ár, pénznem és hivatkozások megfelelnek a forrásnak. |

A `controlli.py` az angol és az olasz nyelvet támogatja. A magyar mondatszerkezetet, hangnemet és jelentést kézi összeolvasással ellenőriztem. Külön figyeltem a levélküldés jóváhagyására, az alügynökök lépésenkénti üzenetfogyasztására és arra, hogy pontosan mely adatokra terjed ki a titkosítás.

A Markdown-címsorok, táblázatok, kódrészletek és hivatkozási címek kihagyásával az oldal 1600, az index 301 szóból áll. A számok és a hivatkozások feliratai szerepelnek a számlálásban.

## Hangnem és szóhasználat

Az útmutató magázó alakokat használ, például „futtassa” és „válasszon”. A gombokon rövid műveletnevek szerepelnek. A „csomag” a szolgáltatás igénybevételének módja, a „keret” a felhasználható mennyiség. A `plan` a program egyik jogosultsági módjának neve. A fordítás a „kulcstár” szót használja a tároló általános megnevezésére, a konkrét szolgáltatások neve változatlan.

## Szabadabban fordított kifejezések

A „ring the bell” megfelelője „hangjelzés”. A hosszú beillesztésnél az „összecsukva látszik” azt írja le, mit lát az olvasó a képernyőn. A mondat azt is közli, hogy Lumo a teljes szöveget megkapja. Az ütemezési példában a „weekdays” fordítása „hétfőtől péntekig”, a parancsban megadott napok szerint.

Nyitott kérdés nem maradt.

## Aggiornamento v0.16.1

A tíz frissített blokk mindkét parancspéldája és mind a 63 szövegközi kódrészlet egyezik az angol eredetivel. Mindhárom kérdés és válasz szó szerint azonos az oldalon, a `FAQPage` adataiban és a `llms.txt` fájlban. Ellenőriztem a fájl mind a 12 hivatkozásának célját, köztük a bővítmények útmutatójára mutató új hivatkozást.

A keresési cím 54, a keresési leírás 147, az alkalmazás leírása 154 karakteres. A `controlli.py` a magyar nyelvet nem támogatja. Az angol eredetivel összevetve ellenőriztem a magázó alakokat és azt, hogy az egyes módokban mikor kér jóváhagyást a program.

A „fall to or below the reserve” fordításában a „legfeljebb annyi üzenet marad, amennyi a tartalék” kifejezés azt is jelzi, hogy a program már a tartalék elérésekor megáll.

## Aggiornamento v0.18 (benchmark)

A hét érintett blokkot és a `llms.txt` módosított sorát összevetettem az angol szöveggel. Mind a négy ügynök neve, mind a nyolc pontszám és helyezés egyezik az eredetivel. A táblázat tizedesvesszőt használ. A „Modell és hozzáférés” oszlop négy cellája angol maradt, mert a webhely összeállításakor a program ellenőrzi a pontos szövegüket. Az API-kulcsról szóló rész hét parancsa egyezik a forrással.

A magázó forma megmaradt. A „vakteszt” itt azt jelenti, hogy az értékelők nem látják, melyik ügynök készítette az egyes munkákat. A `controlli.py` a magyar nyelvet nem támogatja. Kézzel ellenőriztem, milyen feltétellel láthatók a kreditek, milyen sorrendben futottak a mérések, és mely változtatások szerepelnek még csak a tervekben. Nyitott kérdés nem maradt.

## Aggiornamento 20/12 (benchmark 0.18)

A két blokk bekezdéseinek sorrendje és a README-hivatkozás célja egyezik az angol eredetivel. A táblázat négy ügynökneve, verziószáma és a hozzáférés leírása is egyezik a forrással. A nyolc pontszám és helyezés tizedesvesszővel szerepel.

A `controlli.py` a magyar nyelvet nem támogatja. Kézzel ellenőriztem az értékelők pontszámait és a korábbi futások dátumát. A „közvetlenül a kódba kerültek” az irányítópultba beírt számokra utal. Az ütemterv külön bekezdésben ismerteti a további terveket. Nyitott kérdés nem maradt.

## Aggiornamento 21/12 (sito nuovo)

A 105 blokkban megmaradt a magázó forma és a „vakteszt” elnevezés. Az angol szöveggel összevetve ellenőriztem a tíz feladat nevét, a jóváhagyási feltételeket, a titkosítás hatókörét és az API-kreditek elkülönítését a csomagkerettől. A parancsokat és a változókat a segédprogram is ellenőrizte. A `controlli.py` nem támogatja a magyar nyelvet.

Az új blokkok együttes terjedelme 611 szó.
