# Scheda: Jesko Jets (ID campione 1)

Incarico 03-1, ruolo design-visual. Visita del 2026-12-13. Legenda: **[M]** misurato (file in `valori/` o `video/m-*`), **[F]** visto in foto o sequenza salvata, **[L]** letto (testo, sorgente), **[I]** interpretazione nostra.

## 1. Scheda tecnica della visita
- Nome: Jesko Jets. URL: https://jeskojets.com/ (finale uguale, con `#flight`, `#benefits` dopo i collegamenti interni). Agenzia: The First The Last.
- Strumento: Chrome MCP sul Chrome della skill (`chrome.mjs stato`: Chrome 158.0.8127.107, porta 37224, schermo virtuale, audio presente, grafica «scheda grafica» come stampata da `stato`). Posto `lumo-visita-1`, una scheda, chiusa a fine sito. Nessun `passo.mjs`, nessun altro browser.
- Dispositivi: computer 1440x900 densità 1 (senza tocco) con mouse e tastiera; telefono 390x844 densità 2 con `mobile,touch` (i gesti di Chrome MCP arrivano come mouse, `browser.md`: il dito vero non è provato). Anche computer con `prefersReducedMotion: reduce`.
- Accesso: nessun blocco, nessuna verifica anti-bot. Pagina intera 10 896 px al computer, 10 945 px al telefono [M].
- Non visto / lacune: senza JavaScript (non provato); testo grande e zoom (non provati); rete lenta (non provata); tema scuro del sistema (il sito ha un solo tema, non provato con `colorScheme: dark`); il globo a canvas nella sezione «Global» è disegnato in canvas/WebGL (globe.gl) e il suo movimento non è nel DOM: si vede solo nei fotogrammi del telefono (`video/08-scorrimento-mobile.mp4`), non l'ho misurato; `/ru` esiste ma nella home non c'è un selettore di lingua visibile (non l'ho percorso); modulo di contatto mai inviato (regola dell'incarico); nessun suono (nessun `suono` registrato, la pagina non ha `<video>`/`<audio>`: `video` 0, `canvas` 0 al primo schermo [M]).

## 2. Premio
- Webby 2026, categoria «Best Home Page», People's Voice Winner (`ricerca/vincitori-A.md` §1). Criterio ufficiale della categoria: «Only home page is judged. Sites that set an industry standard of excellence for home page design.» Motivazione individuale non disponibile (la scheda riporta solo un «Five Word Speech» dell'entrant, che non è motivazione della giuria).
- Nota di metodo: l'interpretazione di che cosa abbia fatto vincere il sito non è dedotta dallo stile.

## 3. Chi lo usa e per fare cosa
Chi arriva è un possibile cliente di voli privati (dirigenti, aziende) che vuole capire se l'operatore è serio e contattarlo [L: «private aviation operator with over 5,000 missions completed across 150+ countries»]. Il compito reale è uno solo: «Book the Flight» (un pannello di contatto con quattro campi). Per il nostro progetto il pubblico è diverso (sviluppatori, privacy); il sito vale come studio di primo schermo (T1), di racconto del prodotto a scorrimento (T3) e di pannello d'azione (T4).

