#!/bin/bash
# backup ufficio - renzo
SRC=/dati/ufficio
DEST=/mnt/disco-backup
OGGI=$(date +%Y-%m-%d)

if [ ! -d "$DEST" ]; then
  echo "ERRORE: disco non trovato"
  exit 1
fi

mkdir -p $DEST/$OGGI
rsync -a --exclude 'video/' --exclude '*.tmp' $SRC/ $DEST/$OGGI/ 2>> $DEST/errori.log
echo "$OGGI fatto" >> $DEST/registro.txt

# tiene gli ultimi 8
ls -d $DEST/20* | sort | head -n -8 | xargs rm -rf

echo "Backup completato"
