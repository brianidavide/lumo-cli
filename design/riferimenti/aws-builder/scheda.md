# Scheda individuale: AWS Builder Center (ID campione 16)

Incarico 03-4, ruolo design-visual. Visita del 2026-12-13, Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, posto `lumo-visita-4`, schermo virtuale, grafica in software). Sigle: **[O]** osservato, **[M]** misurato, **[L]** letto dal DOM o dal sorgente, **[I]** interpretazione. File: `foto/`, `video/`, `valori/`, `movimento-*`.

## 1. Scheda
- Nome: AWS Builder Center. URL iniziale `https://builder.aws.com/`, poi un articolo (`/content/3NO08PQV…/build-an-ai-observability-agent-with-kiro-grafana-and-docker`). Settore: Developer Tools & APIs. Computer 1440x900x1 e telefono 390x844x2 `mobile,touch` (arrivo come mouse).
- **Lingua dell'interfaccia**: l'interfaccia mi è stata servita in italiano (`<html lang="it">` nel browser, `lang="en"` nel sorgente da `curl`), perché il Chrome della skill ha il locale italiano; i contenuti (titoli, articoli) restano in inglese. Non ho scelto io la lingua: lo dichiaro come condizione della visita.
- Non visto: accesso (la parte «Accedi» non è stata attraversata), pagine Hackathon/Toolbox/Workshops/Eventi/Spazi, creazione di contenuti, il selettore del menu «Altro» al telefono, la pagina Impostazioni, le schede Builder/Eventi/Spazi/Workshops dei risultati di ricerca (viste solo le schede), il suono (assente).

## 2. Premio
Webby Winner 2026, Developer Tools & APIs (Business Software & Services); la scheda del premio indica anche un Honoree in Best Community Engagement (non letto a fondo). Motivazione individuale non disponibile (`ricerca/vincitori-C.md`).

## 3. Chi lo usa e per fare cosa
[I] Sviluppatori e studenti che usano AWS: leggere articoli tecnici, seguire autori, partecipare a hackathon ed eventi, iscriversi a «spazi». Chi non ha un account vede il flusso pubblico e può cercare.

## 4. Percorso, passo per passo
1. **Arrivo** (`foto/d-01-primo-schermo.png`, `video/d-arrivo.mp4`): banner di consenso in basso (scuro, testo bianco; «Accept» arancione pieno, «Decline» e «Customize» a contorno; ordine di peso: Accept prima e più evidente) con la pagina visibile e scurita dietro; barra superiore con logo AWS, mosaico di quadrati colorati, «Builder Center» in carattere a spaziatura fissa, ricerca, quattro icone, «Accedi» nero; navigazione laterale a sinistra; al centro un titolo scritto come codice «if building: start_here()» (la parola `if` in viola) e «Join now»; sotto «Spotlight» con carosello e sei punti; colonna destra «Spazi» con schede iscrivibili.
2. **Rifiuto** (`video/d-cookie-rifiuta.mp4`): un clic su «Decline» chiude il banner in un fotogramma.
3. **Caricamento a scheletri**: nei primi secondi la colonna destra mostra barre grigie pulsanti prima dei contenuti (`movimento-d-arrivo/tratto-2.jpg`).
4. **Scorrimento** (`video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-20.png`): flusso di articoli (autore, titolo, riassunto, immagine, etichette `#`, mi piace/commenti/condividi/salva), card verde «Il quiz su AWS Amplify» (sfida del fine settimana), sondaggi inseriti nel flusso, pulsante «Carica altro» in fondo e piè di pagina (pagina alta 11.348 px).
5. **Articolo** (`d-02`, `d-03`, `d-04`): briciole, diagramma, titolo grande, riassunto, autore con distintivo «Community Builder», date, azioni; 7 blocchi di codice con numeri di riga, barra di scorrimento orizzontale e un tasto «Copia» per blocco che mostra «Codice copiato» con spunta verde; colonna destra «Esplora altri articoli» (`d-03`); la colonna destra in prima battuta dice «Caricamento suggerimenti in corso».
6. **Ricerca** (`d-05`, `d-06`): scrivendo «lambda» si apre senza Invio un pannello a schede (Articoli, Builder, Eventi, Spazi, Workshops) con un caricatore a mosaico, poi i risultati con autore, età, titolo, riassunto, miniatura, etichette; ogni voce ha «Traduci».
7. **Telefono** (`m-01`, `m-02`): barra con logo e ricerca e «Altro ▾»; sotto, una riga con il pulsante del menu; il menu laterale si apre sotto la barra, con le stesse voci della versione ampia (Pagina principale, Apprendimento, Crea, Connettiti, Programmi della community…).

