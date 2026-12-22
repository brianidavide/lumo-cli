# Gennemgang af den danske oversættelse

## Kontroller

| Kontrol | Resultat |
| --- | --- |
| Afsnit i `site.md` | 65 fra den engelske side og 5 fra `blocchi-nuovi.md`, i samme rækkefølge |
| Kode og tabeller | 12 kodeblokke og 73 kodeudtryk i brødteksten stemmer overens med forlægget. Alle 4 tabeller har samme antal rækker og kolonner. |
| Tal og links | Alle talværdier er kontrolleret afsnit for afsnit. De 26 linkmål i `site.md` og de 11 i `llms.txt` svarer til forlæggets. |
| Navigation | Menuen har 9 links. De 4, der også vises i sidehovedet, har samme tekst begge steder. |
| Ofte stillede spørgsmål | 3 spørgsmål med svar er ordret ens på siden, i FAQPage og i `llms.txt`. |
| JSON | Gyldig JSON med de samme nøgler og den samme struktur som i den engelske fil. |
| Titler | 50 tegn til søgeresultater, Open Graph og Twitter. |
| Beskrivelser | 150 tegn til søgeresultater, 153 til Open Graph og Twitter. SoftwareApplication har 150 tegn. |

`controlli.py` har sprogregler for engelsk og italiensk. Der foreligger derfor ingen automatiske sprogtal for dansk. Ordvalg, sætningsbygning og instruktioner er gennemgået manuelt.

## Tiltale og terminologi

Teksten bruger du og bydeform i instruktionerne. *Abonnement* betegner Lumos plan, *kvote* den tilladte mængde og *saldo* det, der er tilbage. Tilstandsnavne, filnavne, kommandoer, terminaludskrifter og tastnavne følger originalen. Siden oplyser, at kommandoer, beskeder og hjælpetekster er på engelsk.

## Frie formuleringer

*Long pastes fold onscreen* er gengivet som ”Når du indsætter en lang tekst, vises den sammenfoldet”. Resten af sætningen angiver, at Lumo modtager hele teksten. *Ring the bell* er gengivet som ”Terminalen giver som standard lyd”. Det korte menupunkt ”Spørgsmål og svar” fører til ”Ofte stillede spørgsmål”.

Ingen nye faktuelle oplysninger eller åbne spørgsmål.

## Aggiornamento v0.16.1

10 af sidens 70 afsnit er opdateret. De to kodeblokke og alle 63 forekomster af kodeudtryk i de 10 afsnit stemmer med den engelske tekst. Tabellen over tilstande har de samme fire tilstande og to kolonner. De 26 linkmål på siden og de 12 i `llms.txt` svarer til forlæggets. Alle tre spørgsmål med svar er ordret ens på siden, i FAQPage og i `llms.txt`.

`controlli.py` understøtter ikke dansk. De 10 afsnit er gennemlæst manuelt i den hidtidige du-form. Værktøjets optælling af brødtekst uden kode, overskrifter og tabeller gav 931 ord og 94 sætningssegmenter, ingen over 28 ord. Søgetitel og metabeskrivelse er på 50 og 150 tegn. Beskrivelsen i SoftwareApplication er på 220 tegn.

*Enter steers the current reply* er gengivet som »så tager Lumo din besked med i næste trin af det igangværende svar«. *Recalls project decisions and preferences* er gengivet med »henter« og stien til de gemte oplysninger. Ingen åbne spørgsmål.

## Aggiornamento v0.18 (benchmark)

De syv berørte blokke og benchmarklinjen i `llms.txt` er gennemlæst manuelt i samme du-form som resten af siden. `controlli.py` understøtter ikke dansk. Værktøjets tællerutiner gav 480 ord og 32 sætningssegmenter, ingen over 28 ord. Optællingen omfatter linktekster, men udelader linkmål, kode og tabellen.

»Point ved blindbedømmelse« angiver både, hvad tallet måler, og hvordan bedømmerne fik resultaterne forelagt. De fire datarækker svarer til de engelske, med decimalkomma i point og placeringer. Kommandoer, linkmål og antal afsnit er kontrolleret mod den engelske tekst. Ingen åbne spørgsmål.

## Aggiornamento 20/12 (benchmark 0.18)

Begge blokke er sammenholdt med den engelske tekst. Resultaterne har fire afsnit og en tabel med fire datarækker. Planen har to afsnit. Alle otte tal i tabellen og linket til README er kontrolleret. Teksten bevarer den nøgterne tone og betegnelserne »point ved blindbedømmelse« og »gennemsnitlig placering«. Den sproglige gennemgang er foretaget manuelt, da `controlli.py` ikke understøtter dansk.

## Aggiornamento 21/12 (sito nuovo)

De 105 nye blokke indeholder 600 ord. Vejledningen bruger du-form og korte bydeformer. »Abonnementskvote« er adskilt fra »API-kreditter«, og »tilladelsesregel« følger det eksisterende afsnit om godkendelser. Hver af de ti opgavetitler har seks til ti ord. Kommandoer, skabelonfelter og betingelserne for godkendelse er sammenholdt med den engelske tekst. Sproget er gennemgået manuelt, da controlli.py ikke understøtter dansk.