## 4. Il percorso, passo per passo
1. **Arrivo, computer** (`foto/001-desktop-arrivo.png`, `video/01-arrivo-desktop.mp4`, `video/m-01-arrivo/`). Sfondo marrone scuro, un oblò d'aereo con la tendina abbassata e al centro in piccolo «JESKO JETS / Private jet charter worldwide». Nessun comando visibile durante l'attesa. La tendina sale (tratto 5 del video, `m-01-arrivo/tratto-5.jpg`): appare il cielo, compaiono la barra in alto e il pulsante «Book the Flight», i due titoli «We are movement» (in alto a sinistra) e «We are distinction» (in basso a destra) entrano sfocati e si mettono a fuoco [F].
2. **Primo schermo a riposo** (`foto/002-desktop-hero-dopo-intro.png`): oblò al centro, «Jesko Jets» scritto nel cielo, a sinistra «Your freedom to enjoy life» e un paragrafo, in basso a destra «SCROLL DOWN / TO START THE JOURNEY», in basso al centro il pulsante a pillola «Book the Flight» con un cerchio con l'aereo. In alto 4 voci (About, Our Fleet, Advantages, Global) a sinistra, telefono e email a destra [F].
3. **Scorrimento** (`video/02-scorrimento-desktop.mp4`, `video/foglio-02a.jpg`, 36 s a ~277 px/s): la camera entra nell'oblò, le nuvole riempiono lo schermo, esce una frase grande («Jesko Jets® is a private aviation operator…») che si legge a righe che si accendono, il cielo vira al crema, il titolo «Fly in Luxury» e il jet Gulfstream visto dall'alto salgono, le ali escono, l'aereo si dissolve in una pianta tecnica (blueprint) con scheda dati (autonomia 11 263 km, 480 nodi, 12 posti…), poi una fascia crema con quattro voci a fisarmonica e foto, una barra con 174 paesi, «DUBAI, UAE» e l'ora locale viva (04:27, 04:28… [F]), poi una tavola partenze nera con città che scorrono («Fly anywhere → Abu Dhabi / Singapore / Sydney»), un biglietto crema con codice a barre «5K+ flights successfully arranged», la parola «Global» enorme che sfuma nel nero, e il piede [F].
4. **Fisarmonica «A better way to fly»** (`foto/003-desktop-benefits.png`, `video/03-accordion-desktop.mp4`): quattro voci (Pets, 24/7 availability, Onboard services, Efficient). Una sola aperta alla volta; clic su «24/7 availability»: la voce aperta si chiude, la nuova si apre (altezza della voce aperta 280 px, chiuse 48 px [M]), e la foto a destra viene sostituita da una nuova che sale dal basso coprendo la precedente [F].
5. **Azione principale: «Book the Flight»** (`foto/006-desktop-book-clic.png`): in basso, fisso, sempre visibile in tutta la pagina. Il clic apre dal basso un pannello bianco «Contact» con Name, Email, Phone, Arriving e una casella di consenso, più un cerchio con X sopra al pannello. Lo sfondo si scurisce (nero al 40% circa) [F, M: `valori/desktop-pannello-contatto-aperto.json`, fondo `#00000066` 83%]. Il pannello non porta il focus dentro (activeElement resta BODY, [M]); **Esc non lo chiude** (nessun cambiamento in 20 s di video, `video/04-pannello-chiusura-esc-desktop.mp4`). Si chiude con la X, in 866 ms visibili.
6. **Invio vuoto** (`foto/009-desktop-invio-vuoto.png`): clic sul cerchio con l'aereo senza dati: compare la bolla nativa del browser («Compila questo campo.», nella lingua del browser) sul campo Name; la casella di consenso risulta `invalid` [M: snapshot]. Non ho inviato dati.
7. **Menu**: al computer le quattro voci sono in alto e ognuna è un collegamento d'àncora. Clic su «Our Fleet» (`video/06-hover-nav-ancora-desktop.mp4`): lo scorrimento arriva a 3600 px (la sezione `#flight`) in circa 1,05 s con rallentamento in coda (campioni 2254, 3147, 3522, 3599, 3600 px a 266, 517, 798, 1048, 1299 ms [M]); l'indirizzo diventa `#flight`.
8. **Ritorno e ricarica**: aprendo direttamente `https://jeskojets.com/#benefits` la pagina atterra a 7200 px, dopo 6 s, che è la cima della sezione; dopo una ricarica con `#benefits` resta a 7200 px [M].
9. **Telefono** (`foto/011-mobile-hero.png`, `foto/012-mobile-menu-aperto.png`, `video/08-scorrimento-mobile.mp4`, `video/foglio-08-mobile.jpg`): le 4 voci diventano un pulsante hamburger in alto a destra (un riquadro con tre righe, 55 px circa, senza nome accessibile [M: snapshot, collegamento senza testo]); aperto, compare una pila di pillole bianche allineate a destra, ognuna con freccia, più email e telefono, e lo sfondo si offusca. Stessa narrazione dell'arrivo e dello scorrimento, ricomposta in verticale; nella sezione globale compare il globo (canvas).

