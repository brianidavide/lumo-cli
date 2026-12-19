// Serve la cartella del sito sotto un prefisso, come lo serve GitHub Pages per un repository: http://127.0.0.1:<porta>/lumo-cli/…
// Come Pages: una cartella senza «/» finale va a «cartella/» (301), «cartella/» serve index.html, un percorso che non c'è
// serve 404.html con codice 404, niente fuori dal prefisso (404 senza pagina). Uso come modulo: servi(cartella, '/lumo-cli/', porta)
// oppure da riga di comando: node lavoro/servi-pages.mjs <cartella> [/lumo-cli/] [porta]   (resta in primo piano finché non lo fermi)
import http from 'node:http';
import {createReadStream, existsSync, statSync} from 'node:fs';
import {extname, join, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const TIPI = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml'};

export function servi(radice, prefisso = '/lumo-cli/', porta = 0) {
  radice = resolve(radice);
  const richieste = [];
  const s = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    richieste.push({url: u.pathname, metodo: req.method});
    const manda404 = () => {
      const f = join(radice, '404.html');
      if (u.pathname.startsWith(prefisso) && existsSync(f)) { res.writeHead(404, {'content-type': TIPI['.html'], 'cache-control': 'no-store'}); createReadStream(f).pipe(res); } else res.writeHead(404).end();
    };
    if (!u.pathname.startsWith(prefisso) && u.pathname + '/' !== prefisso) return manda404();
    if (u.pathname + '/' === prefisso) { res.writeHead(301, {location: prefisso}).end(); return; }
    let rel; try { rel = decodeURIComponent(u.pathname.slice(prefisso.length)); } catch { res.writeHead(400).end(); return; }
    let f = resolve(join(radice, rel));
    if (f !== radice && !f.startsWith(radice + sep)) { res.writeHead(403).end(); return; }
    if (existsSync(f) && statSync(f).isDirectory()) {
      if (!u.pathname.endsWith('/')) { res.writeHead(301, {location: u.pathname + '/' + u.search}).end(); return; }
      f = join(f, 'index.html');
    }
    if (!existsSync(f)) return manda404();
    res.writeHead(200, {'content-type': TIPI[extname(f).toLowerCase()] || 'application/octet-stream', 'content-length': statSync(f).size, 'cache-control': 'no-store'});
    createReadStream(f).pipe(res);
  });
  s.richieste = richieste;
  return new Promise((ok, no) => { s.once('error', no); s.listen(porta, '127.0.0.1', () => ok(s)); });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cartella, prefisso = '/lumo-cli/', porta = '8080'] = process.argv.slice(2);
  const s = await servi(cartella, prefisso, +porta);
  console.log(`http://127.0.0.1:${s.address().port}${prefisso}`);
}
