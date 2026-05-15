import { getProperties } from '../state/properties.js';
import { addPropertySync, updatePropertySync, deletePropertySync } from '../services/propertyService.js';
import { getCurrentUser } from '../state/auth.js';
import { agentsData } from '../data/agents.js';
import { getEnquiries, getEnquiryByIdx } from '../state/enquiries.js';
import { getImageUrl } from '../utils/imageUtils.js';
import { showToast } from '../utils/dom.js';

export function renderAdminDashboard() {
  const statsContainer = document.getElementById('adminStats');
  const tableBody = document.getElementById('adminTableBody');
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    if (window.navigateTo) window.navigateTo('page-dashboard');
    return;
  }
  const props = getProperties();
  if (statsContainer) {
    statsContainer.innerHTML = `
      <div class="dashboard-card" onclick="showAdminReports()">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Total Properties</span>
          <div class="dashboard-card-icon">🏛️</div>
        </div>
        <div class="dashboard-card-value">${props.length}</div>
        <div class="dashboard-card-change up">↑ Click for reports</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-listings')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Active Listings</span>
          <div class="dashboard-card-icon">📋</div>
        </div>
        <div class="dashboard-card-value">${props.filter(p => p.tag === 'featured').length}</div>
        <div class="dashboard-card-change up">↑ Browse listing</div>
      </div>
      <div class="dashboard-card" onclick="showAdminReports()">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Total Value</span>
          <div class="dashboard-card-icon">💰</div>
        </div>
        <div class="dashboard-card-value">₹184M+</div>
        <div class="dashboard-card-change up">↑ Portfolio growing</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-agents')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Active Agents</span>
          <div class="dashboard-card-icon">👥</div>
        </div>
        <div class="dashboard-card-value">${agentsData.length}</div>
        <div class="dashboard-card-change up">↑ View agents</div>
      </div>`;
  }
  if (tableBody) {
    tableBody.innerHTML = props.map(p => {
      const imgUrl = getImageUrl(p.image);
      const hasImg = imgUrl !== null && imgUrl !== '';
      return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            ${hasImg ? `<img src="${imgUrl}" alt="${p.title}" style="width:40px;height:30px;border-radius:4px;object-fit:cover;" onerror="this.style.display='none'">` : `<div style="width:40px;height:30px;background:${p.color || '#1a1a2e'};border-radius:4px;display:flex;align-items:center;justify-content:center;"><span style="font-size:14px;opacity:0.3;">🏛️</span></div>`}
            <span style="font-weight:600;">${p.title}</span>
          </div>
        </td>
        <td>${p.priceLabel}</td>
        <td>${p.location ? p.location.split(',')[0] : ''}</td>
        <td>${p.type}</td>
        <td><span class="dashboard-status ${p.tag === 'featured' ? 'active' : 'pending'}">${p.tag || 'standard'}</span></td>
        <td>
          <div style="display:flex;gap:4px;">
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;" onclick="adminEditProperty(${p.id})">✏️</button>
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;border-color:rgba(16,185,129,0.3);color:#10b981;" onclick="adminToggleFeatured(${p.id})">⭐</button>
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;border-color:rgba(239,68,68,0.3);color:#ef4444;" onclick="adminDeleteProperty(${p.id})">🗑️</button>
          </div>
        </td>
      </tr>`;
    }).join('');
  }
}

export function openAddPropertyModal() {
  closeAddPropertyModal();
  document.getElementById('addPropertyOverlay').classList.add('active');
}

export function closeAddPropertyModal() {
  document.getElementById('addPropertyOverlay').classList.remove('active');
  document.getElementById('addPropertyForm').reset();
  document.getElementById('addPropertyForm').onsubmit = addNewProperty;
  const headerTitle = document.querySelector('#addPropertyOverlay .modal-title');
  if (headerTitle) headerTitle.textContent = 'Add Property';
  const submitBtn = document.querySelector('#addPropertyForm .submit-btn');
  if (submitBtn) submitBtn.textContent = 'Add Property';
}

export async function addNewProperty(e) {
  e.preventDefault();
  const newProp = {
    title: document.getElementById('propTitle').value,
    location: document.getElementById('propLocation').value,
    priceLabel: document.getElementById('propPrice').value,
    type: document.getElementById('propType').value,
    beds: parseInt(document.getElementById('propBeds').value) || 4,
    baths: parseInt(document.getElementById('propBaths')?.value) || 4,
    sqft: parseInt(document.getElementById('propSqft')?.value) || 3000,
    image: document.getElementById('propImage').value || 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?w=800',
    tag: document.getElementById('propTag')?.value || 'new',
    category: document.getElementById('propCategory')?.value || 'luxury',
    color: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    description: document.getElementById('propDesc').value || 'A stunning luxury property curated exclusively by Luxoria Estates.',
    features: (document.getElementById('propFeatures')?.value || '').split(',').map(f => f.trim()).filter(Boolean),
    year: 2026,
    agent: 1
  };
  try {
    await addPropertySync(newProp);
    closeAddPropertyModal();
    showToast('Property added successfully! Syncing to server...', 'success');
  } catch (err) {
    showToast('Property saved locally but server sync pending.', 'warning');
    closeAddPropertyModal();
  }
  if (document.getElementById('page-admin').classList.contains('active')) renderAdminDashboard();
}

export function showAdminReports() {
  const body = document.getElementById('reportsBody');
  const props = getProperties();
  const featured = props.filter(p => p.tag === 'featured').length;
  const types = {};
  const enquiryData = getEnquiries();
  props.forEach(p => { types[p.type] = (types[p.type] || 0) + 1; });
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${props.length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Total Properties</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${featured}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Featured Listings</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${Object.keys(types).length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Property Types</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${enquiryData.length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Active Enquiries</div>
      </div>
    </div>
    <h4 style="font-family:'Playfair Display',serif;font-size:16px;margin:0 0 12px;color:var(--text-primary);">Property Type Breakdown</h4>
    <div style="margin-bottom:24px;">
      ${Object.entries(types).map(([t, c]) => `
        <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04);font-size:13px;">
          <span style="color:var(--text-secondary);">${t}</span>
          <span style="color:var(--text-primary);font-weight:600;">${c}</span>
        </div>`).join('')}
    </div>
    <h4 style="font-family:'Playfair Display',serif;font-size:16px;margin:0 0 12px;color:var(--text-primary);">Recent Enquiries</h4>
    ${enquiryData.map((e, i) => `
      <div style="background:rgba(18,18,30,0.4);border:1px solid var(--metal-dark);border-radius:10px;padding:14px 18px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-weight:600;font-size:13px;color:var(--text-primary);">${e.name} — ${e.property}</div>
          <div style="font-size:12px;color:var(--text-dim);">${e.date}</div>
        </div>
        <button class="quick-action-btn" style="padding:5px 12px;font-size:11px;" onclick="viewAdminEnquiry(${i})">View</button>
      </div>`).join('')}`;
  document.getElementById('reportsOverlay').classList.add('active');
}

export function closeReportsModal() {
  document.getElementById('reportsOverlay').classList.remove('active');
}

export function closeEnquiryModal() {
  document.getElementById('enquiryOverlay').classList.remove('active');
}

window.viewAdminEnquiry = function(idx) {
  const e = getEnquiryByIdx(idx);
  if (!e) return;
  document.getElementById('enquiryBody').innerHTML = `
    <div style="display:grid;gap:16px;">
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Name</label><div style="color:var(--text-primary);font-size:15px;font-weight:600;margin-top:4px;">${e.name}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Email</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.email}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Property</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.property}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Date</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.date}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Message</label><div style="color:var(--text-secondary);font-size:14px;margin-top:4px;line-height:1.6;background:rgba(18,18,30,0.4);border-radius:8px;padding:12px;">${e.msg}</div></div>
    </div>`;
  document.getElementById('enquiryOverlay').classList.add('active');
};

window.adminEditProperty = function(id) {
  const props = getProperties();
  const p = props.find(prop => prop.id === id);
  if (!p) { showToast('Property not found', 'error'); return; }
  document.getElementById('propTitle').value = p.title || '';
  document.getElementById('propLocation').value = p.location || '';
  document.getElementById('propPrice').value = p.priceLabel || '';
  document.getElementById('propType').value = p.type || 'Penthouse';
  document.getElementById('propBeds').value = p.beds || 4;
  const bathInput = document.getElementById('propBaths');
  if (bathInput) bathInput.value = p.baths || 4;
  const sqftInput = document.getElementById('propSqft');
  if (sqftInput) sqftInput.value = p.sqft || 3000;
  document.getElementById('propImage').value = p.image || '';
  document.getElementById('propDesc').value = p.description || '';
  const featuresInput = document.getElementById('propFeatures');
  if (featuresInput) featuresInput.value = (p.features || []).join(', ');
  const tagInput = document.getElementById('propTag');
  if (tagInput) tagInput.value = p.tag || 'new';
  const categoryInput = document.getElementById('propCategory');
  if (categoryInput) categoryInput.value = p.category || 'luxury';
  const form = document.getElementById('addPropertyForm');
  const submitBtn = form.querySelector('.submit-btn');
  if (submitBtn) submitBtn.textContent = 'Save Property';
  form.onsubmit = async function(e) {
    e.preventDefault();
    const updates = {
      title: document.getElementById('propTitle').value,
      location: document.getElementById('propLocation').value,
      priceLabel: document.getElementById('propPrice').value,
      type: document.getElementById('propType').value,
      beds: parseInt(document.getElementById('propBeds').value) || 4,
      baths: parseInt(document.getElementById('propBaths')?.value) || 4,
      sqft: parseInt(document.getElementById('propSqft')?.value) || 3000,
      image: document.getElementById('propImage').value,
      description: document.getElementById('propDesc').value,
      features: (document.getElementById('propFeatures')?.value || '').split(',').map(f => f.trim()).filter(Boolean),
      tag: document.getElementById('propTag')?.value || 'standard',
      category: document.getElementById('propCategory')?.value || 'luxury'
    };
    try {
      await updatePropertySync(id, updates);
      closeAddPropertyModal();
      showToast('Property updated successfully!', 'success');
    } catch (err) {
      closeAddPropertyModal();
      showToast('Property updated locally but server sync pending.', 'warning');
    }
    if (document.getElementById('page-admin').classList.contains('active')) renderAdminDashboard();
  };
  document.getElementById('addPropertyOverlay').classList.add('active');
  const headerTitle = document.querySelector('#addPropertyOverlay .modal-title');
  if (headerTitle) headerTitle.textContent = 'Edit Property';
};

window.adminDeleteProperty = async function(id) {
  if (!confirm('Delete this property? This action cannot be undone.')) return;
  try {
    await deletePropertySync(id);
    if (document.getElementById('page-admin').classList.contains('active')) renderAdminDashboard();
    showToast('Property deleted successfully!', 'success');
  } catch (err) {
    if (document.getElementById('page-admin').classList.contains('active')) renderAdminDashboard();
    showToast('Property deleted locally but server sync pending.', 'warning');
  }
};

window.adminToggleFeatured = async function(id) {
  const props = getProperties();
  const p = props.find(prop => prop.id === id);
  if (!p) return;
  const newTag = p.tag === 'featured' ? 'standard' : 'featured';
  try {
    await updatePropertySync(id, { tag: newTag });
    showToast(`Property ${newTag === 'featured' ? 'featured' : 'unfeatured'}`, 'success');
  } catch (err) {
    showToast('Toggle saved locally. Server sync pending.', 'warning');
  }
  renderAdminDashboard();
};