## 5. Come guida la persona
- **Quante cose chiede per schermata**: una a volta, mai due blocchi di testo nello stesso quadro durante il racconto; sempre in vista solo logo/nav e «Book the Flight». [F]
- **Scelta principale**: pulsante a pillola fisso in basso al centro, sempre sullo schermo, in ogni sezione (cambia leggermente tinta con lo sfondo, [F] foto 003/004). [I] È la cosa più persistente di tutto il sito.
- **Dove si è / quanto manca**: nessun indicatore di avanzamento, nessuna barra, nessun capitolo numerato. La nav in alto non evidenzia la sezione corrente (non osservato alcun cambio di stato nelle voci, [F] foto 003 e 004: restano uguali). Il solo indizio è lo scorrimento stesso, la narrazione (finestra, cielo, aereo, terra) e «TO START THE JOURNEY». [I]
- **Indietro**: i collegamenti interni cambiano l'hash e funzionano; il tasto Indietro non l'ho provato.
- **Spiegare**: corto subito (titolo di due parole + una frase), lungo a richiesta solo nella fisarmonica e nella scheda dati. [F]
- **Risposta a ogni azione**: hover con lettere che si scambiano sulle voci (450 ms visibili [M]); pannello che sale; fisarmonica; bolla di errore nativa; un focus visibile non l'ho trovato su link e campi (outline `none` sui collegamenti [M]).
- **Errore / nessun dato**: solo la bolla nativa del browser. Nessuna pagina di conferma osservata (non inviato).
- **Attesa**: la tendina chiusa del caricamento, 4-6 s sulla macchina con cache ignorata (stima da `m-01-arrivo`, comprende la rete).

## 6. L'interfaccia al servizio del compito
- **Colore** [M]: crema `#fff8ed` e marrone scuro `#312726` come coppia di superfici e di testo; nero `#000000` per il finale; bianco `#ffffff` per il testo sulle foto; il blu del cielo e il rosa-oro del jet vengono dalle immagini (quota media 6-25%). Una sola coppia di toni neutri caldi organizza l'intero racconto: il crema è «terra e cabina», il nero «notte e mondo». [I]
- **Carattere** [M]: GT America Expanded (titoli: 72 px al computer, 42 px al telefono, peso 500, spaziatura -5,76 px) e GT America Extended (testo e etichette: 10, 12, 24 px, pesi 500 e 700, maiuscolo per le etichette); il logotipo è un carattere esteso a tratto sottile. Due famiglie dello stesso disegno, larghe: fanno da carattere di marca. [I]
- **Forma** [M]: pulsanti a pillola con raggio 60 px, altezza 48 px (50 al telefono), fondo `#ffffff26`, testo `#312726`; il pulsante principale è una pillola bianca dentro un'altra pillola trasparente con un cerchio con l'icona; il pannello è un rettangolo bianco con angoli arrotondati ~28 px (stima da foto) e un cerchio con X; l'oblò è una forma ovale.
- **Spazi**: margini laterali di 96 px a 1440 (96→1344, [M] da coordinate nelle foto); colonne con grande vuoto; il testo corre a bordo di una colonna stretta (circa 280 px) a sinistra.
- **Movimento**: vedi `movimento.md`. È l'asse del sito: 59 ScrollTrigger, 99 tween, Lenis, Barba, SplitText, Lottie e globe.gl [M: `valori/gsap-scrolltrigger.json`, script caricati].

