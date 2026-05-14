export function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const text = stat.textContent;
    const target = parseInt(text.replace(/[^0-9]/g, ''));
    if (!target) return;
    const suffix = text.replace(/[0-9]/g, '');
    let current = 0;
    const increment = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      stat.innerHTML = current.toLocaleString() + suffix;
    }, 30);
  });
}

export function animateHeroStats() {
  const stats = [
    { el: 'statProperties', target: 500, suffix: '+' },
    { el: 'statClients', target: 200, suffix: '+' },
    { el: 'statCities', target: 50, suffix: '+' }
  ];
  stats.forEach(s => {
    const el = document.getElementById(s.el);
    if (!el) return;
    let current = 0;
    const increment = Math.ceil(s.target / 40);
    const timer = setInterval(() => {
      current += increment;
      if (current >= s.target) { current = s.target; clearInterval(timer); }
      el.textContent = current.toLocaleString() + s.suffix;
    }, 25);
  });
}
