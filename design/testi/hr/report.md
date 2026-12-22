# Pregled hrvatskog prijevoda za v0.12.0

Prijevod se temelji na završnim engleskim datotekama u `design/testi/en/` i pet dodatnih blokova u `design/testi/blocchi-nuovi.md`. Pojedinosti o prijavi, naplati i dopuštenjima provjerene su prema engleskom opisu proizvoda. Nove tvrdnje nisu dodane.

## Provjere

| Provjera | Rezultat |
| --- | --- |
| Blokovi stranice | 65 s engleske stranice i 5 dodatnih. Svih 70 ima jedinstvene oznake i izvorni redoslijed. |
| Navigacija | Prošireni izbornik ima 9 poveznica. Sve 4 zajedničke oznake podudaraju se s onima u kratkom izborniku. |
| Poveznice i kôd | Sačuvano je 26 odredišta poveznica na stranici i 11 u indeksu. Svih 12 blokova koda i svi isječci koda unutar redaka podudaraju se s izvornikom. |
| Usporedno testiranje | Svih 6 redaka ima izvorne ocjene, broj poruka i vremena. |
| Česta pitanja | Sva 3 pitanja i 3 odgovora istovjetni su u svim trima datotekama. |
| Metapodaci | JSON ima istu strukturu i ključeve kao izvornik. Naslov i opis za tražilice imaju 54 i 148 znakova. Za Open Graph i Twitter naslov ima 54, a opis 154 znaka. Opis SoftwareApplication ima 153 znaka. |

`controlli.py` podržava samo engleski i talijanski. Hrvatski je tekst ručno provjeren radi sintakse, sažetosti, terminologije i vjernosti izvorniku. Zasebnim je brojenjem utvrđeno 1.521 riječ na stranici i 304 u indeksu. Ubrojeni su tekst poveznica i navod u indeksu, a izostavljeni naslovi u Markdownu, tablice, odredišta poveznica i tekst označen kao kôd.

## Registar i terminologija

U uputama se čitatelju obraćam u drugom licu množine. Oznake gumba imaju kraći oblik, primjerice »Kopiraj u međuspremnik«. Izraz »paket« označava Lumo plan, »kvota« količinu dostupnu u paketu, a »krediti za API« zasebnu naplatu pri uporabi ključa. Za »hooks« odabran je izraz »okidači«, a za »passkeys« izraz »pristupni ključevi«.

Za »fold onscreen« upotrijebio sam »na zaslonu se prikazuje skraćeno« uz podatak da Lumo prima cijeli tekst. Kod označenih radnji opisano je da se i uz pravilo koje dopušta radnju i dalje traži odobrenje. Primjeri u terminalu ostaju na engleskom, a podnožje stranice navodi jezik programa.

Otvorena pitanja za recenzenta: 0.

## Aggiornamento v0.16.1

Provjereno je deset ažuriranih blokova. Oba primjera naredbi i svi isječci koda u tekstu (63) podudaraju se s engleskim izvornikom. Sva tri pitanja i odgovori doslovno su isti na stranici, u podacima `FAQPage` i u datoteci `llms.txt`. Provjerena su odredišta svih 12 poveznica u toj datoteci, uključujući novu poveznicu na vodič za dodatke.

Naslov za tražilice ima 54 znakova, opis za tražilice 148, a opis aplikacije 155. Alat `controlli.py` ne podržava hrvatski. Usporedbom s izvornikom provjereni su obraćanje u drugom licu množine i uvjeti pod kojima CLI traži odobrenje.

Izraz »steers the current reply« prenesen je glagolskim izrazom »uzeti u obzir«. Iz rečenice se vidi da Lumo poruku uzima u obzir u sljedećem koraku, kad alat završi s radom.

## Aggiornamento v0.18 (benchmark)

Provjereno je sedam blokova, svih devet isječaka koda u njima i nova poveznica u datoteci `llms.txt`. Raspored odlomaka odgovara izvorniku. Tablica ima četiri retka s agentima i osam brojčanih vrijednosti, zapisanih s decimalnim zarezom. Vrijednosti u posljednjem stupcu ostale su na engleskom jer ih skripta za izgradnju stranice uspoređuje s izvornikom.

Izraz »ocjena naslijepo« označava ocjenu rada iz kojeg je uklonjeno ime agenta. Upute za ključ i dalje su u drugom licu množine. Alat `controlli.py` ne podržava hrvatski. Tekst je ručno pročitan, a brojke, ograničenja mjerenja i planirani rad uspoređeni su s engleskim izvornikom. Otvorenih pitanja nema.

## Aggiornamento 20/12 (benchmark 0.18)

U oba bloka provjereni su redoslijed odlomaka, poveznica na README te četiri retka tablice s osam brojčanih vrijednosti. Ocjene i prosječna mjesta imaju decimalni zarez, a model i pristup zapisani su kao u izvorniku. Izraz »upisane izravno u kôd« opisuje kako su brojke dospjele na nadzornu ploču. Alat `controlli.py` ne podržava hrvatski. Ručno su provjerene ocjene svakog ocjenjivača, datumi ponovno upotrijebljenih izvođenja i razlika između izmjerenih rezultata i planiranih provjera. Otvorenih pitanja nema.

## Aggiornamento 21/12 (sito nuovo)

Upute zadržavaju obraćanje u množini i izraz „ocjena naslijepo”. Ručno su provjereni nazivi zadataka, stilske oznake dokumenata te razlika između kvote paketa i API kredita.

105/105 · Provjereni su redoslijed, naredbe, predlošci i broj riječi. Jezična je provjera ručna jer controlli.py ne podržava hrvatski.