## 7. Cosa insegna e cosa no
- **Chi deve far capire in cinque secondi un prodotto invisibile** (come il nostro, un agente in un terminale): il sito mostra un solo oggetto-metafora (l'oblò) e lo usa come schermata di caricamento, primo schermo, transizione e logo. Per il progetto: un unico oggetto che porta il tema (non l'oblò) potrebbe far da attesa e da primo schermo.
- **Chi deve mostrare «il prodotto al lavoro»**: qui il prodotto (un volo) si mostra con una camera che si muove nel mondo e con dati (scheda del jet); per noi l'equivalente è la sessione nel terminale; la camera sul testo, non sulle foto.
- **Pannello d'azione sempre a portata**: un pulsante fisso. Utile per T4 (copiare il comando); da non copiare: il pannello non porta il focus dentro, non si chiude con Esc, la X non ha nome accessibile.
- **Cosa non prendere**: lo scorrimento legato (scrub) obbliga a percorrere 10 000 px per leggere cinque frasi; qui il testo da copiare (comandi) non può stare dentro una scena che si muove. Il contrasto della nav sul biglietto crema (testo bianco su crema, [F] foto 004) cade a illeggibile. La descrizione del sito per i motori di ricerca cita «DS Jets», un altro nome [L: `valori/u12-sorgente.json`], difetto di cura.

## 8. Il pubblico, con i livelli
Un solo registro, alto, rarefatto: parla a chi ha fretta e denaro. Nessuna porta per un pubblico diverso, nessun livello tecnico (la scheda dati usa cifre secche: «MAXIMUM OPERATING RANGE 11,263 KM»); chi vuole dettagli ha telefono ed email. [F/L]

## 9. Esperienza e sensazioni
- **Primi cinque secondi**: buio caldo, la tendina chiusa con una frase, poi la tendina sale e si vede il cielo; non c'è niente da fare finché non finisce (circa 4 s).
- **Ritmo**: lungo, lento, cinematografico; una scena ogni 600-900 px di scorrimento.
- **Chi ha il controllo**: lo scorrimento dell'utente governa il tempo (scrub 1:1 o con smorzamento 0,5 e 1,2 s [M]); l'utente non può saltare una scena, tranne con le quattro voci della nav.
- **Con che sensazione si esce**: di aver viaggiato; contatto e voce sono in fondo. [I]
- **Tre aggettivi**: cinematografico, silenzioso, costoso. [I]
- **Tono dei testi**: asciutto, in prima persona plurale («We are movement»), titoli a coppie di due parole, nessuna offerta, nessun prezzo.
- **Per chi non è il suo pubblico** (uno sviluppatore che vuole installare): sentirebbe di essere in una pubblicità; non troverebbe niente da copiare. [I]

