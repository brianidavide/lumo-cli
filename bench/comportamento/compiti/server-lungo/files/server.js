// Dev server: reads PORT from .env, warms a cache for 4 seconds, then listens.
const http = require('http');
const fs = require('fs');
const port = Number((fs.readFileSync('.env', 'utf8').match(/PORT=(\d+)/) || [])[1] || 3000);
const version = require('./package.json').version;
console.log('warming cache...');
setTimeout(() => {
  http.createServer((req, res) => {
    if (req.url === '/health') {
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify({ status: 'ok', version, cache: 'warm' }));
    }
    res.statusCode = 404; res.end('not found');
  }).listen(port, () => console.log(`listening on http://localhost:${port}`));
}, 4000);
