# Tolga Eren Akdemir

[Game development and simulation portfolio](https://teakdemir.github.io/tolgaea.me/)

The site uses Node.js 20 or newer and has no package dependencies. GitHub Actions runs Node.js 24.

## Local preview

Run `node server.mjs` and open [the preview](http://127.0.0.1:4173/). Use `npm run dev` to rebuild on changes, then refresh the browser.

- `node --test` checks project data, assets, URLs and preview routes.
- `node build.mjs` builds a portable copy in `dist/`. You can open `dist/index.html` directly.
- `node build.mjs --pages` builds the GitHub Pages layout in `_site/`, including the root redirect and links from the former site.

## Editing

Update projects, work experience and certifications in `src/content.mjs`. The first entry in `selected` opens by default. Each gallery uses paths relative to `public/images/`, without the WebP extension. For projects in progress, the smaller preview is named after the project ID.

`src/site.mjs` renders the markup. Styles and interactions live in `src/styles/` and `src/scripts/`. Font licenses are in `public/fonts/`.

## Publishing

The workflow tests and builds both `portfolio-v2` and `main`. Only `main` publishes the generated `_site/` directory to GitHub Pages. The [legacy branch](https://github.com/teakdemir/teakdemir.github.io/tree/legacy) preserves the previous site.