## 10. Scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Che sensazione dà | Foto |
|---|---|---|---|---|---|
| struttura | pagina unica di ~10 900 px divisa in sezioni `hero`, `about`, `flight`, `benefits`, `data`, `global` [M] | tutta | una sola strada da percorrere | guidata | 002-005 |
| navigazione | quattro voci d'àncora in alto a sinistra | sempre, desktop | salto a una sezione in ~1 s | sobria | 002 |
| navigazione | hamburger a riquadro + pila di pillole bianche con freccia | telefono, in alto a destra | stesse quattro voci più email e telefono | giocosa, leggibile | 011, 012 |
| navigazione | logo centrale che compare dopo l'uscita dall'oblò | in alto al centro, visibile nei fotogrammi dello scorrimento da circa 1700 px (6 s del video) | punta a `#hero` (collegamento del telefono; al computer non provato) | discreta | 003 |
| avanzamento | nessuno visibile | | | | |
| forma | pulsante «Book the Flight» a pillola doppia | fisso in basso al centro, ovunque | apre il pannello di contatto | invitante, sempre presente | 002-006 |
| risposta | testo a due strati che si scambia al passaggio | voci di nav, link | conferma che si può cliccare | vivace | m-06-hover-solo-nav |
| gesto | fisarmonica a una voce aperta | sezione benefits | mostra un testo e cambia la foto | ordinata | 003, m-03-accordion |
| immagine | oblò con cielo e camera che entra | primo schermo | metafora del viaggio e del titolo | di grande effetto | 001, 002, 013 |
| immagine | jet visto dall'alto che si dissolve in pianta tecnica | sezione flight | passa dal bello al dato | tecnico e di lusso | foglio-02a |
| dati | scheda dati del Gulfstream (autonomia, velocità, posti, cabina) | sezione flight | numeri secchi in maiuscolo | da catalogo | foglio-02a |
| dati | barra «Countries supported 174 / Based in Dubai / Local time 04:28» con ora viva | fondo della fisarmonica | prova di operatività | rassicurante | 003 |
| immagine | tavola partenze «Fly anywhere → Città» che scorre | sezione global | racconto della portata mondiale | da aeroporto | foglio-02a |
| fiducia | biglietto con codice a barre «5K+ flights» | sezione global | una cifra come prova | tattile | 004 |
| tipografia | parola «Global» a 100+ px che sfuma nel nero | fondo pagina | chiude con peso | monumentale | 005 |
| forma | pannello «Contact» a quattro campi in riga + consenso | apre dal basso | raccolta dati minima | pulito | 006 |
| risposta | bolla di errore nativa del browser | invio vuoto | dice il campo mancante | generica, non della marca | 009 |
| testo | piè con copyright, informativa (PDF), crediti dell'agenzia | fondo | obblighi | minimale | 005 |

## 11. Cosa serve al sistema (per sezione del catalogo)
- **Azione primaria** (pulsante a pillola doppia, fisso): stati visti: riposo, aperto-pannello. Mancano: premuto, focus visibile, disabilitato. Misure: raggio 60,0 px, altezza 48 (50 al telefono) [M]. Il pulsante cambia tinta di fondo secondo la sezione ([F] 002 vs 004).
- **Pannello laterale/di fondo**: apertura 851 ms visibili, chiusura 866 ms visibili [M: `video/m-05-pannello-apertura`, `m-04-pannello-chiusura`], entrambe con curva con coda lunga (metà cambiamento entro 150 ms e 100 ms; nove decimi entro 483 e 317 ms). Mancano: focus dentro, Esc, nome della X.
- **Fisarmonica**: una aperta alla volta; durata visibile 885 ms; cambia anche l'immagine a fianco [M].
- **Navigazione ad àncora**: 1,05 s di scorrimento con coda; hash aggiornato; arrivo corretto da link diretto [M].
- **Moduli**: campi senza riquadro (linea verticale a sinistra), etichetta maiuscola sopra, segnaposto con puntini «Type…» [F 006]. Errore: bolla nativa.
- **Colori, caratteri, forme, tempi**: `valori/desktop-*.json`, `valori/mobile-primo-schermo.json`. Limite: la quota di «fondo» è quella del colore sotto le immagini (il primo schermo risulta 92% crema, ma si vede nero-marrone e cielo): vale il testo della sezione 6, non la quota.

## 12. Immagini in movimento, 3D, video, suono
- Nessun video né audio sul computer (`video` 0 [M]). Le immagini (cielo, nuvole, jet, interni) sono WebP/AVIF a sequenza di scorrimento; il globo è disegnato dal vivo con globe.gl (WebGL) nella sezione finale. Se non si caricano: non provato. Il pannello di contatto e le voci della nav funzionano senza il racconto, ma non l'ho provato senza JavaScript.

## 13. Inventario del movimento
Vedi `movimento.md` (inventario completo, con le misure di `movimento-visibile.mjs`).

## 14. Copertura delle 21 dimensioni (`storico/dimensioni.json`)