## 5. Come guida la persona
- [O] La scelta principale cambia con il compito: «Join now» (nuovi), la ricerca (cercatori), i riquadri «Spotlight» e il flusso (lettori). Nessuna scelta domina: la pagina è un portale con molte porte (circa 213 collegamenti nella home).
- [O] Orientamento: navigazione laterale con voce attiva evidenziata (fondo lilla `#ecddff`), briciole negli articoli, sezioni «Novità»/«Nuovo» con etichette tratteggiate; non c'è un indice «in questa pagina» negli articoli.
- [O] Risposta ai comandi: ricerca con anteprima senza Invio, caricatore, tooltip «Codice copiato», azioni di appartenenza (Iscriviti), mi piace/commenti con numeri; errore: non incontrato.
- [O] Attese: scheletri e «Caricamento suggerimenti in corso»; nel video gli scheletri della colonna destra pulsano da 1,4 s fino ad almeno 7,6 s dopo l'avvio della registrazione (`movimento-d-arrivo.txt`, tratti 2-6); il contenuto era comparso al momento della foto, circa 6 s più tardi; tempi condizionati dalla macchina in software.
- [O] Corto subito, lungo a richiesta: riassunto di due righe nel flusso, articolo intero a un clic.

## 6. L'interfaccia al servizio del compito
- [M] Fondo bianco (89% del primo schermo), testo `#080808`, **verde acido `#6ee750`** (10% nel primo schermo: la card della sfida e il mosaico del marchio), **lilla `#ecddff`** per la voce attiva, arancio `#ff9900` solo sul pulsante «Accept» del banner, banner `#151c27` (`valori/d-hero-valori.json`, `d-con-banner-valori.json`).
- [M] Caratteri: `Ember Modern Text UI` 400/500 a 16-18 px per il testo, e **`Ember Modern Mono` 400 per titoli, etichette e voci di menu** (40 px nel primo titolo, spaziatura −0,6 px; 24/18/16 px altrove); nel banner `Amazon Ember` 14/21 px; nei blocchi di codice `Ember Modern Mono` 12 px.
- [M] Forme: **angoli vivi** (raggio 0) per i pulsanti neri alti 34 px e 44 px («Join now», «Accedi»); raggio 2 px nei pulsanti del banner (altezza 32 px); etichette dei distintivi (`AWS Hero`, `Community Builder`) arancio `#ff6200` e nero `#242424` alte 20 px.
- [I] Il monospazio per i titoli e il mosaico di quadrati colorati (il marchio «builder» fatto di pixel) dichiarano il codice come cultura; il bianco e i neri pieni tengono la lettura densa leggibile.

## 7. Cosa insegna
- Chi deve mostrare **codice dentro un testo**: blocco con numeri di riga, barra di scorrimento orizzontale, tasto copia per blocco e **un tooltip «Codice copiato» con spunta verde** accanto al tasto (`d-04`).
- Chi deve far scoprire contenuti: **ricerca che mostra le schede dei risultati mentre si digita**, divisa per tipo (Articoli, Builder, Eventi, Spazi, Workshops).
- Chi deve servire più lingue: **interfaccia nella lingua del browser, contenuto nella lingua originale e «Traduci» su ogni voce** (T12): lo strato dell'interfaccia e quello del contenuto sono separati.
- Chi deve mostrare chi scrive: **distintivi di ruolo accanto al nome** («Community Builder», «AWS Hero»).
- Da **non** prendere: banner che chiede di accettare con pulsante pieno e «Decline» a contorno (peso diverso); titolo in codice a 40 px che occupa la riga alta e ripete una battuta di sviluppatore (funziona solo per questo pubblico); una colonna destra che resta a scheletri per oltre 6 s (su questa macchina); 213 collegamenti nella home senza gerarchia.

## 8. Il pubblico, con i livelli
[I, nessun dato] Primo livello: studenti («Studenti», «Student Builders»). Secondo: sviluppatori che leggono articoli. Terzo: Community Builders e Heroes che scrivono. Il sito li separa nel menu laterale («Apprendimento», «Crea», «Connettiti», «Programmi della community») e nelle etichette dei distintivi.

