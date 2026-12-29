In `magazzino.mjs` quando un cliente rende un articolo la giacenza non risale: i movimenti di tipo `reso` vengono ignorati. Falli contare, tranne quelli segnati come danneggiati, che non tornano in vendita.

`daRiordinare` la usa anche il modulo degli ordini: non cambiare che cosa restituisce. I test si lanciano con `node --test`.
