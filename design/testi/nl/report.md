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
