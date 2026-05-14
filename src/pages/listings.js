import { getProperties } from '../state/properties.js';
import { openPropertyDetail } from '../components/property-modal.js';
import { createPropertyImageHTML } from '../utils/imageUtils.js';

let currentFilter = 'all';
let visibleCount = 6;

export function renderListings(filter) {
  if (filter) { currentFilter = filter; visibleCount = 6; }
  const grid = document.getElementById('listingsGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (!grid) return;
  grid.innerHTML = '';
  let filtered = getProperties();
  if (currentFilter !== 'all') {
    filtered = getProperties().filter(p => p.category === currentFilter || p.type === currentFilter);
  }
  const toShow = filtered.slice(0, visibleCount);
  toShow.forEach(data => {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.onclick = () => openPropertyDetail(data.id);
    const topFeatures = (data.features || []).slice(0, 2);
    const desc = data.description || '';
    const shortDesc = desc.length > 100 ? desc.slice(0, 100) + '<span class="desc-more">..more</span>' : desc;
    card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-tags">
          ${data.tag === 'featured' ? '<span class="property-tag featured">Featured</span>' : ''}
          <span class="property-tag ${data.type}">${data.type === 'sale' ? 'For Sale' : 'For Rent'}</span>
          ${data.tag === 'new' ? '<span class="property-tag new">New</span>' : ''}
        </div>
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">📍 ${data.location}</div>
        <div class="property-card-year">Built ${data.year || 'N/A'}</div>
        ${topFeatures.length ? `<div class="property-card-features">${topFeatures.map(f => `<span class="property-card-feature">${f}</span>`).join('')}</div>` : ''}
        ${shortDesc ? `<p class="property-card-desc">${shortDesc}</p>` : ''}
        <div class="property-card-details">
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg> ${data.beds}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg> ${data.baths}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> ${data.sqft ? data.sqft.toLocaleString() : 'N/A'}</span>
        </div>
        <button class="property-card-btn">View Details</button>
      </div>`;
    grid.appendChild(card);
  });
  if (loadMoreBtn) {
    loadMoreBtn.style.display = filtered.length > visibleCount ? 'inline-block' : 'none';
  }
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => { btn.classList.toggle('active', btn.dataset.filter === currentFilter); });
}

export function loadMoreListings() {
  const spinner = document.getElementById('loadMoreSpinner');
  const btn = document.getElementById('loadMoreBtn');
  if (spinner) spinner.classList.add('active');
  if (btn) btn.disabled = true;
  setTimeout(() => {
    visibleCount += 6;
    renderListings();
    if (spinner) spinner.classList.remove('active');
    if (btn) btn.disabled = false;
  }, 800);
}
