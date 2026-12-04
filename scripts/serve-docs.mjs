// Local preview of the documentation site: node scripts/serve-docs.mjs [port]. Loopback only.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../documents/MigraSutra-AI');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml' };
const port = Number(process.argv[2] ?? 8138);
createServer((req, res) => {
  try {
    let p = resolve(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (p !== root && !p.startsWith(root + sep)) throw new Error('outside root');
    if (p === root || !extname(p)) p = join(p, 'index.html');
    const body = readFileSync(p); // read before the headers go out, so a missing file can still answer 404
    res.writeHead(200, { 'content-type': `${types[extname(p)] ?? 'text/plain'}; charset=utf-8`, 'cache-control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(port, '127.0.0.1', () => console.log(`docs: http://127.0.0.1:${port}/`));
