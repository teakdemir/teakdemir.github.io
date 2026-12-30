import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, statSync } from 'node:fs';
import { selected, inProgress, experience, certificates } from '../src/content.mjs';
import { renderPage } from '../src/site.mjs';
import { build } from '../build.mjs';

test('the opening selection and the About story agree', () => {
  const html = renderPage();
  assert.equal(selected[0].id, 'orhun');
  assert.match(html, /data-active id="orhun"/);
  assert.match(html, /aria-controls="orhun" aria-pressed="true"/);
  assert.match(html, /data-story="orhun"\s*><strong>O\.R\.H\.U\.N/);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(anchor), anchor);
  for (const job of experience) assert.ok(html.includes(job.date));
  for (const cert of certificates) assert.ok(html.includes(cert.date));
});

test('all local links and screenshots exist in the static export', () => {
  const files = build();
  const html = readFileSync(files.get('/index.html'), 'utf8');
  assert.equal(html, renderPage());
  assert.match(html, /<h1 id="name">Tolga Eren Akdemir<\/h1>/);
  assert.match(html, /<h2 id="about-title">Hi, I’m Tolga<svg/);
  assert.match(html, /styles\/main\.css\?v=[a-f0-9]{12}/);
  const paths = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(match => match[1])
    .filter(p => !p.startsWith('https:') && !p.startsWith('mailto:'));
  for (const game of [...selected, ...inProgress]) {
    assert.ok(game.shots.length);
    for (const [shot, alt] of game.shots) {
      assert.ok(alt.trim());
      assert.ok(paths.includes(`images/${shot}.webp`));
    }
  }
  for (const path of paths) {
    const pathname = new URL(path, 'https://example.org/').pathname;
    assert.ok(files.has(pathname), path);
    assert.ok(statSync(files.get(pathname)).size > 0, path);
  }
  assert.ok(files.has('/images/ben-pixel-thumb.webp'));
  assert.ok(files.has('/images/tolga-pixel.webp'));
  assert.ok(![...files.keys()].some(p => /\.(pdf|jpe?g|png)$/i.test(p)));
  const wave = inProgress.find(game => game.id === 'endless-wave');
  assert.equal(new Set(wave.shots.map(([name]) => name)).size, 4);
});

test('the footer keeps its home link separate from the surprise button and loads pictures on demand', () => {
  const html = renderPage();
  assert.match(html, /scripts\/site\.js\?v=[a-f0-9]{12}/);
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
  assert.match(footer, /tolgaea\.me<\/a>\s*<button[^>]*class="surprise-button"[^>]*aria-label="Show a random image"/);
  const template = footer.match(/<template id="surprise-images">([\s\S]*?)<\/template>/)[1];
  const pictures = [...template.matchAll(/src="images\/surprises\/(\d+)\.webp" alt="[^"]+"/g)];
  assert.deepEqual(pictures.map(match => Number(match[1])), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.doesNotMatch(html.replace(template, ''), /images\/surprises\//);
});

test('Pages serves the portfolio under its existing URL and keeps old bookmarks working', () => {
  const files = build({ pages: true });
  const base = 'https://teakdemir.github.io/tolgaea.me/';
  const read = path => readFileSync(files.get(path), 'utf8');
  const html = read('/tolgaea.me/index.html');
  assert.equal(html, renderPage());
  assert.ok(read('/index.html').includes('url=./tolgaea.me/'));
  for (const route of files.keys()) {
    assert.ok(route === '/index.html' || route.startsWith('/tolgaea.me/'));
    if (route.endsWith('.html') && !route.endsWith('/index.html')) {
      const section = read(route).match(/url=\.\/#([\w-]+)/)[1];
      assert.ok(html.includes('id="' + section + '"'), route);
    }
  }
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link, base);
    if (url.origin === new URL(base).origin) {
      const path = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
      assert.ok(files.has(path), path);
    }
  }
});
