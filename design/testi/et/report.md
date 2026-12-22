# Eestikeelse tõlke kontroll

Tõlke aluseks on versiooni v0.12.0 ingliskeelne leht, otsinguandmed ja `llms.txt`. Failist `blocchi-nuovi.md` lisandusid mobiilimenüü, krüptimise kordamise nupp ja vealehe kolm teksti.

| Kontroll | Tulemus |
| --- | --- |
| Lehe jaotised | Kõik 65 algset ja 5 lisajaotist on olemas lähteteksti järjekorras. |
| Kood ja tabelid | Kõik 12 koodiplokki ja 73 tekstisisest koodinäidet kattuvad lähtetekstiga. Neljas tabelis on sama arv ridu ja veerge. Kõigi kuue mudeliseadistuse arvud klapivad. |
| Lingid | Lehe 15 siselinki ja 11 välislinki ning faili `llms.txt` 11 linki viivad lähtetekstis antud sihtkohtadesse. Menüüde neli ühist linki kannavad sama nime. |
| Korduma kippuvad küsimused | Kõik kolm küsimust ja vastust on lehel, andmetes `FAQPage` ja failis `llms.txt` sõna-sõnalt samad. |
| Metaandmed | Otsingu ja ühismeedia pealkirjad on 50 tähemärki pikad. Otsingukirjelduses on 140 ja kummaski ühismeediakirjelduses 153 tähemärki. JSON-i võtmed, versioon, hind ja valuuta kattuvad lähtefailiga. |

`controlli.py` toetab inglise ja itaalia keelt. Eesti keele jaoks lugesin kõik kolm teksti üle ning võrdlesin algtekstiga muu hulgas lubade erandeid, krüptimise ulatust ja paketi sõnumiarvestust.

## Kõnetus ja sõnavalik

Juhistes on ainsuse teine pööre ja enamasti käskiv kõneviis, näiteks „vali“ ja „käivita“. Läbivas tekstis vastab inglise sõnale *CLI* „käsureaprogramm“, lühikestes otsingutekstides on kasutusel „CLI“. *Plan* on arvelduse kontekstis „pakett“, režiimi nimi `plan` säilitab käsureal kasutatava kuju.

„Replies longer than ten seconds ring the bell“ on tõlgitud vastamise kestuse ja terminali helisignaali kaudu. „Long pastes fold onscreen“ on sõnastatud kasutaja vaatenurgast: ekraanil lühendatud tekst jõuab Lumosse tervikuna. Näidispäring ja terminali vastus jäid ingliskeelseks ning jaluses on programmi keel eraldi kirjas.

## Aggiornamento v0.16.1

Kontrollisin kümmet uuendatud jaotist. Nende kaks käsunäidet ja 63 tekstisisest koodilõiku kattuvad ingliskeelse lähtetekstiga. Kõik kolm küsimust ja vastust on lehel, andmetes `FAQPage` ja failis `llms.txt` sõna-sõnalt samad. Kontrollisin faili `llms.txt` kõigi 12 lingi sihtkohti, sealhulgas uut pistikprogrammide juhendi linki.

Otsingupealkirjas on 50, otsingukirjelduses 140 ja rakenduse kirjelduses 152 tähemärki. `controlli.py` eesti keelt ei toeta. Võrdlesin tõlget ingliskeelse tekstiga ning lugesin juhised läbi, pöörates tähelepanu käskivale kõneviisile ja sellele, millal programm luba küsib.

Inglise lauses „Use `/memory` to see them“ viitab „them“ projekti otsustele ja eelistustele. Tõlkes „Neid näed käsuga `/memory`“ jääb viide eelmise lause juurde ja käsk on lause lõpus.

## Aggiornamento v0.18 (benchmark)

Kontrollisin seitset leheplokki ja faili `llms.txt` uut võrdlusrida. Kõigi nelja tabelirea kaheksa arvulist tulemust vastavad ingliskeelsele allikale. Hinnetes ja keskmistes kohtades kasutan kümnendkoma. Seitsme ploki üheksa tekstisisest koodilõiku ja kümme lingisihtkohta kattuvad lähtefailiga. Mudeli ja ligipääsu veeru neli väärtust jäid ingliskeelseks, sest saidi koostamisel võrreldakse neid lähteandmetega.

Juhistes säilib ainsuse teine pööre. Pealkiri „Edasine töö“ hõlmab nii versioonidesse jõudnud muudatusi kui ka alles kavandatavaid katseid. `controlli.py` eesti keelt ei toeta. Lugesin teksti üle ning kontrollisin hindamise korda, katsete arvu ja API-krediidi näitude tingimusi ingliskeelse allika järgi. Lahtisi küsimusi ei jäänud.

## Aggiornamento 20/12 (benchmark 0.18)

Kontrollisin kahte uuendatud plokki. Tabeli nelja rea järjekord, kaheksa arvulist tulemust, mudelid ja ligipääsuviisid vastavad ingliskeelsele allikale. Hinnetes ja keskmistes kohtades kasutan kümnendkoma. Kontrollisin ka README lingi sihtkohta.

Hindajate lahkarvamuse näitamiseks on kummagi antud hinded eraldi lauses. Sõna „kavas“ eristab edasist tööd versioonis 0.18 juba tehtud muudatustest. `controlli.py` eesti keelt ei toeta. Lugesin mõlemad plokid üle ja võrdlesin neid lähtetekstiga.

## Aggiornamento 21/12 (sito nuovo)

105 uues plokis on 555 sõna. Juhised kasutavad ainsuse teist pööret. „Pimehindamise hinne“ viitab anonüümse töö hindele. „Paketi kvoot“ ja „API-krediit“ eristavad kaht arvestusviisi. Iga ülesande pealkirjas on kuus kuni kümme sõna. Võrdlesin käske, kohatäitjaid ja kinnitust nõudvate toimingute loetelu ingliskeelse tekstiga. Kontrollisin keelt käsitsi, sest controlli.py eesti keelt ei toeta.
