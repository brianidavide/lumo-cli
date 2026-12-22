# Traducerea în română a site-ului lumo-cli v0.12.0

## Verificări

| Element | Rezultat |
| --- | ---: |
| Blocuri prezente în ordinea din sursele engleze | 70 din 70 |
| Blocuri de cod comparate cu originalul | 12 |
| Rânduri cu rezultate numerice în evaluarea modelelor | 6 |
| Destinații ale linkurilor în pagină și în `llms.txt` | 26 și 11 |
| Întrebări și răspunsuri identice în toate cele trei fișiere | 3 din 3 |
| Lungimea titlului pentru căutare, Open Graph și Twitter | 57 / 60 de caractere |
| Lungimea descrierii pentru căutare | 149 / 155 de caractere |
| Lungimea descrierilor pentru Open Graph și Twitter | 150 / 155 de caractere |

Pagina cuprinde cele 65 de blocuri din versiunea engleză și cele cinci blocuri din `blocchi-nuovi.md`. Cele patru etichete comune celor două meniuri coincid. Verificarea a inclus cheile JSON, comenzile, opțiunile, căile, exemplele din terminal și valorile din tabelul cu rezultate. Scriptul `controlli.py` nu acceptă limba română. Am recitit textele și am verificat în special condițiile de aprobare, destinația datelor, consumul din plan și formularea întrebărilor frecvente.

## Registru și terminologie

Instrucțiunile folosesc persoana a doua singular, cu imperative precum „Rulează”, „Alege” și „Instalează”. „Plan” desemnează planul Lumo, „cotă” limita de utilizare, iar „credite API” unitățile consumate la folosirea unei chei API. „Cheile de acces” sunt metoda de autentificare gestionată de Proton. „Tokenurile de sesiune” sunt datele primite de CLI după autentificare. Numele serviciilor și combinațiile de taste au grafia din program. Subsolul paginii precizează limba comenzilor, a mesajelor și a ajutorului.

## Formulări adaptate

„De luni până vineri” precizează zilele din expresia cron. „Cu câte un obiect pe linie” descrie formatul JSON folosit de Claude Code. În exemplul de editare, „în mai multe locuri cu un singur apel” păstrează distincția dintre numărul modificărilor și numărul apelurilor. Eticheta „Evaluarea modelelor” introduce comparația dintre configurații și rezultate.

Nicio afirmație adăugată și nicio întrebare deschisă.

## Actualizare v0.16.1

Din cele 70 de blocuri din `site.md`, traducerea actualizează cele 10 indicate în originalul englez. În aceste blocuri, cele 63 de fragmente de cod din text și cele două blocuri de cod coincid cu originalul.

Cele 26 de linkuri din pagină și cele 12 din `llms.txt`, inclusiv cel către ghidul de pluginuri, au aceleași destinații ca în engleză. Toate cele 3 întrebări frecvente și răspunsurile lor coincid în cele trei fișiere. Titlul pentru căutare are 57 de caractere, iar descrierea are 149. Descrierea `SoftwareApplication` are 155 de caractere.

`controlli.py` are reguli doar pentru engleză și italiană. Revizia în română s-a făcut prin lectură, cu păstrarea persoanei a doua singular în instrucțiuni.

În exemplul de redactare, „să compare afirmațiile din ele” se referă la conținutul celor două versiuni de lucru. „Catalog de pluginuri” redă termenul *marketplace* din comenzile de instalare.

Nicio întrebare deschisă.

## Aggiornamento v0.18 (benchmark)

Revizia a cuprins șapte blocuri din `site.md` și un rând din `llms.txt`. Cele opt valori pentru notă și poziție medie din cele patru rânduri ale tabelului coincid cu originalul. Eticheta din meniu coincide cu titlul secțiunii. Ambele linkuri către rezultate duc la secțiunea din README.

„Evaluare în orb” indică notarea fără identificarea agenților. „Poziție medie” redă locul ocupat în clasament. Am folosit virgula zecimală și am păstrat persoana a doua singular în instrucțiuni. `controlli.py` acceptă doar italiana și engleza. Revizia textului românesc s-a făcut prin lectură. Nicio întrebare deschisă.

Cele patru valori din coloana „Model și acces” păstrează formularea în engleză cerută la verificarea pentru publicare.

## Aggiornamento 20/12 (benchmark 0.18)

Am revizuit cele două blocuri despre rezultate și planuri. Am verificat cele opt note și poziții medii din cele patru rânduri ale tabelului, cele patru note individuale ale evaluatorilor, versiunile, datele și linkul către README. Am păstrat virgula zecimală și denumirile din coloana „Model și acces”. „Cifre scrise direct în codul tabloului de bord” redă sensul expresiei „hardcoded dashboard figures”. Am recitit textul în română. `controlli.py` are reguli doar pentru engleză și italiană. Nicio întrebare deschisă.

## Aggiornamento 21/12 (sito nuovo)

Cele 105 blocuri urmează ordinea versiunii engleze. Instrucțiunile folosesc persoana a doua singular, iar «evaluare în orb» arată că evaluatorul nu știe ce agent a produs rezultatul. Recitirea a urmărit condițiile de aprobare, diferența dintre cota planului și creditele API, precum și comenzile de actualizare. `controlli.py` nu acceptă limba română.
