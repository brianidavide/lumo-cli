# Granskning av den svenska översättningen

## Kontroller

| Kontroll | Resultat |
| --- | --- |
| Avsnitt i `site.md` | 65 från den engelska sidan och 5 från `blocchi-nuovi.md`, i samma ordning |
| Kod och tabeller | 12 kodblock och 73 koduttryck i löptexten överensstämmer med förlagan. Samtliga 4 tabeller har samma antal rader och kolumner. |
| Tal och länkar | Alla siffervärden överensstämmer avsnitt för avsnitt. De 26 länkmålen i `site.md` och de 11 i `llms.txt` har kontrollerats. |
| Navigering | Menyn har 9 länkar. De 4 som även visas i sidhuvudet har samma text på båda ställena. |
| Vanliga frågor | 3 frågor med svar är ordagrant lika i sidan, FAQPage och `llms.txt`. |
| JSON | Giltig JSON med samma nycklar och struktur som den engelska filen. |
| Titlar | 52 tecken för sökresultat, Open Graph och Twitter. |
| Beskrivningar | 153 tecken för sökresultat, Open Graph och Twitter. SoftwareApplication har 155 tecken. |

`controlli.py` har språkregler för engelska och italienska. Några automatiska svenska språkresultat finns därför inte att redovisa. Ordval, meningsbyggnad och instruktioner har granskats manuellt.

## Tilltal och ordval

Texten använder du och imperativ i instruktionerna. *Abonnemang* avser Lumos plan, *kvot* avser hur mycket som får användas och *saldo* hur mycket som återstår. Lägesnamn, filnamn, kommandon, terminalutskrifter och tangentnamn följer originalet. Sidan upplyser om att kommandon, meddelanden och hjälptexter är på engelska.

## Friare formuleringar

*Long pastes fold onscreen* har blivit ”Långa inklistrade texter visas hopfällda”. Fortsättningen anger att hela texten når Lumo. *Ring the bell* återges med ”ljuder terminalsignalen”. Den korta sociala beskrivningen använder ”förval” för standardvalet av abonnemang.

Inga nya sakuppgifter eller öppna frågor.
