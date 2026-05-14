import { getPropertyById } from '../state/properties.js';
import { addEnquiry } from '../state/enquiries.js';
import { apiPost } from '../services/api.js';
import { getImageUrl } from '../utils/imageUtils.js';

export function openPropertyDetail(id) {
  const data = getPropertyById(id);
  if (!data) return;
  const overlay = document.getElementById('propertyOverlay');
  const body = document.getElementById('propertyDetailBody');
  const imgUrl = getImageUrl(data.image);
  const hasImage = imgUrl !== null;
  body.innerHTML = `
    <div class="property-detail-grid">
      <div>
        <div class="property-detail-gallery">
          ${hasImage
            ? `<img src="${imgUrl}" alt="${data.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div style="display:none;width:100%;height:100%;background:${data.color};align-items:center;justify-content:center;"><span style="font-size:64px;opacity:0.3;">🏛️</span></div>`
            : `<div style="width:100%;height:100%;background:${data.color};display:flex;align-items:center;justify-content:center;"><span style="font-size:64px;opacity:0.3;">🏛️</span></div>`
          }
        </div>
        <div class="property-detail-price">${data.priceLabel}</div>
        <h2 class="property-detail-title">${data.title}</h2>
        <div class="property-detail-location">📍 ${data.location}</div>
        <div class="property-detail-specs">
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.beds}</span>
            <span class="property-detail-spec-label">Bedrooms</span>
          </div>
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.baths}</span>
            <span class="property-detail-spec-label">Bathrooms</span>
          </div>
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.sqft ? data.sqft.toLocaleString() : 'N/A'}</span>
            <span class="property-detail-spec-label">Sq Ft</span>
          </div>
        </div>
        <p class="property-detail-desc">${data.description || ''}</p>
        ${data.features ? `<div class="property-detail-features">${data.features.map(f => `<span class="property-detail-feature">${f}</span>`).join('')}</div>` : ''}
        <button class="btn-primary" onclick="closePropertyDetail(); navigateTo('page-booking');" style="margin-top: 10px;">
          📅 Book a Viewing
        </button>
      </div>
      <div>
        <div style="padding: 24px; background: var(--carbon-medium); border-radius: 16px; border: 1px solid var(--metal-dark);">
          <h3 style="font-family: 'Playfair Display', serif; font-size: 18px; margin-bottom: 16px;">Request Information</h3>
          <div class="form-group">
            <label>Your Name</label>
            <input type="text" id="inqName" placeholder="Enter your name">
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="inqEmail" placeholder="Enter your email">
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea id="inqMsg" rows="4" placeholder="I'm interested in ${data.title || ''}..."></textarea>
          </div>
          <button class="submit-btn" onclick="sendPropertyInquiry(${data.id}, '${(data.title || '').replace(/'/g, "\\'")}', this)">Send Inquiry</button>
        </div>
      </div>
    </div>`;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closePropertyDetail() {
  const overlay = document.getElementById('propertyOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

export async function sendPropertyInquiry(propertyId, propertyTitle, btnEl) {
  const name = document.getElementById('inqName')?.value.trim();
  const email = document.getElementById('inqEmail')?.value.trim();
  const msg = document.getElementById('inqMsg')?.value.trim();
  if (!name || !email) {
    alert('Please enter your name and email.');
    return;
  }
  if (btnEl) { btnEl.textContent = 'Sending...'; btnEl.disabled = true; }
  const result = await apiPost('inquiry', { propertyId, propertyTitle, name, email, message: msg });
  if (result.success) {
    addEnquiry({ name, email, property: propertyTitle, date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), msg });
    alert(result.message);
    ['inqName', 'inqEmail', 'inqMsg'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  } else {
    alert(result.error || 'Failed to send inquiry.');
  }
  if (btnEl) { btnEl.textContent = 'Send Inquiry'; btnEl.disabled = false; }
}
