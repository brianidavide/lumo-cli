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

## Uppdatering v0.16.1

I `site.md` har 10 av 70 avsnitt uppdaterats enligt den engelska förlagan. Avsnittens 63 koduttryck i löptexten och båda kodblocken stämmer med förlagan.

Alla 26 länkar på sidan och alla 12 i `llms.txt` går till samma mål som i förlagan. En länk till guiden för insticksprogram har tillkommit. De 3 vanliga frågorna och svaren är ordagrant lika i de tre filerna. Söktiteln har 52 tecken och sökbeskrivningen 153. Beskrivningen i `SoftwareApplication` har 155 tecken.

`controlli.py` har bara språkregler för engelska och italienska. Den svenska texten har därför granskats manuellt med samma du-tilltal som tidigare.

I exemplet med de två utkasten används ”jämföra påståendena” för det som Lumo ska jämföra. Meningen ”Om ett verktyg körs får det först köra klart” anger när meddelandet som skickas med Enter får effekt.

Inga öppna frågor.

## Aggiornamento v0.18 (benchmark)

Sju avsnitt i `site.md` har kontrollerats mot engelskan, däribland de två nya avsnitten om färdplanen. Styckeindelning, länkmål och koduttryck stämmer i alla sju. Menylänken har samma text som rubriken. Tabellens fyra datarader har samma agentnamn, versioner och åtta mätvärden som förlagan. Decimaltalen skrivs med komma. Kolumnen ”Modell och åtkomst” behåller de fyra engelska värden som byggverktyget jämför ordagrant. I nyckelavsnittet har alla sju kommandon kontrollerats. En rad i `llms.txt` länkar nu till jämförelsen i README.

”Blind grade” återges med ”betyg vid blindbedömning”. Instruktionerna för API-nycklar använder samma du-tilltal som tidigare. `controlli.py` saknar språkregler för svenska, så texten har granskats manuellt. Inga nya sakuppgifter eller öppna frågor.

## Aggiornamento 20/12 (benchmark 0.18)

I de två uppdaterade avsnitten stämmer styckeindelningen, alla tal och README-länkens mål med den engelska förlagan. Tabellens fyra rader har kontrollerats i ordning. De åtta mätvärdena har svenskt decimalkomma. Agentnamn, versioner och de fyra värdena för modell och åtkomst följer förlagan ordagrant.

”Hardcoded dashboard figures” återges med ”hårdkodade siffror i en översiktsvy”, i linje med sidans tidigare ordval. De två bedömarnas betyg redovisas var för sig. Ordet ”planerar” markerar vilka ändringar som återstår. Texten har granskats manuellt eftersom `controlli.py` saknar svenska språkregler. Inga öppna frågor.

## Aggiornamento 21/12 (sito nuovo)

De 105 nya blocken omfattar 584 ord. Instruktionerna använder du-tilltal och imperativ. ”Blindbetyg” är kortformen för betyg vid blindbedömning. ”Abonnemangskvot” och ”API-krediter” följer de två sätten att betala för en session. De tio uppgiftsnamnen har sex till tio ord vardera. Kommandon, mallfält och godkännanderegler har jämförts med engelskan. Den språkliga granskningen har gjorts manuellt eftersom controlli.py saknar regler för svenska.
