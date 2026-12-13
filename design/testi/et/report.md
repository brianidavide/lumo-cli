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
