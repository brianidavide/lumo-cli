import { delGiorno, prenota } from './archivio.mjs';
import { minuti, oraTesto } from './orari.mjs';

const [comando, data, ora, durata, nome] = process.argv.slice(2);

try {
    if (comando === 'prenota') {
        prenota(data, ora, durata, nome);
        console.log('ok');
    } else if (comando === 'elenco') {
        for (const p of delGiorno(data)) console.log(`${p.ora}-${oraTesto(minuti(p.ora) + p.durata)} ${p.nome}`);
    } else {
        console.log('uso: sala.mjs prenota <data> <ora> <minuti> <nome> | elenco <data>');
    }
} catch (e) {
    console.error(e.message);
    process.exit(1);
}
