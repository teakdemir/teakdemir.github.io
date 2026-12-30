import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { profile, selected, inProgress, experience, education, certificates, surprises } from './content.mjs';

const brand = `<svg aria-hidden="true" viewBox="0 0 26 24" fill="currentColor" shape-rendering="crispEdges">
  <path fill-rule="evenodd" d="M4 0h4v4H4zm14 0h4v4h-4zM8 4h10v3h4v3h4v8h-4v-3h-2v5h-3v-3H9v3H6v-5H4v3H0v-8h4V7h4zm0 6v3h3v-3zm7 0v3h3v-3zM2 20h4v3H2zm18 0h4v3h-4z"/>
</svg>`;
const arcadeButton = `<svg width="52" height="36" viewBox="0 0 26 18" shape-rendering="crispEdges" aria-hidden="true">
  <path fill="#898e91" d="M3 8h20v1h2v1h1v3h-1v1h-1v1h-2v1h-1v1h-3v1H8v-1H5v-1H3v-1H2v-1H1v-1H0v-3h1V9h2Z"/>
  <path fill="#babdc0" d="M4 7h18v1h3v1h1v3h-1v1h-1v1h-2v1h-2v1h-4v1h-6v-1H6v-1H4v-1H2v-1H1v-1H0V9h1V8h3Z"/>
  <path fill="#e3e5e5" d="M2 13h2v1H2zm2 1h2v1H4zm3 1h3v1H7zm5 1h5v1h-5zm6-1h3v1h-3zm4-2h2v1h-2z"/>
  <path fill="#861014" d="M2 6h22v5h-1v1h-1v1h-2v1h-3v1H9v-1H6v-1H4v-1H3v-1H2Z"/>
  <path fill="#b20e13" d="M2 6h22v4h-1v1h-1v1h-2v1h-3v1H9v-1H6v-1H4v-1H3v-1H2Z"/>
  <g class="button-cap">
    <path fill="#da2011" d="M9 0h8v1h3v1h2v1h1v1h1v3h-1v1h-1v1h-2v1h-3v1H9v-1H6V9H4V8H3V7H2V4h1V3h1V2h2V1h3Z"/>
    <path fill="#f3412c" d="M2 6h1v1H2zm1 1h1v1H3zm1 1h2v1H4zm2 1h3v1H6zm3 1h8v1H9zm11-2h2v1h-2zm3-2h1v1h-1z"/>
    <path fill="#ff8274" d="M11 10h2v1h-2zm3 0h3v1h-3zm3-1h3v1h-3zm4-1h1v1h-1zm1-1h1v1h-1z"/>
  </g>
</svg>`;

const icons = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20.5 14a9 9 0 0 1-10.6-11A9.2 9.2 0 1 0 20.5 14Z"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  previous: '<path d="m15 5-7 7 7 7"/>',
  expand: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 15H3V3h12v1"/>',
  check: '<path d="m3 12 6 6 12-12"/>',
};
const icon = key => `<svg class="icon i-${key}" width="20" height="20" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[key]}</svg>`;
const text = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const file = name => `images/${text(name)}.webp`;
const external = 'target="_blank" rel="noopener noreferrer"';
const pad = n => String(n).padStart(2, '0');

function screenshots(project, preview, priority = false) {
  const [[first, alt]] = project.shots;
  return `<a class="screen" href="${file(first)}" data-screen aria-label="Enlarge ${text(project.title)} screenshot">
    <img src="${file(preview ?? first)}" alt="${text(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <span class="enlarge">${icon('expand')}</span>
  </a>
  ${project.shots.slice(1).map(([img, caption]) =>
    `<a href="${file(img)}" class="extra-shot" data-screen>${text(caption)}</a>`).join('')}`;
}

function feature(project, index) {
  const action = project.link
    ? `<a class="cta" href="${text(project.link)}" ${external}>${text(project.action)} ${icon('external')}</a>`
    : `<a class="cta" data-open href="${file(project.shots[0][0])}">${text(project.action)} ${icon('expand')}</a>`;
  return `<article class="feature" data-gallery data-panel ${index === 0 ? 'data-active' : ''} id="${project.id}" aria-labelledby="title-${project.id}">
    <div class="feature-art">${screenshots(project, null, index === 0)}</div>
    <div class="feature-copy">
      <p class="metadata">${text(project.engine)} <span>/</span> ${text(project.genre)}</p>
      <h2 id="title-${project.id}">${text(project.title)}</h2>
      <p>${text(project.description)}</p>
      ${action}
    </div>
  </article>`;
}