| Dimensione | Esito | Prova |
|---|---|---|
| impaginazione | osservata: colonne di 96 px di margine, una cosa per schermo, testi lungo il bordo e al centro la scena | 002, 003, 005 |
| navigazione | osservata: 4 àncore + hamburger; nessun indicatore della sezione | 002, 006-vid, 012 |
| avanzamento | **assente verificata** (nessuna barra, nessun capitolo): solo lo scorrimento e la didascalia «To start the journey» | 002-005 |
| colore | osservata e misurata | `valori/desktop-*.json` |
| materiali | osservata: sfumature calde sul fondo dell'oblò, ombre interne dell'oblò, sfocatura sul testo che entra, vetro offuscato dietro al menu telefono, bordo luminoso | 001, 002, 012 |
| forme | osservata e misurata: pillole raggio 60, ovale, cerchi, rettangoli arrotondati | valori pulsanti |
| dimensioni | misurata: titolo 72/42 px, etichette 10-12 px, pulsanti 48-50 px di altezza | valori |
| tipografia | misurata: GT America Expanded/Extended, pesi 500/700 | valori |
| immagini | osservata: fotografia di prodotto e ambiente, render dell'oblò, pianta tecnica | 002, foglio-02a |
| movimento | osservata e misurata: vedi `movimento.md` | video/ |
| interazione | osservata: hover a lettere, fisarmonica, pannello, àncore. Gesti col dito: non provati (solo emulazione) | 03, 06 |
| risposta | osservata: bolla nativa; nessuno stato di conferma visto | 009 |
| parole | osservata: titoli di due parole, tono asciutto | 002, 003 |
| persone | assente verificata: nessuna porta per pubblici diversi; unico contatto un modulo e un numero | 005 |
| dati | osservata: scheda dati, contatori «5K+», «174 paesi», ora viva | foglio-02a, 003 |
| fiducia | osservata: cifre e codici (5 000 missioni, 150 paesi), nessuna fonte né nome di cliente; descrizione per i motori con «DS Jets» | snapshot, u12 |
| aiuto | osservata: fisarmonica con testi lunghi a richiesta; nessun aiuto sul modulo | 003, 006 |
| tecnologie | misurata: Webflow, GSAP 3.13 (ScrollTrigger, CustomEase, SplitText), Lenis 1.2.3, Barba, Lottie 5.12.2, globe.gl, jQuery 3.5.1 | `valori/gsap-scrolltrigger.json` |
| accessibilita | parziale: movimento ridotto emulato, il racconto a scorrimento resta (foto 013); tastiera: Esc non chiude; hamburger e X senza nome; focus invisibile sui link; contrasto cade sul biglietto | 010, 013, snapshot-004 |
| suono | assente verificata: nessun `<audio>`/`<video>`; non registrato con `chrome.mjs suono` | video 0 |
| prestazioni | non misurate (nessuna traccia); pagina con ~11 script esterni, immagini WebP/AVIF; ricarica con cache ignorata: arrivo composto in circa 6-8 s sulla macchina con rete reale | m-01-arrivo |

## 15. Peculiarità
1. **Un solo oggetto che è caricamento, primo schermo e logo**: l'oblò con la tendina. Si alza per aprire il sito, e quando si scorre la camera ci entra dentro. [F]
2. **La camera dentro la scena**: lo scorrimento non sposta la pagina, muove un punto di vista (zoom nell'oblò → nuvole → jet dall'alto → pianta tecnica → cabina → tavola partenze → biglietto → globo). 59 ScrollTrigger, 15 con scrub 1:1, 8 con smorzamento. [M]
3. **Il jet che si dissolve in disegno tecnico**: il passaggio dal bello al dato è una sola dissolvenza continua. [F]
4. **Tavola partenze e biglietto con codice a barre** come forma della prova («5K+ flights»). [F]
5. **Ora locale viva di Dubai** come segnale di operatività. [F/M: 04:27 → 04:32 durante la visita]
6. **Pulsante d'azione doppio a pillola sempre fisso**. [F]
7. Difetti da non copiare: Esc, focus, nomi accessibili, contrasto della nav sul biglietto, descrizione con «DS Jets». [M/F]

