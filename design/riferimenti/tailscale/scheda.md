# Scheda individuale: Tailscale (ID campione 15)

Incarico 03-4, ruolo design-visual. Visita del 2026-12-13, Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, posto `lumo-visita-4`, schermo virtuale; i tempi dei video sono anche della macchina in software). Sigle: **[O]** osservato, **[M]** misurato, **[L]** letto nel DOM o nel sorgente, **[I]** interpretazione. File: `foto/`, `video/`, `valori/`, `movimento-*`.

## 1. Scheda
- Nome: Tailscale. URL iniziale `https://tailscale.com/`, poi `/download` e `/docs/install/linux`. Settore: Developer Tools & APIs. Visitati al computer (1440x900x1) e al telefono (390x844x2, `mobile,touch`, arrivo come mouse).
- Non visto: pagine Prodotto/Prezzi/Clienti, il resto della documentazione, il selettore «Ask AI», la ricerca nella documentazione, console di amministrazione (account), le sezioni «Easy, secure…» con le sue schede IT/Security/DevOps/Engineering (viste solo nel video di scorrimento, non cliccate), il suono (non c'è).

## 2. Premio
Voce «Tailscale: Simple, Secure Connectivity for Devs by Devs»: People's Voice Winner 2026, Developer Tools & APIs (Business Software & Services). Motivazione individuale non disponibile (`ricerca/vincitori-C.md`).

## 3. Chi lo usa e per fare cosa
[I] Persone che amministrano reti o infrastruttura (IT, sicurezza, DevOps, sviluppo) e vogliono collegare dispositivi in modo sicuro: capire se serve, installare in una riga e accedere. Il sito parla anche a chi decide (casi cliente, Aperture per IA, vendite).

## 4. Percorso, passo per passo
1. **Arrivo** (`foto/d-01`, `video/d-arrivo.mp4`): dopo circa 3 s compare un banner di consenso con scrim (stima dalla striscia `movimento-d-arrivo/tratto-2.jpg`); il banner copre il basso dello schermo, **blocca lo scorrimento** (l'altezza del documento misurata era 900) e ha «Reject All» col fuoco già dato.
2. **Rifiuto** (`d-02`, `video/d-cookie-rifiuta.mp4`): un clic su «Reject All»: banner e scrim spariscono in un fotogramma (taglio); la pagina torna scorribile (5682 px).
3. **Primo schermo** (`d-02`): fascia scura di annuncio con testo in maiuscolo a spaziatura larga («EASILY MANAGE AWS ACCESS WITH TAILSCALE. WATCH DEMO →») e collegamenti secondari (Blog, Docs, Download, Contact sales); testata con logo a punti, sei voci (cinque con «+»), Login, «Get started - it's free!» scuro; titolo a 64 px «Maybe don't put it on the public internet.»; paragrafo; «Start connecting devices» + «Contact sales» sottolineato; cinque schede-scheda per prodotto con icona; la prima (Business VPN) è attiva e rossa.
4. **Schede prodotto** (`d-04`, `video/d-schede-prodotto.mp4`): un clic su «Privileged Access» fa diventare viola la scheda e cambia il riquadro sotto (titolo, elenco, schermata del prodotto).
5. **Scorrimento** (`video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-16.png`): «60,000 businesses choose Tailscale» con tre casi e numeri grandi (1,000+, 25x, 90%), striscia di marchi, un riquadro blu con quattro schede (IT, Security, DevOps, Engineering) e uno schermo dimostrativo, tre punti («Installation takes minutes», «Switching is easy», «Bridge hybrid environments»), «Developer approved, But don't just take our word for it.» con messaggi presi da X, griglia di oltre cento integrazioni, chiusura «Secure your networking using identity with Tailscale», piè di pagina a cinque colonne.
6. **Menu Platform** (`d-03`, `video/d-menu-platform-apri-chiudi.mp4`): un clic apre un pannello bianco a tre colonne («Meet Tailscale», «Products», anteprima di Aperture) con una striscia «Bring Tailscale to work» e il pulsante «Make the case»; Esc lo chiude e rimette il fuoco su «Platform».
7. **Download** (`d-05`, `d-06`): sfondo verde scurissimo; cinque grandi riquadri (macOS, iOS, Windows, Linux evidenziato in bianco: il sistema è riconosciuto, Android); sotto «Install with one command» e `curl -fsSL https://tailscale.com/install.sh | sh` in un riquadro chiaro a spaziatura fissa con il tasto copia; «View script source» (GitHub) e «refer to our documentation». Il clic su copia cambia l'icona in una spunta (foto `d-06`); la spunta torna icona entro 2,5 s (letto dal DOM).
8. **Documentazione** (`d-07`, `m-01`): tre colonne (indice, articolo, «On this page»), ricerca, briciole, «Last validated: Jan 5, 2026», «Copy as Markdown», «View as Markdown», blocchi di codice, riquadro verde con spiegazione di `curl | sh` e alternativa, pulsante flottante «Ask AI».
9. **Telefono** (`m-01`, `m-02`, `m-03`): testata con logo e un pulsante scuro con tre linee (senza nome accessibile nel DOM), banda di annuncio più alta; le schede prodotto diventano un elenco con la prima come pillola rossa; il menu si apre sotto la testata con voci a «+», e «Login» e «Get started» in fondo.

## 5. Come guida la persona
- [O] Due azioni in testata e due sotto il titolo; nella pagina di download la scelta principale è il riquadro del sistema e, subito sotto, il comando da copiare.
- [O] Il sistema operativo è riconosciuto (Linux evidenziato in `d-05`), il comando è uno solo, l'origine dello script è dichiarata («View script source» verso il repository) e la documentazione spiega il rischio di `curl | sh` e dà l'alternativa (`d-07`).
- [O] Orientamento: nella documentazione, indice a sinistra con la voce attiva, «On this page» a destra, briciole; nella home nessun indicatore.
- [O] Risposta ai comandi: scheda attiva cambia colore per prodotto; copia → spunta; pannelli aperti con aria; il fuoco torna al pulsante dopo Esc.
- [O] Errori: nessuno incontrato.
- Tempo: nessuna attesa percepita oltre al banner dopo ~3 s.

## 6. L'interfaccia al servizio del compito
- [M] Fondo caldo-grigio `#f9f7f6` (69%) e bianco (20%), testo `#2e2d2d`; accenti **per prodotto**: rosso `#d04841` (Business VPN), viola (Privileged Access), blu (Securing AI), verde (Infra access), violetto (Zero Trust); la pagina download è verde scurissimo `#082429` con riquadri `#0d4b3b` (`valori/d-hero-valori.json`, `d-download-valori.json`).
- [M] Caratteri: Inter 400/500/600 per tutto il testo (64 px il titolo, 20 px il testo, 14-16 px i comandi) e una spaziatura fissa «MDIO» 500 in maiuscolo con spaziatura 0,6-0,7 px per etichette e fascia di annuncio (12-14 px); SF Mono 13-16 px nei blocchi di codice.
- [M] Forme: pulsanti rettangolari con raggio 8 px (6 px su download e docs), alti 36 px; schede di prodotto con raggio ampio; riquadri-sistema operativo con raggio ~8 px.
- [I] Il colore appartiene al prodotto (ogni linea di prodotto ha il suo), il resto è neutro e tecnico; il carattere a spaziatura fissa in maiuscolo dichiara «strumento da terminale».

## 7. Cosa insegna
- Chi deve far installare da riga di comando (come lumo-cli): **un comando solo, riconoscimento del sistema, tasto copia con spunta, origine dello script dichiarata, alternativa spiegata** (`d-05`, `d-07`). Chi installa ha tre uscite: il riquadro, il codice sorgente, la documentazione.
- Chi deve dare documentazione a persone e a modelli: **«Copy as Markdown» e «View as Markdown»** in testa all'articolo, `llms.txt` presente, indice a sinistra e «On this page» a destra.
- Chi deve mostrare più prodotti: **un colore per prodotto** che compare nella scheda attiva, nell'etichetta «PRODUCT» e nei puntini.
- Da **non** prendere: banner di consenso modale che blocca la lettura per i primi secondi; comando di installazione che al telefono esce dal riquadro (si legge solo scorrendo di lato, `m-01`); pulsante del menu al telefono senza nome accessibile.

## 8. Il pubblico, con i livelli
[I, nessun dato] Primo livello: chi decide, riceve titolo e casi con numeri; secondo: chi valuta, schede prodotto e integrazioni; terzo: chi installa, pagina Download e Docs, con terminologia tecnica senza spiegazioni nella home («Zero Trust», «PAM», «CI/CD»).

## 9. Esperienza e sensazioni
- Primi 5 secondi: titolo con battuta («Maybe don't put it on the public internet.»), poi il banner che toglie la scena per un attimo. Ritmo: pacato, informativo; controllo: pieno (il banner è l'unico ostacolo).
- Tre aggettivi: sobrio, tecnico, amichevole. Tono: frase breve e ironica nel titolo, linguaggio da ingegnere altrove.
- Perché serve: chi amministra reti diffida del linguaggio da marketing; il tono ironico alleggerisce senza promettere troppo. A chi non è del mestiere dà poco («PAM» senza spiegazione).

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| fiducia | Banner di consenso con rifiuto in evidenza e fuoco già sul rifiuto | arrivo, dopo ~3 s | scelta onesta, ma blocca la lettura | corretta, un po' invadente | `d-01`, `d-02` |
| tipografia | Fascia di annuncio in maiuscolo a spaziatura fissa e larga | in cima ad ogni pagina | segnala novità senza spingere | tecnica | `d-02` |
| navigazione | Voci con «+» e pannello a tre colonne con anteprima di prodotto | testata | trovare prodotti e documenti | ampia | `d-03` |
| struttura | Cinque schede-prodotto che cambiano il riquadro sotto | primo schermo | un prodotto per volta nello stesso posto | ordinata | `d-04` |
| colore | Un colore per prodotto nella scheda attiva | primo schermo | riconoscere dove sei | vivace nel neutro | `d-02`, `d-04` |
| dati | Numeri grandi dei casi (1,000+ ore, 25x, 90%) | scorrimento | prova con cifre | sicura | `video/fotogrammi-scroll/foglio-16.png` |
| gesto | Schede IT/Security/DevOps/Engineering su un riquadro blu | scorrimento | stesso prodotto spiegato a quattro mestieri | rassicurante | `video/fotogrammi-scroll/foglio-16.png` |
| fiducia | Messaggi presi da X con nome e foto | «Developer approved» | prova sociale non filtrata dall'azienda | credibile | `video/fotogrammi-scroll/foglio-16.png` |
| immagine | Griglia di oltre cento loghi di integrazioni | scorrimento | prova di compatibilità | ordinata | `video/fotogrammi-scroll/foglio-16.png` |
| gesto | Riquadro con il comando da copiare | `/download` | installare in un gesto | immediata | `d-05` |
| risposta | Tasto copia che diventa spunta | `/download` | conferma che la copia è avvenuta | discreta | `d-06` |
| fiducia | «View script source» verso il repository | `/download` | permette di verificare lo script | onesta | `d-05` |
| aiuto | Riquadro verde che spiega `curl | sh` e dà l'alternativa | docs | affronta il dubbio principale | maturo | `d-07` |
| navigazione | Indice a sinistra, «On this page» a destra, briciole | docs | orientarsi in un testo lungo | solida | `d-07` |
| aiuto | «Copy as Markdown» / «View as Markdown» / «Ask AI» | docs | leggere con un modello | contemporanea | `d-07` |
| navigazione | Menu telefono a voci con «+» e azioni in fondo | telefono | tutte le voci in colonna | chiara | `m-03` |
| struttura | Schede prodotto come elenco di pillole al telefono | telefono | versione ridotta, la prima come pillola rossa | compatta | `m-02` |

## 11. Cosa serve al sistema (catalogo)
Pulsante scuro 36 px raggio 8 (riposo); collegamento sottolineato; fascia di annuncio a spaziatura fissa; voce di menu con «+» e pannello (aperto/chiuso, fuoco); schede-prodotto selezionabili (selezionata/non selezionata, colore per prodotto); riquadro di codice con tasto copia (riposo, copiato); riquadro-avviso verde nelle docs; indice laterale e «On this page»; tabella di sistema operativo con riconoscimento; banner di consenso modale; menu telefono con «+»; briciole. Stati non visti: pressione, errore, indice che si chiude al telefono. Misure: `valori/`.

## 12. Immagini in movimento, 3D, video, suono
Nessun video né canvas né 3D (`videos:0`, `canvas:0`); 150 SVG [L]; schermate di prodotto in immagini; una striscia di marchi che scorre in modo continuo (`animate-scroll`, 150 s, lineare, 1 elemento) [L]. Suono: assente. Se le immagini non si caricano restano testi e schede.

## 13. Inventario motion
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
1. **impaginazione** [O]: contenitore ampio (~1300 px), fasce a tutta larghezza alternate (chiaro, bianco, blu, verde scuro nel download), tre colonne in docs; telefono una colonna con code block scorrevole di lato; pagina alta 5682 px al computer.
2. **navigazione** [O]: fascia di annuncio + testata + pannelli; menu a tre colonne; docs con tre colonne; telefono: pulsante con tre linee e pannello.
3. **avanzamento** [O]: assente nella home; nelle docs «On this page» evidenzia la voce (solo visto statico).
4. **colore** [M]: `valori/d-hero-valori.json` (neutri + rosso `#d04841`), `d-download-valori.json` (verde scuro `#082429`, `#0d4b3b`), `d-docs-valori.json` (bianco 83%, verde chiarissimo `#f0fdf4` per l'avviso); un solo tema; tema scuro non osservato.
5. **materiali** [O]: ombre leggerissime sulle carte, bordi `#eeebea`, scrim grigio sotto banner e menu; nessuna sfocatura, nessuna grana.
6. **forme** [M]: raggio 8 px (6 px su download/docs), pulsanti rettangolari; schede grandi con raggio ~16-24 px (visivo); pillole per i marchi e al telefono per la scheda attiva.
7. **dimensioni** [M]: h1 64 px (40 al telefono), testo 20/16/14 px, etichette 12-14 px, pulsanti 36 px.
8. **tipografia** [M]: Inter + MDIO (spaziatura fissa, maiuscolo, 12-14 px, spaziatura 0,6-0,7) + SF Mono nei blocchi (14-16 px).
9. **immagini** [O]: schermate di prodotto in cornici, icone SVG, marchi dei clienti, foto degli autori dei messaggi, nessuna fotografia ritagliata; quota media 11%.
10. **movimento** [M]: `movimento.md`.
11. **interazione** [O]: clic su schede, su menu, sul tasto copia; tastiera Esc sul menu desktop; il menu telefono non si è chiuso con Esc (un tentativo).
12. **risposta** [O]: spunta di copia, cambio colore della scheda, scrim del banner, pannello.
13. **parole** [O]: titolo con battuta, azioni «Get started - it's free!», «Start connecting devices», «Make the case»; errori non incontrati.
14. **persone** [O]: foto e nomi degli autori dei messaggi X.
15. **dati** [O]: numeri dei casi, «60,000 businesses», «Over 100 integrations».
16. **fiducia** [O]: casi con cifre, messaggi da X, «View script source», avviso su `curl | sh`, «Last validated» nelle docs, codice aperto del repository dello script.
17. **aiuto** [O]: documentazione, «Ask AI», «Copy as Markdown», FAQ non viste nella home.
18. **tecnologie** [L]: pagina Next-like con `data-scroll-behavior="smooth"` (scorrimento fluido nativo: `scroll-behavior: smooth` in `<html>`), 150 SVG; font MDIO e Inter; nessuna libreria di animazione globale (`gsap`, `lenis` assenti).
19. **accessibilità** [O/L]: movimento ridotto: resta in corso la striscia dei marchi (150 s) e non ci sono regole `@media (prefers-reduced-motion)` nei fogli leggibili; il pulsante del menu al telefono non ha nome nel DOM (`button` senza etichetta); l'albero ha pulsanti per le schede prodotto con nome completo; il fuoco torna al pulsante dopo Esc nel menu desktop; il banner dà il fuoco a «Reject All».
20. **suono** [O]: assente.
21. **prestazioni** [L]: SSR con ≈10.350 caratteri di testo, 300 KB di HTML; peso totale e tempi di rete non misurati.

## 15. Peculiarità
1. **Il comando di installazione come oggetto della pagina**: sistema riconosciuto, un comando, tasto copia con spunta, collegamento al sorgente dello script e spiegazione del rischio (`curl | sh`) nella documentazione, con la sua alternativa.
2. **«Copy as Markdown» / «View as Markdown»** in testa alle pagine di documentazione e un `llms.txt`: la pagina si offre anche a un modello.
3. **Colore per prodotto** che compare nella scheda attiva, nelle etichette e nelle icone.
4. **Messaggi dell'utenza in forma originale** (testo preso da X, con nome e foto) al posto delle citazioni redazionali.
5. **Fascia di annuncio a spaziatura fissa in maiuscolo**, che porta la voce del terminale nel sito.

## 16. Lacune e blocchi
Nessun blocco anti-bot. Lacune: schede IT/Security/DevOps/Engineering non cliccate; pagine Pricing e Customers; stati di pressione; indice di docs al telefono; tempi di apparizione del banner (stima dalla striscia); suono assente quindi non applicabile; movimento ridotto provato solo al computer; rete lenta e JS spento non provati.

## 17. Le 12 unità (U1-U12)
- **U1**: [O] titolo «Maybe don't put it on the public internet.»; che cosa è: piattaforma di connettività Zero Trust (sottotitolo); azione principale: «Start connecting devices» sotto il titolo e «Get started - it's free!» in testata. Telefono: titolo a tre righe, paragrafo, due azioni (`m-02`).
- **U2**: [O] chi è: logo e nome; fascia che richiama AWS; ufficialità: «Powered by Ketch» nel banner (strumento di terze parti), «WireGuard is a registered trademark of Jason A. Donenfeld» nel piè di pagina [L, foglio di scorrimento]; limiti: non dichiarati in home.
- **U3**: [O] fascia + testata + piè di pagina a cinque colonne; briciole nelle docs; indietro/ricarica: normali; il banner ritorna solo senza scelta salvata (non verificato).
- **U4**: [O] percorso principale per chi installa: home → Download → comando → docs: quattro passi; errori: nessuno incontrato; attesa: nessuna.
- **U5**: [O] la parte più densa: pagina «Install Tailscale on Linux» con comandi, riquadro verde, «On this page» di 12 voci; i blocchi di codice sono in rosso e grigio su fondo chiarissimo (`d-07`).
- **U6**: [O] comandi: tasto copia (riposo/copiato), schede prodotto (selezionata/non), pannello di menu, voci con «+», ricerca nelle docs; selettori di sistema operativo come collegamenti a pagine proprie.
- **U7**: [O] movimento che spiega un processo: nessuno (le schermate di prodotto sono immagini); lo scorrimento dei marchi e il cambio delle schede sono decorativi/orientativi.
- **U8**: [L] senza JS: l'HTML del server ha ≈10.350 caratteri di testo (titolo, schede, casi); testo grande e rete lenta non provati.
- **U9**: [O] titoli ironici e diretti; azioni piene di verbo; piè di pagina con link legali, «Your privacy choices» e marchi registrati; il banner usa «Reject All / Customize Settings / Accept All».
- **U10**: [O] casi cliente con cifre, messaggi da X, codice dello script e sorgente aperto del client (link a GitHub nel piè di pagina), «Last validated: Jan 5, 2026» nella docs; nessuna versione del client visibile in home.
- **U11**: [L] una lingua (en): `<html lang="en">`, nessun `hreflang`; selettore lingua non visto.
- **U12**: [L, `curl` 13/12/2026, non è una visita] titolo «Tailscale | Secure Connectivity for AI, IoT & Multi-Cloud»; description 160 caratteri; canonical `https://tailscale.com`; hreflang nessuno; Open Graph con immagine 1200x628; Twitter Card `summary_large_image` con immagine diversa (`/files/images/og-image.png`); JSON-LD nessuno (nel sorgente della home); `robots.txt` 200 (consente tutto, con regola per `atlassian-bot`); `sitemap.xml` 200 (161 KB); `llms.txt` 200 (415 byte, con descrizione e collegamenti alla documentazione).

## 18. Scheda di giudizio (A-D)
**A. L'idea.** A1 «Un'infrastruttura tecnica spiegata da gente che sa farla con una battuta e senza trucchi.» A2 Il riquadro con il comando e la spunta di copia. A3 Cos'è: sì; per chi: in parte (IT, sicurezza, DevOps nominati nel riquadro blu, non nel primo schermo); che fare: sì. A4 Coprendo il logo: sì, per il titolo ironico e le schede-prodotto colorate; il genere (SaaS B2B) è affollato. A5 Prodotto al lavoro: sì, in immagini di schermate; nessuna dimostrazione viva.

**B. Estetica.** B1 sì. B2 sì (Inter e neutri, accenti per prodotto). B3 sì. B4 sì. B5 in parte: l'impianto è convenzionale; le schede-prodotto colorate sono la trovata. B6 sì (fasce chiare, bianche, blu, verdi). B7 in parte: la parte alta è piatta. B8 in parte: poco movimento. B9 sì. B10 sì. B11 sì: il colore ha il ruolo di dire il prodotto. B12 sì. B13 sì. B14 in parte: il banner a 3 s copre il primo schermo; al telefono il comando di installazione esce dal riquadro (`m-01`); il pulsante del menu senza nome. B15 sì: «l'infrastruttura come cosa normale».

**C. Esperienza.** C1 sì. C2 sì. C3 sì (copia, schede, menu). C4 sì. C5 in parte (tasto «Copy as Markdown» è raro nel genere). C6 sì (convenzioni intatte). C7 contenuto: concreto; struttura e navigazione: chiara; aspetto: pulito; funzionamento: stabile; interattività: moderata; innovazione: documentazione per modelli; esperienza complessiva: solida (criteri della categoria non letti).

**D. Movimento.** D1 senza toccare nulla: nel primo schermo nulla si muove salvo il banner e lo scrim; la striscia di marchi scorre più in basso. D2 risponde ai gesti: schede e pannelli con tempi brevi. D3 scopo: rispondere (spunta), orientare (colore della scheda), collegare (pannello). D4 rimozione: senza il cambio colore della scheda si perde la lettura di quale prodotto è attivo (significato); senza la striscia dei marchi si perde carattere. D5 qualità: pannello 288 ms visibili con metà a 88 ms (apertura quasi scattante); schede 150 ms, metà a 83 ms; menu telefono 233 ms (apertura) e 338 ms (chiusura da pulsante). D6 momento da ricordare: nessun movimento; il ricordo è il comando con la spunta. D7 stesso linguaggio: sì, movimento minimo come la tipografia tecnica. D8 entrata/uscita: pannello desktop: entra in ≈ 100-250 ms e **esce con un taglio** (un fotogramma, `movimento-d-menu.txt`); banner: **esce con un taglio**; menu telefono: entra 233 ms, esce 338 ms (uscita più lunga: caso diverso dalla convenzione). D9 input: Esc chiude il menu desktop ma non il menu telefono; il tasto copia funziona con mouse (tastiera non provata).

**E.** Non si applica.

## 19. File
`foto/` (10), `video/` (9 + fotogrammi), `valori/` (9 misure), `movimento-*`, `movimento.md`, `osservazioni.json`.
