# Incarico 22 — Costruzione del sito nuovo nelle 24 lingue (ruolo build)

Data: 21/12/2026. Skill: /home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator (`references/presidi.md`, `references/prove.md`, `references/direzione.md` §6: chi costruisce completa stati, errori, larghezze e prove **senza ridisegnare**).

## Da dove si parte
- Struttura e perché: `design/incarichi/20-struttura-sito.md`; resa approvata come termine di confronto: `design/percorso/index.html` e catalogo, note in `design/revisione-2026-12-21/resa/progresso.md`.
- Testi: `design/testi/<lingua>/site.md` (24 lingue, 105 blocchi nuovi scritti da Codex, incarico 21); report di Codex in `design/testi/en/report-21.md`. **Non scrivere né cambiare testi**: se un testo non entra, segnalalo.
- Dati: `site/assets/benchmark.json` (chi coordina lo rigenera con lo stesso formato; nessun numero scritto a mano).
- Regole del proprietario: `design/decisioni-proprietario.md` per intero (SEO/GEO §3, 24 lingue §5, direzione §7–8).

## Cosa fare
1. Genera `site/` per le 24 lingue con `design/percorso/lavoro/site-build.mjs` (e `pagina.mjs`), con i segnaposto sostituiti dai testi; nessun `[[TESTO` né `.segnaposto` rimasto in nessuna lingua.
2. Difetti noti da correggere: `{n}` mostrato letteralmente nelle intestazioni di minuti e messaggi del benchmark; scorrimento orizzontale a 320 px nel piè di pagina in da, nl, sv; ogni altro caso dello stesso difetto nelle altre lingue.
3. SEO e GEO coerenti con la pagina nuova: titoli/descrizioni (`seo.json`), JSON-LD (`FAQPage` con le 7 domande vere di ogni lingua), `llms.txt` (deve dire lo stato e il benchmark senza numeri vecchi), `sitemap.xml`, `hreflang`, Open Graph.
4. Prove: `controlla-sito.mjs`, `controlla-accessibilita.mjs`, `controlla-lingue.mjs`/`alfabeti-qa.mjs`, `esame-impaginazione.mjs`/`dispositivi-qa.mjs` alle larghezze del progetto, `contrasto-qa.mjs`, senza JavaScript e movimento ridotto; prova con Chrome MCP (posto nel prompt) almeno en, it, de, el, bg a 1440 (mouse, tastiera) e 390/320 (tocco): selettore dei giudici, tabella per compito che si apre, blocchi richiudibili, FAQ, menu, Copia. Misura gli schermi a 390 per ogni lingua e scrivili.
5. Catalogo aggiornato e `controlla-sorgenti.mjs` verde.

Consegna in `design/revisione-2026-12-21/costruzione/` (progresso.md aggiornato a ogni unità, esiti delle prove, foto, tabella schermi per lingua, difetti non risolti con prova). Non pubblicare, nessun comando git, non creare altri agenti.
