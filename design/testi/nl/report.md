# Controle van de Nederlandse vertaling

De instructies gebruiken de je-vorm en de vragen volgen het perspectief van de lezer. Woorden als ‘map’, ‘klembord’, ‘opdracht’ en ‘toestemming’ beschrijven wat je in de terminal doet. In de voettekst staat dat de opdrachten, meldingen en hulptekst van de CLI in het Engels zijn.

## Controles

| Controle | Uitkomst |
| --- | --- |
| Bloknamen en volgorde in site.md | 65 uit de definitieve tekst en 5 uit blocchi-nuovi.md, samen 70 |
| Code en tabellen | 12 codeblokken en 73 stukken code in lopende tekst zijn identiek aan de bron. Alle 27 tabelrijen hebben het oorspronkelijke aantal kolommen. |
| Linkdoelen | 26 in site.md en 11 in llms.txt, alle gelijk aan de bron |
| Volledig menu | 9 labels van elk 1 tot 3 woorden. De 4 gedeelde labels en linkdoelen zijn in beide menu’s gelijk. |
| Gestructureerde gegevens en metadata | Geldige JSON met dezelfde velden en veldvolgorde en 36 eindwaarden. Alle 21 vaste technische waarden komen overeen. |
| Titel / beschrijving (tekens, inclusief spaties) | Zoekresultaat 53 / 154, Open Graph 53 / 155, Twitter 53 / 155 |
| Beschrijving van SoftwareApplication | 150 tekens. De korte tekst noemt de vier bewerkingen en beide toegangsmethoden. De doelgroep staat in het categorieveld DeveloperApplication. |
| Veelgestelde vragen | Alle 3 vragen en antwoorden staan woordelijk gelijk in site.md, FAQPage en llms.txt. |
| Modelbenchmark | Voor alle 6 configuraties zijn de 8 numerieke cellen met de bron vergeleken. |
| Woorden | 1821 in site.md en 313 in llms.txt, inclusief labels, linkteksten en getallen in tabellen. Bloknamen, linkdoelen en code tussen backticks tellen niet mee. |

De stijlcontrole `controlli.py` ondersteunt alleen Italiaans en Engels. De Nederlandse tekst is handmatig nagelezen, onder meer op de voorwaarden voor toestemming, welk deel van een verzoek is versleuteld, berichtquota en lokale opslag.

## Woordkeuze en vrijere vertalingen

- *Plan* is ‘abonnement’. ‘API-tegoed’ is het tegoed dat je via een API-sleutel verbruikt. Een quotum is de gebruikslimiet. Bij de statusregel staat hoeveel berichten er nog over zijn.
- *Tool* is ‘hulpmiddel’. ‘Machtigingen’ is de naam van de sectie en ‘toestemming vragen’ beschrijft het moment waarop de CLI een actie voorlegt. De namen van modi, regelwaarden en diensten voor sleutelopslag behouden hun schrijfwijze.
- *On your PATH* is ‘in een map in je PATH’. Bij *long pastes fold onscreen* staat wat er met de geplakte tekst gebeurt op het scherm en wat Lumo ontvangt. ‘Een signaal’ is hier het geluid van de terminal.
- *Configuration recipe* is ‘voorbeeldconfiguratie’, *roadmap* is ‘projectplanning’. ‘Versleuteling opnieuw afspelen’ benoemt de handeling van de knop. In de korte sociale beschrijving staat ‘abonnement (standaard)’.
- Opdrachten, sneltoetsen, antwoordtoetsen, paden en de tekst uit de voorbeeldterminal behouden hun oorspronkelijke spelling. De benchmarkcijfers behouden de decimale punten uit de bron.

Toegevoegde productclaims: 0. Open vragen: 0.

## Aggiornamento v0.16.1

De 10 bijgewerkte blokken zijn handmatig nagelezen in de bestaande je-vorm. De stijlcontrole `controlli.py` ondersteunt alleen Engels en Italiaans.

| Controle | Uitkomst |
| --- | --- |
| Blokken in site.md | Alle 70 bloknamen staan in dezelfde volgorde. Alleen de 10 blokken uit de opdracht zijn gewijzigd. |
| Code in die 10 blokken | Alle 63 stukken code in de lopende tekst en beide codeblokken komen per blok overeen met het Engels. |
| llms.txt | 2 alinea’s bijgewerkt en 1 link naar de pluginhandleiding toegevoegd. Alle 12 linkdoelen komen in dezelfde volgorde voor als in het Engels. |
| Metadata | Alleen de beschrijving van SoftwareApplication is gewijzigd. Ze telt 155 tekens, inclusief spaties. |
| Veelgestelde vragen | Alle 3 vragen en antwoorden staan woordelijk gelijk in site.md, FAQPage en llms.txt. |

Met ‘het huidige antwoord bijsturen’ is aangegeven op welk antwoord Enter invloed heeft. Bij de reserve noemen we eerst de grens waarbij Lumo stopt en daarna de standaardwaarde van 50 berichten. De korte softwarebeschrijving vermeldt beide toegangsmethoden tussen haakjes. De slotzin noemt tekst, onderzoek en software als toepassingen.

Toegevoegde productclaims: 0. Open vragen: 0.

## Aggiornamento v0.18 (benchmark)

De zeven gewijzigde of nieuwe blokken en de benchmarkregel in `llms.txt` zijn handmatig nagelezen. De stijlcontrole `controlli.py` ondersteunt alleen Engels en Italiaans. De alinea-indeling, de vier gegevensrijen, de opdrachten en de linkdoelen zijn vergeleken met de Engelse bron.

‘Blinde beoordeling’ beschrijft hoe de beoordelaars het anonieme werk beoordelen. ‘Gemiddelde plaats’ geeft de positie op de ranglijst aan. ‘Werkaantekeningen’ zijn de notities die versie 0.18.0 tussen stappen bewaart. Cijfers en plaatsen gebruiken de decimale komma. De gegevenskolom voor model en toegang behoudt de oorspronkelijke Engelse aanduidingen. De instructies over API-tegoed gebruiken de je-vorm. Geen open vragen.

## Aggiornamento 20/12 (benchmark 0.18)

De twee bijgewerkte blokken zijn handmatig vergeleken met het Engels. De vier tabelrijen, de acht cijfers en plaatsen en de afzonderlijke cijfers van de twee beoordelaars zijn gecontroleerd. De decimale komma en de modelnamen volgen de eerdere tabel. ‘Rechtstreeks in de code van het dashboard’ geeft aan waar de cijfers vastlagen. De stijlcontrole `controlli.py` ondersteunt geen Nederlands. Geen open vragen.

## Aggiornamento 21/12 (sito nuovo)

De 105 nieuwe blokken tellen 613 woorden. De instructies gebruiken de je-vorm. „Abonnementstegoed” verwijst naar de berichten op het abonnement. „API-tegoed” staat bij de opdracht die de sessie met credits afrekent. De tien taaktitels tellen elk zes tot tien woorden. De opdrachten, invulvelden, FAQ-vragen en volgorde van de toestemmingsregels zijn naast het Engels gelegd. De taalcontrole is handmatig uitgevoerd omdat controlli.py geen Nederlands ondersteunt.
