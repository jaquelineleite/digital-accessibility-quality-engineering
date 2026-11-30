import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const files = new Map([
  ['/', ['public/index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['public/styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['src/app.js', 'text/javascript; charset=utf-8']]
]);
const port = Number(process.env.PORT || 4173);

createServer(async (req, res) => {
  const route = (req.url || '/').split('?')[0];
  const entry = files.get(route);
  if (!entry || req.method !== 'GET') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Recurso não encontrado');
    return;
  }
  try {
    const content = await readFile(join(root, entry[0]));
    res.writeHead(200, {
      'Content-Type': entry[1],
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(content);
  } catch {
    res.writeHead(500);
    res.end('Erro interno');
  }
}).listen(port, '127.0.0.1', () => {
  process.stdout.write(`Laboratório local em http://127.0.0.1:${port}\n`);
});
