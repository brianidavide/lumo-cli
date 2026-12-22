# Suomenkielisen käännöksen tarkistus

Käännöksen lähteinä olivat version v0.12.0 englanninkieliset `site.md`, `seo.json` ja `llms.txt` sekä tiedoston `blocchi-nuovi.md` viisi lisätekstiä. Writerin `controlli.py` tukee vain englantia ja italiaa. Tarkistin suomen kielen ja sävyn lukemalla tekstit rinnakkain alkutekstin kanssa.

| Rakenteellinen tarkistus | Tulos |
| --- | --- |
| Sivun lohkot ja niiden järjestys | 65 alkuperäistä ja 5 lisälohkoa, yhteensä 70 |
| Koodi ja taulukot | 12 muuttumatonta koodilohkoa, 73 rivinsisäistä koodimerkintää ja 4 taulukkoa. Vertailun kaikkien 6 rivin lukuarvot vastaavat lähdettä. |
| Linkkien kohteet | Kaikki 26 sivun linkkiä ja 11 hakemiston linkkiä vastaavat lähdettä. Valikoiden 4 yhteistä linkkiä ovat samannimiset. |
| Usein kysytyt kysymykset | Kaikki 3 kysymystä ja vastausta ovat sanasta sanaan samat sivulla, FAQPage-tiedoissa ja hakemistossa. |
| JSON | Jäsennys onnistui. Avainrakenne, ohjelman versio, hinta, valuutta ja tekniset kentät vastaavat lähdettä. |
| Otsikot ja kuvaukset | Hakuotsikko 52 ja kuvaus 151 merkkiä. Open Graph- ja Twitter-otsikot 52, kuvaukset 153. SoftwareApplication-kuvaus 152. |

Ohjeissa käytän suoraa yksikön toisen persoonan käskymuotoa, esimerkiksi ”Valitse” ja ”Tarkista”. Selostavissa kohdissa tekijänä on Lumo tai komentorivityökalu. ”Lumo-tilaus” ja ”API-krediitit” erottavat kaksi laskutustapaa toisistaan. Ohjelman komennot ja päätteessä näkyvä esimerkki säilyvät englanninkielisinä.

Ilmaus ”Long pastes fold onscreen” on suomeksi ”Pitkä liitetty teksti näkyy näytössä lyhennettynä”. Saman virkkeen loppu kertoo, että Lumo saa koko tekstin. Ilmaus ”ring the bell” on ”pääte antaa äänimerkin”.

Lähteiden ulkopuolisia tuoteväitteitä tai avoimia kysymyksiä ei ole.

## Aggiornamento v0.16.1

Tarkistin kymmenen päivitettyä lohkoa. Niiden kaksi komentoesimerkkiä ja 63 tekstinsisäistä koodimerkintää vastaavat englanninkielistä lähdettä. Kaikki kolme kysymystä ja vastausta ovat sanasta sanaan samat sivulla, `FAQPage`-tiedoissa ja `llms.txt`-tiedostossa. Tarkistin myös hakemiston 12 linkin kohteet, mukaan lukien uuden lisäosaoppaan.

Hakuotsikossa on 52 merkkiä, hakukuvauksessa 151 ja sovelluksen kuvauksessa 155. `controlli.py` ei tue suomea. Vertasin tekstiä englanninkieliseen lähteeseen ja tarkistin ohjeiden puhuttelun sekä hyväksyntää koskevat ehdot lukemalla.

Ilmauksessa ”Jos vastaus valmistuu ensin” verbi ”valmistuu” kertoo, että Lumo on jo saanut vastauksen valmiiksi. Silloin kirjoitettu viesti siirtyy seuraavaksi kehotteeksi.

## Aggiornamento v0.18 (benchmark)

Tarkistin seitsemän sivulohkoa ja tiedoston `llms.txt` uuden vertailurivin. Taulukon neljän rivin kahdeksan lukuarvoa vastaavat englanninkielistä lähdettä. Arvosanoissa ja sijoituksissa käytän desimaalipilkkua. Seitsemän lohkon yhdeksän rivinsisäistä koodimerkintää ja kymmenen linkkikohdetta vastaavat lähdettä. Mallin ja käyttötavan sarakkeen neljä arvoa säilyivät englanninkielisinä, koska sivuston koontiohjelma vertaa niitä lähdearvoihin.

Ohjeet puhuttelevat lukijaa yksikön toisessa persoonassa. ”Sokkoarvosana” on lyhyt taulukko-otsikko. Edeltävä kappale kertoo, että arvioijat näkevät tulokset nimettöminä. `controlli.py` ei tue suomea. Luin tekstin läpi ja vertasin arviointimenetelmää, ajokertoja ja krediittitietojen näkyvyyttä englanninkieliseen lähteeseen. Avoimia kysymyksiä ei jäänyt.

## Aggiornamento 20/12 (benchmark 0.18)

Tarkistin kaksi päivitettyä lohkoa. Taulukon neljän rivin järjestys, kahdeksan lukuarvoa, mallit ja käyttötavat vastaavat englanninkielistä lähdettä. Arvosanoissa ja sijoituksissa käytän desimaalipilkkua. Tarkistin myös README-linkin kohteen.

Kummankin arvioijan antamat arvosanat ovat omassa virkkeessään. Ilmaus ”Suunnitelmissa on” erottaa tulevat muutokset version 0.18 nykyisistä ominaisuuksista. `controlli.py` ei tue suomea. Luin molemmat lohkot läpi ja vertasin niitä lähdetekstiin.

## Aggiornamento 21/12 (sito nuovo)

Uusissa 105 lohkossa on 529 sanaa. Ohjeet puhuttelevat lukijaa yksikön toisessa persoonassa. ”Sokkoarvosana” noudattaa aiempaa taulukko-otsikkoa. ”Tilauskiintiö” ja ”API-krediitit” erottavat mallitaulukon ja maksutavan käsitteet toisistaan. Jokaisessa kymmenessä tehtäväotsikossa on kuudesta kymmeneen sanaa. Vertailin komentoja, paikkamerkkejä ja lupasääntöjä englanninkieliseen tekstiin. Tarkistin kielen itse, koska controlli.py ei tue suomea.