## 16. Giudizio (scheda di `giudizio.md`, parti A-D; la parte E vale solo per il prodotto)
**Problemi, per gravità**
- *Importante*: il pannello di contatto non porta il focus dentro, non si chiude con Esc, la X e l'hamburger non hanno nome accessibile (`snapshot-004`, `snapshot-007`). Con tastiera e lettore di schermo il solo comando di tutto il sito è difficile.
- *Importante*: nessun indicatore di dove si è né di quanto manca in 10 900 px; la nav non cambia stato (foto 003, 004).
- *Importante (per noi)*: lo scorrimento legato non lascia leggere né copiare un testo operativo dentro le scene; il testo scorre come una pellicola.
- *Minore*: testo bianco della nav su fondo crema del biglietto, illeggibile per alcuni istanti (foto 004).
- *Minore*: la descrizione per i motori parla di «DS Jets» (u12).
- *Minore*: errore del modulo solo con bolla nativa nella lingua del browser, fuori dal registro del sito (foto 009).

**A. L'idea**: A1 «un volo raccontato come uno zoom: dalla tendina chiusa al globo». A2 la tendina che sale sul cielo (foto 001 → 002, `m-01-arrivo`). A3 che cos'è: sì («Private jet charter worldwide»); per chi: in parte (dalla copia si capisce, ma è implicito); che cosa fare: sì, un pulsante sempre presente. A4 senza nome e logo si riconosce: sì, per l'oblò e per il carattere esteso. A5 prodotto al lavoro: sì, con fotografia e dati; non con una dimostrazione.
**B. Estetica**: B1 sì. B2 sì (crema/marrone/nero + un solo carattere in due larghezze). B3 non fitta: sì. B4 struttura chiara: sì, per scene. B5 inventiva: sì. B6 ritmo: sì (chiaro/scuro, fermo/in moto). B7 non piatta: sì. B8 viva: sì. B9, B10 colori attraenti e in accordo: sì (palette calda e neutra; il blu del cielo è un solo colore vivo, dalle foto). B11 ruoli dei colori riconoscibili: in parte (crema = giorno e terra, nero = notte e mondo; ma l'accento d'azione è bianco e basta). B12 professionale: sì. B13 attuale: sì. B14 cura dei dettagli: in parte (allineamenti e spaziatura ottimi; il testo bianco sul biglietto crema e il «DS Jets» tolgono punti). B15 concetto: sì.
**C. Esperienza d'uso**: C1 dove si è: in parte (no indicatore). C2 prossima azione evidente: sì (pulsante fisso). C3 gli stati si vedono: in parte (hover, aperto; non focus). C4 invoglia a continuare: sì. C5 mostra qualcosa di nuovo: sì (camera continua). C6 convenzioni riconoscibili: in parte (nav, anchor sì; pannello non chiude con Esc). C7 criteri: contenuto sì ma scarno; struttura e navigazione chiara ma senza orientamento; aspetto alto; funzionamento buono con i difetti detti; interattività alta; innovazione alta; esperienza complessiva alta.
**D. Movimento**: D1 nei primi cinque secondi la tendina sale, il cielo compare, i titoli si mettono a fuoco, l'oblò si assesta (`m-01-arrivo`, 4,0 s visibili del tratto 5). D2 risponde a scorrimento (scrub), puntatore (hover a lettere) e clic (pannello, fisarmonica). D3 scopo: raccontare e collegare scene (la camera), rispondere (hover), orientare in modo debole. D4 rimozione: senza lo zoom del primo schermo si perde il significato dell'oblò; senza la sfocatura dei titoli si perde solo bellezza; senza lo scrub delle scene si perde il racconto. D5 qualità: il pannello e la fisarmonica hanno durata visibile di 850-890 ms con la metà del cambiamento in 100-235 ms, cioè rapido all'inizio e lungo in coda; l'ancora scorre per 1,05 s con coda. D6 sì: l'ingresso nelle nuvole dopo l'oblò. D7 sì: movimento, forma ovale e carattere esteso parlano la stessa lingua larga. D8 entrata e uscita: il pannello entra (851 ms) ed esce (866 ms) con un movimento che si vede, senza accorciare l'uscita; la fisarmonica chiude e apre insieme. D9 mouse e tastiera: lo scorrimento è il gesto principale; il pannello solo col clic (non con Esc); la tastiera con Tab non mostra un focus; il dito non è provato.

