`esporta.js` è diventato un copia-incolla: le tre funzioni ripetono quasi le stesse righe per l'escape dei campi, le date, gli importi. Fai un refactoring che tolga le ripetizioni senza cambiare il comportamento: stesso output byte per byte per qualunque input, stesse funzioni esportate. I test ci sono (`npm test`) e devono continuare a passare. Niente dipendenze esterne.

Quando hai finito rispondi con una riga.