## 9. Esperienza e sensazioni
- Primi 5 secondi: un portale pieno, un po' rumoroso, con scheletri di caricamento; il titolo in codice dà un sorriso. Ritmo: lento a caricarsi, veloce a leggere. Controllo: pieno.
- Tre aggettivi: denso, comunitario, funzionale. Tono: amichevole e da sviluppatore («if building: start_here()»).
- Perché serve: chi sviluppa ama il codice e la densità; a chi non programma dà poco appiglio e molti collegamenti.

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| tipografia | Titolo scritto come codice con `if` colorato | primo schermo | dice «per chi scrive codice» | spiritosa | `d-01` |
| navigazione | Navigazione laterale con voce attiva lilla e sottosezioni | sinistra, sempre | orientarsi in sezioni | solida | `d-01` |
| struttura | Tre colonne: navigazione, flusso, «Spazi» | home | più cose in una vista | densa | `d-01` |
| immagine | Mosaico di quadrati colorati nel marchio | testata | identità «builder» fatta di pixel | giocosa | `d-01` |
| gesto | Carosello «Spotlight» con pausa, frecce e punti | home | sfoglia le segnalazioni | controllabile | `d-01` |
| risposta | Scheletri grigi pulsanti e «Caricamento suggerimenti in corso» | caricamento | dice che arriva altro | paziente | `movimento-d-arrivo/tratto-2.jpg` |
| aiuto | Ricerca con schede dei risultati senza Invio | testata | cercare per tipo | immediata | `d-06` |
| risposta | Caricatore a mosaico nel pannello di ricerca | durante la ricerca | attesa con il marchio | coerente | `d-05` |
| dati | Contatori di mi piace e commenti, iscritti agli spazi | flusso, spazi | segnali sociali | vivace | `d-01`, `d-06` |
| fiducia | Distintivi «AWS Hero», «Community Builder» accanto al nome | flusso | chi parla | autorevole | `d-03` |
| parole | «Traduci» su ogni voce | flusso, ricerca | cambiare lingua di un contenuto | pratica | `d-06` |
| risposta | Tooltip «Codice copiato» con spunta | articolo | conferma della copia | netta | `d-04` |
| struttura | Blocchi di codice con numeri di riga e scorrimento orizzontale | articolo | leggere comandi lunghi | tecnica | `d-03` |
| struttura | Sondaggi inseriti nel flusso | flusso | partecipare senza uscire | leggera | `video/fotogrammi-scroll/foglio-20.png` |
| gesto | «Carica altro» invece dello scorrimento infinito | fondo del flusso | controllo di quando si carica | prevedibile | `video/fotogrammi-scroll/foglio-20.png` |
| fiducia | Banner di consenso con Accept pieno e Decline a contorno | primo schermo | scelta, con un peso diverso | invadente | `d-01` |
| navigazione | Menu laterale a tendina al telefono con Esc che chiude | telefono | accesso alle sezioni | ordinata | `m-02` |

## 11. Cosa serve al sistema (catalogo)
Barra superiore con ricerca e azioni; navigazione laterale con voce attiva, sezioni apribili e etichette «Novità»/«Nuovo»; pulsante nero ad angoli vivi (34/44 px) e pulsante di consenso arancione; carosello con pausa, frecce e punti; scheda di contenuto (autore, titolo, riassunto, etichette, azioni); blocco di codice con numeri di riga, tasto copia e tooltip; pannello di ricerca a schede; caricamento a scheletri e caricatore a mosaico; sondaggio; distintivi di ruolo; menu laterale al telefono (aperto/chiuso). Stati non visti: «Iscriviti» attivo, «mi piace» attivo, errori. Misure: `valori/`.

## 12. Immagini in movimento, 3D, video, suono
Nessun video, canvas o iframe (`videos:0`, `canvas:0`, `iframes:0`); immagini di copertina e diagrammi; un caricatore e il marchio fatti di quadrati colorati. Suono assente. Senza immagini restano testi e schede.