function controls(title) {
  return `<div class="controls">
    <button type="button" data-prev aria-label="Previous ${text(title)} screenshot">${icon('previous')}</button>
    <output aria-live="polite" aria-atomic="true"></output>
    <button type="button" data-next aria-label="Next ${text(title)} screenshot">${icon('next')}</button>
  </div>`;
}

function work() {
  return `<section id="work" aria-labelledby="name">
    <div class="intro">
      <h1 id="name">${text(profile.name)}</h1>
      <p>Game developer <span>&amp; simulation engineer</span></p>
    </div>
    <div class="showcase" aria-live="polite" aria-atomic="true">${selected.map(feature).join('')}</div>
    <div class="chooser">
      <div class="section-heading">
        <h2 id="work-label">Selected work</h2>
        <span class="position" aria-hidden="true"><span id="selection-index">01</span> / ${pad(selected.length)}</span>
      </div>
      <div class="shelf" role="group" aria-labelledby="work-label">
        ${selected.map((game, i) => `<button type="button" aria-controls="${game.id}" aria-pressed="${i === 0}">
          <span class="thumbnail"><img src="${file(game.shots[0][0])}" alt="" decoding="async"></span>
          <span class="label">${text(game.title)}</span>
        </button>`).join('')}
      </div>
    </div>
  </section>
  <section id="in-progress" class="divided" aria-labelledby="progress-title">
    <h2 id="progress-title">In Progress</h2>
    <div class="projects">
      ${inProgress.map(game => `<article data-gallery id="${game.id}" aria-labelledby="title-${game.id}">
        ${screenshots(game, game.id)}
        <div class="details">
          <h3 id="title-${game.id}">${text(game.title)}</h3>
          ${controls(game.title)}
        </div>
        <p>${text(game.description)}</p>
      </article>`).join('')}
    </div>
  </section>`;
}

function about() {
  return `<section id="about" class="divided" aria-labelledby="about-title">
    <div class="bio">
      <img class="portrait" src="images/tolga-pixel.webp" srcset="images/ben-pixel-thumb.webp 288w, images/tolga-pixel.webp 768w"
        sizes="(max-width: 620px) 24vw, 380px" loading="lazy" alt="Pixel art portrait of Tolga Eren Akdemir" width="768" height="1024">
      <h2 id="about-title">Hi, I’m Tolga${brand}</h2>
      <div class="story">
        <p>I’m a game developer and simulation engineer based in Ankara, Türkiye. I build games in <strong>Godot</strong>, <strong>Unreal Engine</strong> and <strong>Unity</strong>.</p>
        ${selected.map((game, i) => `<p data-story="${game.id}" ${i ? 'hidden' : ''}><strong>${text(game.title)}.</strong> ${text(game.contribution)}</p>`).join('')}
        <div class="actions">
          <a class="cta" href="mailto:${profile.email}">Get in touch ${icon('external')}</a>
          <a class="inline-link" href="#resume">View résumé ${icon('down')}</a>
        </div>
      </div>
    </div>
    <div id="resume" class="resume divided">
      <section aria-labelledby="experience">
        <h3 id="experience">Experience</h3>
        <dl>${experience.map(job => `<div>
          <dt>${text(job.role)}</dt>
          <dd class="byline">${text(job.company)} <span>${text(job.date)}</span></dd>
          <dd>${text(job.summary)}</dd>
        </div>`).join('')}</dl>
        <details class="skills">
          <summary>Technical skills ${icon('down')}</summary>
          <dl>
            <div><dt>Programming</dt><dd>GDScript, C#, C++, Python, C, Java, Lua</dd></div>
            <div><dt>Game development</dt><dd>Godot, Unreal Engine, Unity, libGDX, Solar2D</dd>
              <dd>I work on combat, enemy AI and procedural generation. In my naval roguelite <strong>Darkest Tide</strong>, a stressed helmsman turns the ship more slowly and a stressed gunner takes longer to reload.</dd></div>
            <div><dt>Simulation and data</dt><dd>ROS 2, PostgreSQL, PostGIS, GDAL, FastAPI, WebSockets, Docker, Git</dd></div>
          </dl>
        </details>
      </section>
      <div>
        <section aria-labelledby="education">
          <h3 id="education">Education</h3>
          <dl><div>
            <dt>${text(education.school)}</dt>
            <dd class="byline">${text(education.subject)} <span>${text(education.date)}</span></dd>
            <dd>Turkish (native) · English (C1)</dd>
          </div></dl>
        </section>
        ${certificates.length ? `<section aria-labelledby="certificates">
          <h3 id="certificates">Certifications &amp; training</h3>
          <dl>${certificates.map(cert => `<div>
            <dt>${text(cert.name)}</dt>
            <dd class="byline">${text(cert.issuer)} <span>${text(cert.date)}</span></dd>
          </div>`).join('')}</dl>
        </section>` : ''}
      </div>
    </div>
  </section>`;
}

