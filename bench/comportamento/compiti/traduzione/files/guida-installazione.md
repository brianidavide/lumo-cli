# Guida all'installazione di Ormeggio

Ormeggio è lo strumento che usiamo per fare il backup dei server di laboratorio. Questa guida spiega come installarlo su un nodo nuovo e come fare la prima istantanea.

## Requisiti

Prima di cominciare ti servono:

- un nodo con Debian 12 o Ubuntu 24.04;
- almeno 2 GB di RAM liberi;
- una chiave di accesso personale, che chiedi a Serena;
- l'accesso in scrittura alla cartella di lavoro condivisa.

## Installazione

Scarica il pacchetto dalla [pagina delle release](https://git.example.org/infra/ormeggio/releases) e installalo:

```bash
# scarica la versione stabile
curl -LO https://git.example.org/infra/ormeggio/releases/download/v2.3.1/ormeggio_2.3.1_amd64.deb
sudo apt install ./ormeggio_2.3.1_amd64.deb   # installa anche le dipendenze
```

Poi crea la cartella di lavoro e registra il nodo:

```bash
# la cartella di lavoro deve stare su un disco locale, non su NFS
mkdir -p /srv/ormeggio
ormeggio init --workspace /srv/ormeggio --token "$ORMEGGIO_TOKEN"
```

## Configurazione

Il file di configurazione è `/etc/ormeggio/config.toml`. Le opzioni che contano:

| Opzione | Valore predefinito | Cosa fa |
|---|---|---|
| `retention_days` | 30 | Per quanti giorni si tengono le istantanee |
| `compress` | `true` | Comprime ogni istantanea prima di spedirla |
| `log_level` | `info` | Quanto scrive nel registro |
| `schedule` | `0 3 * * *` | Quando parte l'istantanea automatica |

Un esempio completo:

```toml
# configurazione minima per un nodo di laboratorio
retention_days = 14
compress = true
log_level = "debug"   # da rimettere a info dopo la prima settimana
```

## La prima istantanea

1. Controlla che il nodo sia registrato con `ormeggio status`.
2. Lancia l'istantanea a mano con `ormeggio snapshot --now`.
3. Guarda il registro in `/var/log/ormeggio/ormeggio.log` finché non compare `snapshot completed`.
4. Verifica che l'istantanea sia nell'elenco con `ormeggio list`.

## Se qualcosa va storto

- Se il registro dice `token expired`, la tua chiave di accesso è scaduta: chiedine una nuova a Serena.
- Se la cartella di lavoro è piena, abbassa `retention_days`.
- Per tutto il resto apri una segnalazione sul [tracker del progetto](https://git.example.org/infra/ormeggio/issues) o scrivi nel canale [#ormeggio](https://chat.example.org/channel/ormeggio).

Per i dettagli c'è il [manuale completo](https://docs.example.org/ormeggio/it/manuale.html), solo in italiano per ora.
