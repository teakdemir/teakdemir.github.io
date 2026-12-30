import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderPage } from './src/site.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));

export function build({ pages = false } = {}) {
  const html = renderPage();
  const files = new Map();
  const folder = pages ? '_site' : 'dist';
  const prefix = pages ? 'tolgaea.me/' : '';

  // Only serve files generated in this build. Leave unrelated files untouched.
  function output(name, subfolder = prefix) {
    const path = join(root, folder, subfolder, name);
    mkdirSync(dirname(path), { recursive: true });
    files.set('/' + subfolder + name, path);
    return path;
  }

  function copyAssets(directory, target, extension = '') {
    if (!existsSync(directory)) return;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const source = join(directory, entry.name);
      const name = target + '/' + entry.name;
      if (entry.isDirectory() && !extension) {
        copyAssets(source, name);
      } else if (entry.isFile() && name.endsWith(extension) && name !== 'images/Ben-pixel.png') {
        copyFileSync(source, output(name));
      }
    }
  }

  copyAssets(join(root, 'public/images'), 'images');
  copyAssets(join(root, 'public/fonts'), 'fonts');
  copyAssets(join(root, 'src/styles'), 'styles', '.css');
  copyAssets(join(root, 'src/scripts'), 'scripts', '.js');
  const icon = join(root, 'public/favicon.svg');
  if (existsSync(icon)) copyFileSync(icon, output('favicon.svg'));
  writeFileSync(output('index.html'), html);
  if (pages) {
    writeFileSync(output('index.html', ''), redirect('./' + prefix));
    const bookmarks = {
      'completed-games': 'work',
      projects: 'work',
      'current-project': 'in-progress',
      'future-project': 'work',
      resume: 'resume',
      contact: 'contact'
    };
    for (const [name, section] of Object.entries(bookmarks)) {
      writeFileSync(output(name + '.html'), redirect('./#' + section));
    }
  }
  return files;
}

function redirect(destination) {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=${destination}">
<title>Tolga Eren Akdemir</title>
<a href="${destination}">Open portfolio</a>
</html>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pages = process.argv.includes('--pages');
  console.log(`Built ${build({ pages }).size} files in ${pages ? '_site' : 'dist'}/`);
}
