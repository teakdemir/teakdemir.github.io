(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const system = matchMedia('(prefers-color-scheme: dark)');

  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    theme.setAttribute('aria-pressed', String(dark));
  }
  theme.addEventListener('click', () => {
    root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Session only. */ }
    syncTheme();
  });
  system.addEventListener('change', syncTheme);
  syncTheme();

  const bar = document.querySelector('header');
  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  function highlightSection() {
    const threshold = bar.offsetHeight + Math.min(innerHeight * .25, 160);
    const atBottom = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 1;
    const index = atBottom ? sections.length - 1 :
      sections.reduce((active, section, i) => section.getBoundingClientRect().top <= threshold ? i : active, 0);
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', highlightSection, { passive: true });
  addEventListener('resize', highlightSection);
  highlightSection();

  const showcase = document.querySelector('.showcase');
  const picks = [...document.querySelectorAll('.shelf button')];
  const panels = picks.map(pick => document.getElementById(pick.getAttribute('aria-controls')));
  const stories = document.querySelectorAll('[data-story]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function selectProject(index, interactive) {
    const active = panels[index];
    panels.forEach((panel, i) => {
      panel.toggleAttribute('data-active', i === index);
      picks[i].setAttribute('aria-pressed', String(i === index));
    });
    stories.forEach(story => { story.hidden = story.dataset.story !== active.id; });
    document.getElementById('selection-index').textContent = String(index + 1).padStart(2, '0');

    if (!interactive) return;
    if (!motion.matches) {
      active.querySelector('.feature-art').animate([
        { clipPath: 'inset(0 20% 0 0)', opacity: .55 },
        { clipPath: 'inset(0)', opacity: 1 },
      ], { duration: 320, easing: 'cubic-bezier(.15,.8,.2,1)' });
    }
    const bounds = showcase.getBoundingClientRect();
    if (bounds.top < bar.offsetHeight - 2) {
      showcase.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' });
    }
  }

  picks.forEach((button, index) => {
    button.addEventListener('click', () => selectProject(index, true));
    button.addEventListener('keydown', event => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      const next = (index + delta + picks.length) % picks.length;
      picks[next].focus({ preventScroll: true });
      selectProject(next, true);
    });
  });
  selectProject(0, false);

  const copy = document.querySelector('[data-copy]');
  const email = document.querySelector('.email a');
  const status = document.querySelector('.email [role="status"]');
  let clearStatus;
  copy.addEventListener('click', async () => {
    clearTimeout(clearStatus);
    try {
      await navigator.clipboard.writeText(email.textContent);
      status.textContent = 'Copied';
      copy.classList.add('copied');
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(email);
      status.textContent = 'Email selected. Use Copy to save it.';
    }
    clearStatus = setTimeout(() => {
      status.textContent = '';
      copy.classList.remove('copied');
    }, 2600);
  });

  const button = document.querySelector('.surprise-button');
  const layer = document.querySelector('.surprises');
  const pictures = [...document.getElementById('surprise-images').content.children];
  let previous;

  button.addEventListener('click', () => {
    const choices = pictures.filter(picture => picture !== previous);
    previous = choices[Math.floor(Math.random() * choices.length)];
    const image = previous.cloneNode();
    image.hidden = true;
    image.onerror = () => image.remove();
    image.onload = () => {
      // Keep the whole picture above the button, even in a short viewport.
      const width = layer.clientWidth;
      const height = button.getBoundingClientRect().top - layer.getBoundingClientRect().top;
      if (height < 64 || height > layer.clientHeight) return image.remove();
      const size = Math.min(132, width * .285, height * .55);
      const margin = size / 2 + 14;
      const room = height - 2 * margin;
      const rise = Math.min(40, room);
      image.style.maxWidth = image.style.maxHeight = size + 'px';
      image.style.left = margin + Math.random() * (width - 2 * margin) + 'px';
      image.style.top = margin + rise + Math.random() * (room - rise) + 'px';
      image.style.setProperty('--rise', -rise + 'px');
      image.style.setProperty('--tilt', Math.random() * 18 - 9 + 'deg');
      image.hidden = false;
      setTimeout(() => image.remove(), 2100);
    };
    if (layer.childElementCount >= 18) layer.firstElementChild.remove();
    layer.append(image);
    if (!motion.matches) {
      button.querySelector('.button-cap').animate([
        { transform: 'translateY(2px)' }, { transform: 'translateY(0)' }
      ], { duration: 140, easing: 'steps(2)' });
    }
  });
  button.hidden = false;
})();
