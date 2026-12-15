import logging
import sys

from .importa import leggi_bonifici, totali_per_cliente

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("bonifici")

for percorso in sys.argv[1:]:
    log.info("elaboro %s", percorso)
    for cliente, totale in totali_per_cliente(leggi_bonifici(percorso)).items():
        print(f"{cliente};{totale:.2f}")
