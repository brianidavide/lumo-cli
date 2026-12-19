# Come è fatto Prenota (appunti di Fabio per il nuovo arrivato)

Prenota è il sistema di prenotazione dei campi da padel del circolo. Ti scrivo come girano le cose oggi.

I giocatori prenotano dall'**App mobile** (iOS e Android; il vecchio sito è stato chiuso). L'app non parla mai direttamente con i servizi: passa sempre dall'**API Gateway**, che controlla il login e smista le richieste.

Dal gateway le richieste di prenotazione vanno al **Servizio Prenotazioni**, che scrive e legge nel **Database Prenotazioni** (PostgreSQL). Quando una prenotazione va pagata, il Servizio Prenotazioni chiama il **Servizio Pagamenti**, che a sua volta parla con **Stripe** (esterno, non è roba nostra: disegnalo diverso dagli altri).

Quando una prenotazione è confermata, il Servizio Prenotazioni pubblica un evento sulla **Coda Eventi** (RabbitMQ). Il **Servizio Notifiche** legge dalla Coda Eventi e manda le notifiche push all'App mobile (passando da Firebase, ma quello lascialo fuori) e le email. Anche il Servizio Pagamenti pubblica sulla Coda Eventi quando un pagamento fallisce.

Ah, c'era anche il vecchio Servizio Fatture, ma l'abbiamo spento a giugno e le fatture ora le fa Stripe: non metterlo, confonde e basta.

Ricapitolando, i pezzi sono otto: App mobile, API Gateway, Servizio Prenotazioni, Database Prenotazioni, Servizio Pagamenti, Stripe, Coda Eventi, Servizio Notifiche.
