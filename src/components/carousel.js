import { getProperties, getPropertyById } from '../state/properties.js';
import { openPropertyDetail } from './property-modal.js';
import { createPropertyImageHTML } from '../utils/imageUtils.js';

let featuredIndex = 0;
let featuredInterval = null;

export function initFeaturedCarousel() {
  const container = document.getElementById('featuredCarousel');
  const indicators = document.getElementById('featuredIndicators');
  if (!container) return;
  container.innerHTML = '';
  if (indicators) indicators.innerHTML = '';
  featuredIndex = 0;
  if (featuredInterval) clearInterval(featuredInterval);
  featuredInterval = null;
  const featured = getProperties().filter(p => p.tag === 'featured');
  featured.forEach((data, index) => {
    const card = document.createElement('div');
    card.className = 'featured-card';
    card.dataset.index = index;
    card.onclick = () => openPropertyDetail(data.id);
    const categoryLabel = data.category === 'luxury' ? 'Luxury' : data.category === 'modern' ? 'Modern' : data.category || '';
    const desc = data.description || '';
    const shortDesc = desc.length > 80 ? desc.slice(0, 80) + '<span class="desc-more">..more</span>' : desc;
    card.innerHTML = `
      <div class="featured-card-inner">
        <div class="featured-card-image">
          ${createPropertyImageHTML(data)}
          <div class="featured-badge">Featured</div>
          <div class="featured-price-badge">${data.priceLabel}</div>
        </div>
        <div class="featured-card-body">
          <h3 class="featured-card-title">${data.title}</h3>
          <div class="featured-card-location">📍 ${data.location}</div>
          <div class="featured-card-year">Built ${data.year || 'N/A'} · ${categoryLabel}</div>
          ${(data.features || []).length ? `<div class="featured-card-features">${(data.features || []).slice(0, 3).map(f => `<span class="featured-card-feature">${f}</span>`).join('')}</div>` : ''}
          ${shortDesc ? `<p class="featured-card-desc">${shortDesc}</p>` : ''}
          <div class="featured-card-details">
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
              ${data.beds} Beds
            </span>
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg>
              ${data.baths} Baths
            </span>
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              ${data.sqft ? data.sqft.toLocaleString() : 'N/A'} sqft
            </span>
          </div>
        </div>
      </div>`;
    container.appendChild(card);
    const dot = document.createElement('div');
    dot.className = 'featured-indicator' + (index === 0 ? ' active' : '');
    dot.dataset.index = index;
    dot.onclick = () => goToFeatured(index);
    indicators.appendChild(dot);
  });
  updateFeaturedCarousel();
  startFeaturedAutoRotate();
}

function updateFeaturedCarousel() {
  const items = document.querySelectorAll('.featured-card');
  const dots = document.querySelectorAll('.featured-indicator');
  const total = items.length;
  if (total === 0) return;
  const isMobile = window.innerWidth <= 768;
  const isTablet = window.innerWidth <= 1024;
  items.forEach((item, index) => {
    let offset = index - featuredIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    const absOffset = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;
    let s1 = 420, s2 = 620, s3 = 780;
    if (isMobile) { s1 = 280; s2 = 420; s3 = 550; }
    else if (isTablet) { s1 = 340; s2 = 520; s3 = 650; }
    item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    if (absOffset === 0) {
      item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
      item.style.opacity = '1';
      item.style.zIndex = '10';
    } else if (absOffset === 1) {
      item.style.transform = `translate(-50%, -50%) translateX(${sign * s1}px) translateZ(-200px) rotateY(${-sign * 30}deg) scale(${isMobile ? 0.88 : 0.85})`;
      item.style.opacity = '0.8';
      item.style.zIndex = '5';
    } else if (absOffset === 2) {
      item.style.transform = `translate(-50%, -50%) translateX(${sign * s2}px) translateZ(-350px) rotateY(${-sign * 40}deg) scale(${isMobile ? 0.75 : 0.7})`;
      item.style.opacity = '0.5';
      item.style.zIndex = '3';
    } else {
      item.style.transform = 'translate(-50%, -50%) translateZ(-500px) scale(0.5)';
      item.style.opacity = '0';
      item.style.zIndex = '1';
    }
  });
  dots.forEach((dot, i) => { dot.classList.toggle('active', i === featuredIndex); });
}

export function nextFeatured() {
  const items = document.querySelectorAll('.featured-card');
  if (items.length === 0) return;
  featuredIndex = (featuredIndex + 1) % items.length;
  updateFeaturedCarousel();
}

export function prevFeatured() {
  const items = document.querySelectorAll('.featured-card');
  if (items.length === 0) return;
  featuredIndex = (featuredIndex - 1 + items.length) % items.length;
  updateFeaturedCarousel();
}

function goToFeatured(index) {
  featuredIndex = index;
  updateFeaturedCarousel();
  resetFeaturedAutoRotate();
}

function startFeaturedAutoRotate() {
  featuredInterval = setInterval(() => nextFeatured(), 4500);
}

function resetFeaturedAutoRotate() {
  clearInterval(featuredInterval);
  startFeaturedAutoRotate();
}

export function updateCarouselOnResize() {
  updateFeaturedCarousel();
}