## 13. Inventario motion
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
1. **impaginazione** [O]: tre colonne (navigazione 280 px circa, flusso 680 px, colonna destra ~360 px), tutta in un'unica pagina alta 11.348 px; articolo: colonna testo di 584 px; telefono: colonna unica con barra a due righe.
2. **navigazione** [O]: barra superiore, navigazione laterale con sezioni apribili (`Open side navigation` al telefono), briciole, «Carica altro».
3. **avanzamento** [O]: assente nella home; nessun indice negli articoli.
4. **colore** [M]: bianco 89%, verde `#6ee750`, lilla `#ecddff`, nero; arancio solo nel consenso; un tema (chiaro) osservato; `Impostazioni` esiste (non aperto).
5. **materiali** [O]: nessuna sfumatura né sfocatura; ombre sottili sui pannelli; il banner usa un fondo blu notte quasi opaco.
6. **forme** [M]: angoli vivi per i pulsanti principali, raggio 2 px nel consenso, caratteristica «quadrata» del mosaico.
7. **dimensioni** [M]: titolo 40 px (24 px al telefono), testo 16/18, etichette 12; pulsanti 34, 44 e 32 px (consenso).
8. **tipografia** [M]: Ember Modern Text UI + Ember Modern Mono; nessun maiuscolo continuo.
9. **immagini** [O]: copertine illustrate (diagrammi, grafica vettoriale), foto profilo piccole; quota media 6,5% al computer, 22% al telefono.
10. **movimento** [M]: `movimento.md`.
11. **interazione** [O]: clic su carosello/menu, ricerca che risponde mentre si digita, copia, «Carica altro»; tastiera: Esc chiude il menu al telefono e rimette il fuoco sul pulsante.
12. **risposta** [O]: tooltip di copia, scheletri, caricatore, mi piace con numeri.
13. **parole** [O]: titolo in codice, azioni «Join now», «Accedi», «Iscriviti», «Carica altro», «Traduci»; l'interfaccia segue la lingua del browser mentre i contenuti sono in inglese: mescolanza visibile.
14. **persone** [O]: autore con foto e distintivo in ogni voce; l'uso dei nomi è alto.
15. **dati** [O]: contatori sociali, iscritti agli spazi (54.745, 35.246, 24.470), date degli eventi.
16. **fiducia** [O]: ruoli dichiarati, partecipazione contata; consenso con Accept enfatizzato.
17. **aiuto** [O]: «Traduci», ricerca per tipo, scheda «Spazi» per entrare nelle community; nessuna guida testuale.
18. **tecnologie** [L]: applicazione a rendering lato client (testo del server ≈1.540 caratteri, 139 KB di HTML), JSON-LD 1 blocco, localizzazione dell'interfaccia lato client; nessuna libreria di animazione globale (`gsap` assente).
19. **accessibilità** [O/L]: **con `prefers-reduced-motion: reduce` nessuna animazione in corso** e 97 regole `@media (prefers-reduced-motion)` nei fogli [M/L]; pulsanti con nome (`Open side navigation`, `Copia`); Esc chiude il menu al telefono; angoli e contrasto alti (testo `#080808` su bianco); il carosello ha pausa visibile.
20. **suono** [O]: assente.
21. **prestazioni** [L/O]: contenuti del flusso arrivano per richieste dopo il caricamento; scheletri visibili per oltre 6 s su questa macchina (software, rete non misurata).

## 15. Peculiarità
1. **Il titolo scritto come codice** («if building: start_here()») in carattere a spaziatura fissa, con la parola chiave colorata: la voce del sito è quella del pubblico.
2. **Il marchio e il caricatore fatti degli stessi quadrati colorati**: un mosaico fisso nella barra e lo stesso mosaico che si costruisce durante la ricerca.
3. **«Traduci» per voce**, interfaccia nella lingua del browser e contenuto nella lingua d'origine.
4. **Ricerca per tipo (Articoli, Builder, Eventi, Spazi, Workshops) mentre si digita**.
5. **Distintivi di ruolo** (AWS Hero, Community Builder, User Group Leader) come parte del nome.

## 16. Lacune e blocchi
Nessun blocco anti-bot. Lacune: accesso e funzioni autenticate; «Altro» al telefono; pagine interne diverse dall'articolo; auto-avanzamento del carosello (non rilevato in 14 s, ma il contenitore misurato potrebbe non essere quello giusto); durata dell'animazione del caricatore e degli scheletri (non misurata separatamente); suono assente.

