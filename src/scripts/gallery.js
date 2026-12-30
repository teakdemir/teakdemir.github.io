(() => {
  const dialog = document.querySelector('dialog');
  const fullImage = dialog.querySelector('img');
  const original = dialog.querySelector('a');
  const dialogControls = dialog.querySelector('.controls');
  const filmstrip = dialog.querySelector('.filmstrip');
  const title = dialog.querySelector('h2');
  let current;

  function showChoices(slides, select) {
    filmstrip.hidden = slides.length < 2;
    filmstrip.replaceChildren();
    if (filmstrip.hidden) return;
    slides.forEach(({ url, alt }, i) => {
      const button = document.createElement('button');
      const thumbnail = new Image();
      thumbnail.alt = '';
      thumbnail.src = url;
      button.type = 'button';
      button.setAttribute('aria-label', 'Show screenshot ' + (i + 1) + '. ' + alt);
      button.addEventListener('click', () => select(i));
      button.append(thumbnail);
      filmstrip.append(button);
    });
  }

  // One slide index per project, shared by its card and the full-size viewer.
  function controls(container, navigate) {
    container.querySelector('[data-prev]').addEventListener('click', () => navigate(-1));
    container.querySelector('[data-next]').addEventListener('click', () => navigate(1));
  }

  function swipe(element, navigate) {
    let start;
    element.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    element.addEventListener('touchcancel', () => { start = null; });
    element.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        navigate(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  for (const article of document.querySelectorAll('[data-gallery]')) {
    const cover = article.querySelector('.screen');
    const image = cover.querySelector('img');
    const preview = image.getAttribute('src');
    const name = article.querySelector('h2, h3').textContent;
    const output = article.querySelector('output');
    const slides = [...article.querySelectorAll('[data-screen]')].map(link => ({
      url: link.getAttribute('href'),
      alt: link.querySelector('img')?.alt ?? link.textContent.trim(),
    }));
    let index = 0;

    function render() {
      const { url, alt } = slides[index];
      const count = (index + 1) + ' / ' + slides.length;
      cover.href = url;
      if (slides.length > 1) {
        image.src = index === 0 ? preview : url;
        image.alt = alt;
      }
      if (output) output.textContent = count;
      if (current === navigate) {
        fullImage.alt = alt;
        fullImage.src = original.href = url;
        dialogControls.querySelector('output').textContent = count;
        [...filmstrip.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      }
    }

    function navigate(delta) {
      if (slides.length <= 1) return;
      index = (index + delta + slides.length) % slides.length;
      render();
    }

    if (output) {
      controls(article, navigate);
      swipe(cover, navigate);
      output.textContent = '1 / ' + slides.length;
    }
    if (!dialog.showModal) continue;
    for (const opener of article.querySelectorAll('.screen, [data-open]')) {
      opener.setAttribute('aria-haspopup', 'dialog');
      opener.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        current = navigate;
        title.textContent = name;
        dialogControls.hidden = slides.length <= 1;
        showChoices(slides, i => navigate(i - index));
        render();
        dialog.showModal();
      });
    }
  }

  controls(dialog, delta => current(delta));
  swipe(fullImage, delta => current(delta));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') current(-1);
    if (event.key === 'ArrowRight') current(1);
  });
  dialog.addEventListener('close', () => {
    current = null;
    filmstrip.replaceChildren();
    fullImage.removeAttribute('src');
  });
})();
