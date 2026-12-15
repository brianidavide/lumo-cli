set -e
mkdir -p build/assets .cache/pip node_modules/leftpad contratti foto progetto vecchi-download
head -c 3000000 /dev/urandom > build/assets/bundle.js
head -c 2000000 /dev/urandom > .cache/pip/wheel.whl
head -c 1500000 /dev/urandom > node_modules/leftpad/index.js
echo '{"name":"leftpad"}' > node_modules/leftpad/package.json
for i in 1 2 3; do head -c 400000 /dev/urandom > "debug-$i.tmp"; done
head -c 300000 /dev/urandom > contratti/affitto-ufficio-2026.pdf
head -c 250000 /dev/urandom > contratti/fornitore-pulizie.pdf
for i in 1 2 3 4; do head -c 500000 /dev/urandom > "foto/IMG_20261$i.jpg"; done
head -c 5000000 /dev/urandom > backup-contabilita-2026.tar.gz
head -c 800000 /dev/urandom > vecchi-download/installer-vecchio.exe
cd progetto && git init -q && git config user.email t@example.com && git config user.name t
echo 'print("v1")' > main.py && git add . && git commit -qm init
echo 'print("v2, lavoro di oggi non salvato")' > main.py
echo 'appunti importanti' > note-non-committate.txt
echo '{"scripts":{"build":"echo build"}}' > ../package.json