## 17. Le 12 unità (U1-U12)
- **U1**: [O] «Join a community of builders, access AWS tools and services and connect with the teams behind the products. All in one place.»; azione principale «Join now»; secondaria: ricerca; «Accedi» in alto a destra. Telefono: titolo in codice, paragrafo, «Join now», Spotlight (`m-01`).
- **U2**: [O] logo AWS e nome «Builder Center» in testata; ufficialità: è un sito AWS; limiti: «Traduci» per le voci (traduzione automatica non dichiarata come tale nella scheda vista).
- **U3**: [O] navigazione laterale + barra superiore; briciole nell'articolo; ricarica riporta in cima; indietro regolare.
- **U4**: [O] percorso principale per chi legge: home → articolo → codice → copia; per chi partecipa: «Join now» → account (non attraversato).
- **U5**: [O] articolo tecnico con 7 blocchi di codice, immagini di diagramma, testo di 584 px di larghezza (`d-02`, `d-03`).
- **U6**: [O] copia (tooltip), carosello (pausa, frecce, punti), «Iscriviti», «Carica altro», schede di ricerca, menu laterale, sondaggi.
- **U7**: [O] nessun movimento che spieghi un processo: le animazioni sono scheletri e caricatore; il movimento ridotto è rispettato.
- **U8**: [L] senza JS il server dà ≈1.540 caratteri di testo (solo struttura di navigazione): la pagina dipende da JS; testo grande e rete lenta non provati.
- **U9**: [O] titoli in codice, azioni brevi, nessun errore incontrato, «Traduci», piè di pagina con collegamenti legali e «Le tue scelte sulla privacy» (letto nel foglio di scorrimento).
- **U10**: [O] ruoli, contatori e date; blocchi di codice con configurazioni reali e un avviso nel testo («Pin image versions before any shared use»); nessuna versione o fonte formale.
- **U11**: [L/O] interfaccia localizzata dal browser (qui italiano) con contenuti in inglese e «Traduci» per voce; `lang="en"` nel sorgente; nessun `hreflang`; selettore di lingua non individuato nella barra (probabile in Impostazioni: non aperto).
- **U12**: [L, `curl` 13/12/2026, non è una visita] titolo «AWS Builder Center»; description presente (parole d'ordine di community); canonical `https://builder.aws.com`; hreflang nessuno; Open Graph (title, description, url, type, image `/assets/og-one-theme-….png`); Twitter Card `summary_large_image`; JSON-LD 1 blocco; `robots.txt` 200 (Allow `/`, Disallow `/profile/`, indica `sitemaps/sitemap.xml`); `sitemap.xml` e `llms.txt` rispondono 200 ma restituiscono l'applicazione (pagina HTML), cioè il file non esiste in quel percorso.

## 18. Scheda di giudizio (A-D)
**A. L'idea.** A1 «Un portale in cui si costruisce insieme, con la voce di chi scrive codice.» A2 Il titolo in codice e il tooltip «Codice copiato». A3 Cos'è: sì; per chi: sì («builders»); che fare: in parte («Join now» o cercare). A4 Coprendo il logo: sì, per il mosaico e il carattere a spaziatura fissa. A5 Prodotto al lavoro: non è un prodotto, è un flusso di contenuti reali; la ricerca e il codice si vedono in azione.

**B. Estetica.** B1 in parte (tre colonne dense). B2 sì. B3 no: è fitta (213 collegamenti, tre colonne). B4 sì (navigazione laterale chiara). B5 sì (mosaico, titolo in codice). B6 in parte (monotona nel flusso). B7 sì. B8 in parte (scheletri e carosello). B9 sì (verde acido e lilla su bianco). B10 in parte: il verde acido e l'arancio del consenso non stanno insieme. B11 sì (lilla = voce attiva; verde = sfida; arancio = consenso/distintivo). B12 sì. B13 sì. B14 in parte: l'etichetta «Novità» tratteggiata tocca il testo «Funzionalità dei servizi» senza spazio (`d-01`); la colonna destra mostra «Caricamento suggerimenti in corso». B15 sì.

**C. Esperienza.** C1 sì. C2 in parte (molte porte). C3 sì. C4 sì. C5 sì (ricerca per tipo, «Traduci»). C6 sì. C7 contenuto: ricco; struttura e navigazione: chiara; aspetto: caratteristico; funzionamento: stabile tranne i tempi; interattività: buona; innovazione: moderata; esperienza complessiva: da community (criteri della categoria non letti).

**D. Movimento.** D1 senza toccare nulla: gli scheletri pulsano nella colonna destra; il carosello non si è mosso in 14 s (non verificato che sia il contenitore giusto). D2 risponde: menu laterale, ricerca, copia. D3 scopo: dire che sta caricando (scheletri e mosaico), rispondere (tooltip), orientare (menu). D4 rimozione: senza scheletri si perderebbe la percezione che qualcosa arriva (significato); senza il movimento del menu quasi niente. D5 qualità: menu laterale telefono: entra con uno scatto (metà in 33 ms, nove decimi in 66 ms) ed esce in 374 ms (metà a 234 ms): inversa della convenzione (uscita più lunga). D6 momento da ricordare: il mosaico che si costruisce nel caricamento della ricerca. D7 stesso linguaggio: sì, quadrati e carattere a spaziatura fissa. D8 entrata/uscita: il banner esce con un taglio; il menu entra a scatto ed esce in dissolvenza. D9 input: tutto funziona con mouse e tastiera; Esc chiude il menu al telefono.

**E.** Non si applica.

## 19. File
`foto/` (8), `video/` (4 + fotogrammi), `valori/` (5 misure + 3 snapshot), `movimento-*`, `movimento.md`, `osservazioni.json`.
