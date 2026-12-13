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
