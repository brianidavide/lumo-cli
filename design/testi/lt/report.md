# Svetainės vertimas į lietuvių kalbą

Vertimas parengtas pagal angliškus v0.12.0 tekstus. Prie 65 pradinio puslapio blokų pridėti penki iš `blocchi-nuovi.md` — išskleistas meniu, šifravimo kartojimo mygtukas ir trys klaidos puslapio tekstai.

## Patikros

| Tikrinta | Rezultatas |
| --- | --- |
| Struktūra | Visi 70 blokų turi skirtingus identifikatorius ir pateikti pradine tvarka. Išlaikyta keturių lentelių struktūra. Visų šešių modelių palyginimo eilučių skaičiai sutampa su šaltiniu. |
| Kodas ir nuorodos | Sutampa 12 kodo blokų ir 73 kodo fragmentai tekste. Išlaikyti 15 vidinių ir 11 išorinių puslapio nuorodų bei visų 11 failo `llms.txt` nuorodų adresai. |
| Meniu ir DUK | Išskleistame meniu yra devynios nuorodos. Keturios abiem meniu bendros nuorodos pavadintos vienodai. Visi trys klausimai ir atsakymai puslapyje, FAQPage duomenyse ir faile `llms.txt` sutampa pažodžiui. |
| Metaduomenys | Paieškos ir socialinių tinklų antraštėse yra po 52 ženklus. Paieškos apraše yra 154, abiejuose socialinių tinklų aprašuose po 151, programos apraše 153 ženklai. Išlaikyti JSON raktai, versija, kaina, valiuta ir techniniai identifikatoriai. |

`controlli.py` kalbos patikra skirta anglų ir italų kalboms. Lietuviško teksto šiuo įrankiu patikrinti negalima. Visi trys tekstai perskaityti ir palyginti su šaltiniu. Atskirai tikrintos leidimų išimtys, šifruojamų duomenų apimtis ir apskaitos skirtumas tarp plano žinučių bei API kreditų.

## Kreipinys ir terminai

Instrukcijose vartojamos mandagios daugiskaitos formos „pasirinkite“, „įvykdykite“. Mygtukų pavadinimuose vartojama bendratis. *Session* atitinka „seansas“, *token* – „atpažinimo ženklas“, o *API key* – „API raktas“. Režimų pavadinimai ir komandos palikti anglų kalba. Puslapio apačioje nurodyta, kad CLI komandos, pranešimai ir žinynas pateikiami anglų kalba.

Posakis *long pastes fold onscreen* perteiktas išskiriant du veiksmus – terminalas tekstą parodo suskleistą, o Lumo jį gauna visą. *Ring the bell* išversta „suskamba signalas“. Lentelės antraštė *archive ending* išversta „archyvo pavadinimo pabaiga“, nes nurodytoje pavadinimo dalyje yra ir platforma.

Papildomų teiginių į vertimą neįtraukta. Neišspręstų klausimų nėra.

## Aggiornamento v0.16.1

Su anglišku tekstu palyginti visi 10 atnaujintų blokų. Juose sutampa abu kodo blokai ir visi 63 tekste esantys kodo fragmentai. Likusių 60 blokų tekstas ir visų 26 puslapio nuorodų adresai išliko tokie patys. Faile `llms.txt` pakeistos dvi pastraipos ir pridėta papildinių vadovo nuoroda. Visi 12 nuorodų adresų sutampa su angliškais. Visų trijų DUK klausimų ir atsakymų tekstas sutampa puslapyje, FAQPage duomenyse ir faile `llms.txt`.

Metaduomenyse pakeistas tik `SoftwareApplication` aprašas. 155 ženklų apraše nurodytos trys paskirtys, įrankių veiksmai ir abu prieigos būdai – planas arba API raktas. Kadangi `controlli.py` neturi lietuvių kalbos patikros, atnaujintas tekstas perskaitytas ir palygintas su šaltiniu.

Frazė *steers the current reply* nusako, kada Lumo atsižvelgia į žinutę. Vertime tai išreikšta žodžiais „kad kitame žingsnyje Lumo atsižvelgtų į jūsų žinutę“. Terminas *marketplace* tekste išverstas „papildinių katalogas“, o komandose paliktas angliškai. Neišspręstų klausimų nėra.

## Aggiornamento v0.18 (benchmark)

Patikrinti septyni puslapio blokai ir viena pakeista failo `llms.txt` eilutė. Lentelės keturių agentų pavadinimai, versijos, aštuonios skaitinės reikšmės ir modelių bei prieigos įrašai sutampa su anglišku šaltiniu. Skaičiams vartojamas dešimtainis kablelis. Taip pat sutampa pastraipų skaičius, komandų tekstas ir nuorodų adresai.

„Aklojo vertinimo balas“ nusako balą, skirtą nežinant darbo autoriaus, o „vidutinė vieta“ – vietų vidurkį. Meniu ir skyriaus antraštėje vartojamas tas pats pavadinimas „Agentų palyginimas“. Kadangi `controlli.py` lietuvių kalbos nepalaiko, tekstas perskaitytas lyginant su originalu. Neišspręstų klausimų nėra.

## Aggiornamento 20/12 (benchmark 0.18)

Abu atnaujinti blokai perskaityti ir palyginti su anglišku tekstu, nes `controlli.py` nepalaiko lietuvių kalbos. Sutampa pastraipų skaičius, keturios lentelės duomenų eilutės, visi aštuoni balų ir vietų vidurkiai bei README nuoroda. Frazė *hardcoded dashboard figures* perteikta nurodant, kad suvestinės skaičiai buvo įrašyti tiesiai į kodą. Neišspręstų klausimų nėra.

## Aggiornamento 21/12 (sito nuovo)

Instrukcijose išlaikyta mandagi daugiskaita. „Rezervas“ reiškia atidėtus plano pranešimus, o API kreditai skirti atskiram atsiskaitymo būdui. Su anglišku tekstu palyginti 105 blokai, įskaitant užduočių pavadinimus, patvirtinimo sąlygas ir šifravimo apimtį. Komandos bei kintamieji patikrinti automatiškai. `controlli.py` lietuvių kalbos nepalaiko.

Naujų blokų žodžių skaičius – 594.