**Se si scambiano le posizioni**: non si è fatto il giudizio a coppie (non è il compito di questo giro).

## 17. Unità U1-U12 di `categorie.md` §7 (computer e telefono)

| Unità | Osservato |
|---|---|
| U1 primo schermo | Computer: dopo la tendina, un oblò con cielo, due titoli («We are movement» / «We are distinction»), «Book the Flight» in basso al centro; si capisce «charter di jet privati» solo dalla tendina iniziale («Private jet charter worldwide»), non dal primo schermo a riposo (foto 001 e 002). Telefono: stesso schema in verticale, hamburger in alto (foto 011). |
| U2 chi è e che cosa è | «Jesko Jets® is a private aviation operator with over 5,000 missions completed across 150+ countries» (frase grande dopo l'oblò); nessuna dichiarazione di limiti; piè con copyright e informativa PDF; nessuna licenza. Non ufficialità: n/a. |
| U3 navigazione | Quattro àncore, hash che cambia, deep link a `#benefits` atterra a 7200 px e resta dopo ricarica; indietro del browser non provato; logo che punta a `#hero` al telefono; nessuna evidenziazione della sezione corrente. |
| U4 percorso principale | Un solo percorso: «Book the Flight» → pannello Contact (Name, Email, Phone, Arriving, consenso) → invio. Fermato prima dell'invio; invio vuoto → bolla nativa del browser. Nessuna pagina di conferma osservata. |
| U5 parte densa e tecnica | Scheda dati del Gulfstream 650ER (autonomia, velocità, posti, resistenza, bagagli, quota, cabina) in maiuscolo secco su pianta tecnica; nessun codice né tabella. |
| U6 comandi operativi | Fisarmonica a una voce aperta (stati: chiusa +, aperta −), hamburger, pulsante a pillola doppio; nessun «copia», nessuna scheda/tab. Stati mancanti: premuto, focus visibile, disabilitato. |
| U7 movimento che spiega un processo | La camera che entra nell'oblò e percorre il volo è il racconto; controllo: lo scorrimento (scrub 1:1 o smorzato); interruzione: non esiste (si ferma quando si ferma lo scorrimento); movimento ridotto: nessuna variante osservata a 1300 px. |
| U8 senza JS, testo grande, rete lenta | Non provati. Il sito è Webflow; senza JS il racconto non è osservato. |
| U9 parole | Titoli a coppie di due parole, nomi d'azione «Book the Flight», errore: solo la bolla del browser, avvertenze: nessuna, piè: «©2026 JESKO JETS. ALL RIGHTS RESERVED», «PRIVACY POLICY», «MADE BY THE FIRST THE LAST». |
| U10 come dimostra | Cifre («5,000 missions», «174 countries», «5K+ flights»), scheda tecnica, ora locale viva; nessuna fonte, nessun nome di cliente, nessun codice. |
| U11 lingue | hreflang `en` e `ru` (`/ru` risponde 200); nessun selettore visibile nella home; non provato il passaggio né testi lunghi. |
| U12 sorgente | Titolo «Jesko Jets»; description con «DS Jets»; og:title/description/image, twitter:card; nessun canonical; JSON-LD Organization; `robots.txt` sì, sitemap no, llms no (`valori/u12-sorgente.json`). |
