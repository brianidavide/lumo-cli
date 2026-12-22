# Vietnes tulkojums latviešu valodā

Tulkojuma avots ir v0.12.0 angļu teksti. Papildus 65 sākotnējiem blokiem iztulkoti pieci bloki no `blocchi-nuovi.md` — izvērstā izvēlne, šifrēšanas atkārtošanas poga un trīs kļūdas lapas teksti.

## Pārbaudes

| Pārbaude | Rezultāts |
| --- | --- |
| Struktūra | 70 dažādi, aizpildīti bloki avota secībā. Visās četrās tabulās saglabāta struktūra, visās sešās testa rezultātu rindās sakrīt skaitļi. |
| Kods un saites | Ar avotu sakrīt 12 koda bloki un 73 koda fragmenti tekstā. Saglabāti 15 iekšējo un 11 ārējo saišu mērķi lapā, kā arī visi 11 saišu mērķi failā `llms.txt`. |
| Izvēlnes un BUJ | Izvērstajā izvēlnē ir deviņas saites. Četrām kopīgajām saitēm abās izvēlnēs ir vienāds teksts. Visi trīs jautājumi un atbildes ir identiski lapā, FAQPage datos un failā `llms.txt`. |
| Metadati | Meklētāja un sociālo tīklu virsrakstos ir 60 rakstzīmes, meklētāja aprakstā 155, abos sociālo tīklu aprakstos 150 un lietotnes aprakstā 151. Saglabātas JSON atslēgas, versija, cena, valūta un tehniskie identifikatori. |

`controlli.py` pārbauda tekstus angļu un itāļu valodā. Latviešu valodai automātiska valodas pārbaude nav pieejama. Visi trīs teksti pārlasīti, salīdzinot tos ar avotu. Īpaši pārbaudīti atļauju izņēmumi, šifrējamie dati un plāna kvotas nošķīrums no API kredītiem.

## Uzruna un terminoloģija

Norādījumos lietota pieklājības daudzskaitļa forma, piemēram, “izvēlieties” un “izpildiet”. Pogu tekstos lietota nenoteiksme. “Sesija” atbilst angļu *session*, “marķieris” apzīmē *token*, bet “atslēga” lietota API un šifrēšanas atslēgām. Režīmu nosaukumi un komandas saglabāti angliski. Kājene norāda, ka arī CLI ziņojumi un palīdzība ir angļu valodā.

Frāze *long pastes fold onscreen* aprakstīta ar to, ko lietotājs redz terminālī un ko saņem Lumo. *Ring the bell* izteikts ar “atskan signāls”. *Archive ending* tulkots kā “arhīva nosaukuma beigas”, jo tabulā dotā nosaukuma daļa ietver arī platformu.

Nekādi jauni apgalvojumi nav pievienoti. Neatrisinātu jautājumu nav.

## Aggiornamento v0.16.1

Ar angļu tekstu salīdzināti visi 10 atjauninātie bloki. Tajos sakrīt abi koda bloki un visi 63 koda fragmenti tekstā. Pārējo 60 bloku teksts un visu 26 lapas saišu adreses ir saglabātas. Failā `llms.txt` mainītas divas rindkopas un pievienota saite uz spraudņu rokasgrāmatu. Visu 12 saišu adreses sakrīt ar angļu avotu. Visi trīs BUJ jautājumi un atbildes ir vārds vārdā vienādi lapā, FAQPage datos un failā `llms.txt`.

Metadatos mainīts vienīgi `SoftwareApplication` apraksts. 154 rakstzīmēs minēti trīs lietojuma veidi, rīku darbības un abi piekļuves veidi – plāns vai API atslēga. Rīks `controlli.py` neatbalsta latviešu valodu, tādēļ atjauninātais teksts pārlasīts un salīdzināts ar avotu.

Frāze *steers the current reply* izteikta ar vārdiem “lai nākamajā solī Lumo ņemtu vērā jūsu ziņu”. Vārds *marketplace* tekstā atveidots kā “spraudņu katalogs”, bet komandās atstāts angliski. Neatrisinātu jautājumu nav.

## Aggiornamento v0.18 (benchmark)

Pārbaudīti septiņi lapas bloki un viena mainītā rinda failā `llms.txt`. Tabulas četru aģentu nosaukumi, versijas, astoņas skaitliskās vērtības un modeļu un piekļuves ieraksti sakrīt ar angļu avotu. Decimāldaļām lietots komats. Sakrīt arī rindkopu skaits, komandu teksts un saišu adreses.

“Aklajā vērtējumā” vērtētājs nezina darba autoru, bet “vidējā vieta” apzīmē iegūto vietu vidējo vērtību. Izvēlnē un sadaļas virsrakstā lietots viens nosaukums “Aģentu salīdzinājums”. Rīks `controlli.py` neatbalsta latviešu valodu, tādēļ teksts pārlasīts un salīdzināts ar avotu. Neatrisinātu jautājumu nav.

## Aggiornamento 20/12 (benchmark 0.18)

Abi atjauninātie bloki pārlasīti un salīdzināti ar angļu tekstu, jo `controlli.py` neatbalsta latviešu valodu. Sakrīt rindkopu skaits, tabulas četras datu rindas, visas astoņas vidējo vērtējumu un vietu vērtības un README saites adrese. Frāze *hardcoded dashboard figures* atveidota, norādot, ka informācijas paneļa skaitļi bija ierakstīti tieši kodā. Neatrisinātu jautājumu nav.

## Aggiornamento 21/12 (sito nuovo)

Norādījumos saglabāta pieklājības daudzskaitļa forma un nosaukums “aklais vērtējums”. Ar angļu avotu salīdzināti visi 105 bloki, arī uzdevumu nosaukumi, apstiprinājumu nosacījumi un plāna kvotas atšķirība no API kredītiem. Komandas un mainīgie pārbaudīti automātiski. `controlli.py` latviešu valodu neatbalsta.

Jaunajos blokos ir 601 vārdi.
