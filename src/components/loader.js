export function initLoader() {
  const loader = document.getElementById('loader');
  const barFill = document.querySelector('.loader-bar-fill');
  if (!loader || !barFill) return;
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 8 + 2;
    if (progress > 100) progress = 100;
    barFill.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 400);
    }
  }, 120);
}

export function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }
}
