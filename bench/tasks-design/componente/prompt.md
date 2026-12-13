In `token.css` ci sono i token del design system. Scrivi `bottone.css` con il componente bottone principale, classe `.button`, usando **solo** i token (niente colori, raggi o durate scritti a mano).

Requisiti:
- area cliccabile di almeno 44px di altezza;
- stati: hover, active (leggero abbassamento), focus visibile da tastiera con un contorno nel colore di focus, disabilitato (sia `:disabled` sia `[aria-disabled="true"]`, senza effetto hover);
- transizioni brevi con la durata e la curva dei token, che spariscono con `prefers-reduced-motion: reduce`;
- variante `.button--block` a tutta larghezza.

Scrivi anche `esempio.html` che carica i due fogli e mostra il bottone nei suoi stati. Poi rispondi con una riga.
