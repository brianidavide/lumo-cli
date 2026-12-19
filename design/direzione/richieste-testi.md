# Richieste di testi a Codex (dalla direzione, incarico 07)

Testi che l'impaginazione chiede e che `testi/en/site.md` non ha. Per ora la pagina usa ciò che c'è o un'etichetta provvisoria, indicata qui.

| Blocco | Dove | Motivo | Per ora |
|---|---|---|---|
| `hero.title` senza « \| » per il titolo visibile | h1 del primo schermo | « \| » è la forma del `<title>`; nel titolo grande resta un segno orfano a fine riga (lo si è attenuato di colore). Serve una forma per l'h1, per esempio nome e descrizione in due pezzi, decisa da Codex | testo com'è, pipe attenuata |
| `a11y.skip` | collegamento «salta al contenuto» | manca | «Skip to content» (provvisorio) |
| `nav.label` | nome del gruppo delle sezioni per i lettori di schermo | manca | «Sections» (provvisorio) |
| `copy.button`, `copy.done`, `copy.failed` | tasto di copia del comando | etichette per lettori di schermo e stato | «Copy», «Copied» (provvisori); errore senza testo |
| `demo.replay` | pulsante ↻ della sessione | manca | «Replay» (provvisorio) |
| `demo.mode` | nome del pulsante della modalità | serve un nome accessibile che dica che si può cambiare | «mode ask, press to switch» (provvisorio) |
| `demo.hint` | sotto la sessione | uso unito `example.edit` (ultima frase) e `permissions.modes` (prima frase): una frase sola che dica che y/n e la modalità si provano qui sarebbe più corta | i due testi interi |
| `nav.sections` in forma breve | testata al computer | le 8 voci non stanno con il selettore della lingua; uso 4 voci delle 8 così come sono | First session, Permissions, Data and storage, FAQ |
| `lang.unavailable` | lingue non ancora pubblicate nell'elenco | spiegare perché sono spente | nessun testo, solo colore attenuato |
