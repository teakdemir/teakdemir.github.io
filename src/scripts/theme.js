// Apply the stored theme before the first paint, including on a local file.
document.documentElement.classList.add('js');
try {
  const preference = localStorage.getItem('portfolio-theme');
  if (preference === 'dark' || preference === 'light') {
    document.documentElement.dataset.theme = preference;
  }
} catch { /* Use the device preference when storage is disabled. */ }
