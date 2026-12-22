# Pregled slovenskega prevoda za v0.12.0

Prevodi izhajajo iz končnih angleških datotek v `design/testi/en/` in petih dodatnih blokov v `design/testi/blocchi-nuovi.md`. Pri preverjanju prijave, obračunavanja in dovoljenj sem upošteval angleški opis izdelka. Nova trditev ni bila potrebna.

## Preverjanja

| Preverjanje | Rezultat |
| --- | --- |
| Bloki strani | 65 iz angleške strani in 5 dodatnih. Vseh 70 ima enolične oznake in izvirni vrstni red. |
| Navigacija | 9 povezav v razširjenem meniju. Vse 4 skupne oznake se ujemajo s kratkim menijem. |
| Povezave in koda | Ohranjenih je 26 ciljev povezav na strani in 11 v indeksu. Vseh 12 blokov kode in vsi vrstični odseki kode se ujemajo z virom. |
| Primerjalni preizkus | Vseh 6 vrstic ohranja izvirne ocene, število sporočil in čase. |
| Pogosta vprašanja | Vsa 3 vprašanja in 3 odgovori so dobesedno enaki v vseh treh datotekah. |
| Metapodatki | JSON ima enako zgradbo in ključe kot izvirnik. Naslov in opis za iskalnike imata 52 in 154 znakov. Za Open Graph in Twitter sta dolžini prav tako 52 in 154 znakov. Opis SoftwareApplication ima 153 znakov. |

`controlli.py` podpira le angleščino in italijanščino. Slovensko besedilo je bilo ročno pregledano glede skladnje, jedrnatosti, izrazja in skladnosti z virom. Ločeno štetje da 1.518 besed na strani in 301 v indeksu. Štetje vključuje besedilo povezav in navedek v indeksu, izpušča pa naslove Markdown, tabele, cilje povezav in besedilo v oznakah za kodo.

## Register in terminologija

Navodila bralca vikajo. Gumbi uporabljajo kratke velelnike, denimo »Kopiraj v odložišče«. Izraz »paket« označuje Lumo plan, »kvota« razpoložljivo količino v paketu, »dobroimetje za API« pa ločeno obračunavanje pri uporabi ključa. Za »hooks« sem uporabil »sprožilci«, za »passkeys« pa »ključi za dostop«.

Pri dolgem prilepljenem besedilu sem »fold onscreen« prevedel kot »se na zaslonu strne« in ohranil pojasnilo, da Lumo prejme vse besedilo. Pri pravilu za označena dejanja sem izrecno navedel, da je tudi ob dovoljujočem pravilu potrebna odobritev. Primeri v terminalu so v angleščini, jezik programa je naveden v nogi strani.

Odprta vprašanja za pregledovalca: 0.

## Posodobitev v0.16.1

Posodobitev zajema 10 od 70 blokov v datoteki `site.md`, kot določa angleški izvirnik. V teh blokih se z izvirnikom ujema vseh 63 odsekov kode med besedilom in oba bloka kode.

Vseh 26 povezav na strani in 12 povezav v datoteki `llms.txt`, med njimi nova povezava do vodnika za vtičnike, ima enake cilje kot v izvirniku. Vsa 3 pogosta vprašanja in pripadajoči odgovori so v vseh treh datotekah dobesedno enaki. Naslov za iskalnike ima 52 znakov, opis 154, opis v `SoftwareApplication` pa 155.

`controlli.py` ima jezikovna pravila le za angleščino in italijanščino. Slovensko besedilo je bilo pregledano ročno. Navodila ohranjajo vikanje.

Izraz »tržnica« označuje mesto, od koder namestite vtičnik. Besedilo ob tipki Enter pojasni, pri katerem koraku Lumo upošteva sporočilo, vneseno med pripravo odgovora.

Pri pregledu ni ostalo nobeno odprto vprašanje.

## Aggiornamento v0.18 (benchmark)

Pregledanih je bilo sedem blokov strani, med njimi dva nova o načrtu preizkusov, in ena vrstica v datoteki `llms.txt`. Številke v vseh štirih vrsticah tabele se ujemajo z angleškim virom. Vrednosti v stolpcu »Model in dostop« ostajajo v angleščini, ker jih orodje ob gradnji strani primerja dobesedno. Decimalno ločilo je vejica.

Navodila ohranjajo vikanje. Izraz »blind grade« je v tabeli preveden kot »slepa ocena«, potek ocenjevanja pa je opisan pred tabelo. Zgradba odstavkov, cilji povezav in odseki kode v sedmih blokih se ujemajo z izvirnikom. Orodje `controlli.py` ne podpira slovenščine, zato je bilo besedilo pregledano ročno. Odprta vprašanja: 0.

## Aggiornamento 20/12 (benchmark 0.18)

Oba bloka sta bila jezikovno pregledana ročno, ker `controlli.py` ne podpira slovenščine. Vse štiri vrstice tabele, zaporedje odstavkov in cilj povezave do dokumentacije README se ujemajo z angleškim besedilom. Ocene in povprečne uvrstitve so zapisane z decimalno vejico. Izraz »številke, zapisane neposredno v kodi nadzorne plošče« pojasnjuje, kako so bile te vrednosti vnesene.

## Aggiornamento 21/12 (sito nuovo)

Navodila ohranjajo vikanje in izraz »slepa ocena«. Ročno so bili preverjeni opisi nalog, odobritev vsakega pošiljanja pošte ter razlika med kvoto paketa in dobroimetjem API.

105/105 · Preverjeni so bili vrstni red, ukazi, spremenljivke predlog in število besed. Jezikovni pregled je bil ročen, ker controlli.py nima pravil za slovenščino.
