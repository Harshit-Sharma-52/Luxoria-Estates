import { servicesData } from '../data/services.js';

export function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  servicesData.forEach(s => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `<div class="service-icon">${s.icon}</div><h3 class="service-title">${s.title}</h3><p class="service-desc">${s.desc}</p>`;
    grid.appendChild(card);
  });
}
