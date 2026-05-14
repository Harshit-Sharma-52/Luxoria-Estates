import { animateHeroStats } from '../components/stats.js';
import { getProperties } from '../state/properties.js';
import { openPropertyDetail } from '../components/property-modal.js';
import { createPropertyImageHTML } from '../utils/imageUtils.js';

export function initHome() {
  animateHeroStats();
  renderAIRecommendations();
}

export function renderAIRecommendations() {
  const grid = document.getElementById('aiRecommendations');
  if (!grid) return;
  const props = getProperties();
  const picks = props.filter(p => p.tag === 'featured' || p.tag === 'new').slice(0, 8);
  if (picks.length === 0) return;
  grid.innerHTML = '';
  picks.forEach(data => {
    const match = Math.floor(85 + Math.random() * 15);
    const card = document.createElement('div');
    card.className = 'property-card';
    card.onclick = () => openPropertyDetail(data.id);
    const allFeatures = data.features || [];
    const categoryLabel = data.category === 'luxury' ? 'Luxury' : data.category === 'modern' ? 'Modern' : data.category || '';
    const desc = data.description || '';
    const shortDesc = desc.length > 100 ? desc.slice(0, 100) + '<span class="desc-more">..more</span>' : desc;
    card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-tags"><span class="property-tag featured">AI Match</span><span class="property-tag sale">${match}% Match</span></div>
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">📍 ${data.location}</div>
        <div class="property-card-year">Built ${data.year || 'N/A'} · ${categoryLabel}</div>
        ${allFeatures.length ? `<div class="property-card-features">${allFeatures.map(f => `<span class="property-card-feature">${f}</span>`).join('')}</div>` : ''}
        ${shortDesc ? `<p class="property-card-desc">${shortDesc}</p>` : ''}
        <div class="property-card-details">
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg> ${data.beds}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg> ${data.baths}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> ${data.sqft ? data.sqft.toLocaleString() : ''}</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}
