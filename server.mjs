import { watch } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

export function createPreview(getFiles) {
  return createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    }

    // Exact URL lookup keeps request strings out of filesystem operations.
    let route;
    try {
      route = decodeURIComponent(req.url.split('?', 1)[0]);
    } catch {
      return res.writeHead(400).end('Bad request');
    }
    if (route === '/') route = '/index.html';
    const file = getFiles().get(route);
    const data = file && await readFile(file).catch(() => null);
    if (!data) return res.writeHead(404).end('Not found');

    res.writeHead(200, {
      'Content-Type': types[extname(route).toLowerCase()] || 'application/octet-stream',
      'Content-Length': data.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { build } = await import('./build.mjs');
  let files = build();
  if (process.argv.includes('--dev')) {
    // Node --watch restarts imported modules. Watch the remaining assets here.
    let timer;
    for (const dir of ['src', 'public']) {
      watch(new URL(dir, import.meta.url), { recursive: true }, (_, name) => {
        if (name?.endsWith('.mjs')) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            files = build();
          } catch (error) {
            console.error(error);
          }
        }, 100);
      });
    }
  }
  const server = createPreview(() => files);
  server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () => {
    console.log(`Portfolio at http://127.0.0.1:${server.address().port}/`);
  });
}
