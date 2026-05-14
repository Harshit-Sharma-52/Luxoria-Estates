import { getProperties } from '../state/properties.js';
import { getUserData, removeSaved } from '../state/user.js';
import { openPropertyDetail } from '../components/property-modal.js';
import { createPropertyImageHTML } from '../utils/imageUtils.js';

export function renderSavedProperties() {
  const grid = document.getElementById('savedGrid');
  if (!grid) return;
  const saved = getProperties().filter(p => getUserData().savedProperties.includes(p.id));
  if (saved.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-state-icon">💎</div><div class="empty-state-text">No saved properties yet. Start exploring!</div><button class="btn-primary" onclick="navigateTo('page-listings')">Browse Properties</button></div>`;
    return;
  }
  grid.innerHTML = '';
  saved.forEach(data => {
    const card = document.createElement('div');
    card.className = 'property-card';
    const topFeatures = (data.features || []).slice(0, 2);
    const desc = data.description || '';
    const shortDesc = desc.length > 100 ? desc.slice(0, 100) + '<span class="desc-more">..more</span>' : desc;
    card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">📍 ${data.location}</div>
        <div class="property-card-year">Built ${data.year || 'N/A'}</div>
        ${topFeatures.length ? `<div class="property-card-features">${topFeatures.map(f => `<span class="property-card-feature">${f}</span>`).join('')}</div>` : ''}
        ${shortDesc ? `<p class="property-card-desc">${shortDesc}</p>` : ''}
        <div class="property-card-details">
          <span class="property-card-detail">🛏️ ${data.beds}</span>
          <span class="property-card-detail">🚿 ${data.baths}</span>
          <span class="property-card-detail">📐 ${data.sqft ? data.sqft.toLocaleString() : 'N/A'}</span>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="property-card-btn" onclick="openPropertyDetail(${data.id})" style="flex:1;">View</button>
          <button class="property-card-btn" onclick="removeSavedProperty(${data.id})" style="flex:0;padding:12px;border-color:var(--accent-purple);color:var(--accent-purple);">🗑️</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

window.removeSavedProperty = function(id) {
  removeSaved(id);
  renderSavedProperties();
};