function contact() {
  return `<footer id="contact" class="divided">
    <h2>Let’s talk games.</h2>
    <div class="email">
      <a href="mailto:${profile.email}">${profile.email}</a>
      <button type="button" data-copy aria-label="Copy email address">${icon('copy')}${icon('check')}</button>
      <span role="status"></span>
    </div>
    <div class="footer-links">
      <div class="signature">
        <a class="brand" href="#work">${brand} tolgaea.me</a>
        <button type="button" class="surprise-button" aria-label="Show a random image" hidden>${arcadeButton}</button>
      </div>
      <a class="inline-link" href="${profile.github}" ${external}>GitHub ${icon('external')}</a>
      <a class="inline-link" href="${profile.linkedin}" ${external}>LinkedIn ${icon('external')}</a>
      <a class="back" href="#work" aria-label="Back to top">${icon('up')}</a>
    </div>
    <template id="surprise-images">
      ${surprises.map((alt, i) => `<img src="${file('surprises/' + (i + 1))}" alt="${text(alt)}">`).join('')}
    </template>
    <div class="surprises" aria-live="polite" aria-relevant="additions"></div>
  </footer>`;
}

function versioned(path) {
  const contents = readFileSync(new URL(path, import.meta.url));
  return path + '?v=' + createHash('sha256').update(contents).digest('hex').slice(0, 12);
}

export function renderPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${text(profile.name)} — Game Developer &amp; Simulation Engineer</title>
  <meta name="description" content="Explore Tolga Eren Akdemir’s games and marine simulation work, from an autonomous vessel simulator in Godot to prototypes in Unreal Engine and Unity.">
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${versioned('styles/main.css')}">
  <script src="scripts/theme.js"></script>
  <script defer src="${versioned('scripts/site.js')}"></script>
  <script defer src="scripts/gallery.js"></script>
</head>
<body>
  <a class="skip" href="#work">Skip to projects</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="#work" aria-label="tolgaea.me home">${brand}<span>tolgaea.me</span></a>
      <nav aria-label="Portfolio">
        <a href="#work" aria-current="location">Work</a>
        <a href="#in-progress">In Progress</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <button type="button" class="theme" aria-label="Dark mode">${icon('moon')}${icon('sun')}</button>
    </div>
  </header>
  <main class="wrap">${work()}${about()}</main>
  <div class="wrap">${contact()}</div>
  <dialog aria-labelledby="viewer-title">
    <div class="viewer">
      <div class="viewer-bar">
        <h2 id="viewer-title"></h2>
        <button type="button" data-close aria-label="Close gallery" autofocus>${icon('close')}</button>
      </div>
      <div class="viewport"><img alt=""></div>
      <div class="viewer-bar">
        ${controls('project')}
        <div class="filmstrip" role="group" aria-label="Choose a screenshot"></div>
        <a class="inline-link" ${external}>Full size ${icon('external')}</a>
      </div>
    </div>
  </dialog>
</body>
</html>
`;
}
