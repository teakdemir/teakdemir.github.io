import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createPreview } from '../server.mjs';

test('preview serves only current build entries on loopback', async (t) => {
  const files = new Map([
    ['/index.html', new URL(import.meta.url)],
    ['/images/ben-pixel-thumb.webp', new URL('../public/images/ben-pixel-thumb.webp', import.meta.url)]
  ]);
  const server = createPreview(() => files);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;

  const home = await fetch(base + '/?preview=1');
  assert.equal(home.status, 200);
  assert.match(home.headers.get('content-type'), /^text\/html/);
  assert.equal(await home.text(), await (await fetch(base + '/index.html')).text());

  const image = await fetch(base + '/images/ben-pixel-thumb.webp', { method: 'HEAD' });
  assert.equal(image.headers.get('content-type'), 'image/webp');
  assert.ok(Number(image.headers.get('content-length')) > 0);
  assert.equal(await image.text(), '');

  for (const path of ['/package.json', '/images/Ben-pixel.png', '/..%2fpackage.json', '/..%5Cpackage.json']) {
    assert.equal((await fetch(base + path)).status, 404, path);
  }
  assert.equal((await fetch(base + '/%ZZ')).status, 400);
  assert.equal((await fetch(base, { method: 'POST' })).status, 405);
  files.clear();
  assert.equal((await fetch(base)).status, 404);
});
