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
