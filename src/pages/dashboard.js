import { getProperties } from '../state/properties.js';
import { getCurrentUser } from '../state/auth.js';
import { getUserData } from '../state/user.js';
import { getEnquiries } from '../state/enquiries.js';

export function renderDashboard() {
  const cardsContainer = document.getElementById('dashboardCards');
  const tableBody = document.getElementById('dashboardTableBody');
  const userName = document.getElementById('dashboardUserName');
  const user = getCurrentUser();
  const userData = getUserData();
  const enquiryData = getEnquiries();
  if (userName) userName.textContent = user ? user.name : userData.name;
  if (cardsContainer) {
    cardsContainer.innerHTML = `
      <div class="dashboard-card" onclick="navigateTo('page-saved')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Saved Properties</span>
          <div class="dashboard-card-icon">💎</div>
        </div>
        <div class="dashboard-card-value">${userData.savedProperties.length}</div>
        <div class="dashboard-card-change up">↑ Click to view</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-booking')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Viewings</span>
          <div class="dashboard-card-icon">👁️</div>
        </div>
        <div class="dashboard-card-value">${userData.consultations.length}</div>
        <div class="dashboard-card-change up">↑ Book a viewing</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-listings')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Properties Viewed</span>
          <div class="dashboard-card-icon">📊</div>
        </div>
        <div class="dashboard-card-value">${userData.recentViews.length}</div>
        <div class="dashboard-card-change up">↑ Browse all</div>
      </div>
      <div class="dashboard-card" onclick="document.querySelector('.dashboard-table-wrap')?.scrollIntoView({behavior:'smooth'})">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Enquiries</span>
          <div class="dashboard-card-icon">📩</div>
        </div>
        <div class="dashboard-card-value">${enquiryData.length}</div>
        <div class="dashboard-card-change up">↑ Active enquiries</div>
      </div>`;
  }
  if (tableBody) {
    const items = [
      ...userData.consultations.map(c => ({ type: 'booking', title: c.property, date: c.date, status: c.status })),
      ...enquiryData.map(e => ({ type: 'enquiry', title: e.property, date: e.date, status: 'new', name: e.name, email: e.email, msg: e.msg }))
    ];
    items.sort((a, b) => new Date(b.date) - new Date(a.date));
    tableBody.innerHTML = items.map(item => {
      const actionBtn = item.type === 'enquiry'
        ? `<button class="quick-action-btn" style="padding:6px 14px;font-size:11px;" onclick="viewEnquiryDetail('${item.name}', '${item.email}', '${item.title}', '${item.date}', '${(item.msg || '').replace(/'/g, "\\'")}')">Reply</button>`
        : `<button class="quick-action-btn" style="padding:6px 14px;font-size:11px;" onclick="navigateTo('page-booking')">View</button>`;
      return `
      <tr>
        <td>${item.type === 'enquiry' ? '📩 ' + item.title : '📅 ' + item.title}${item.name ? ' <span style="color:var(--text-dim);font-size:11px;">(' + item.name + ')</span>' : ''}</td>
        <td>${item.date}</td>
        <td><span class="dashboard-status ${item.status}">${item.status}</span></td>
        <td>${actionBtn}</td>
      </tr>`;
    }).join('');
  }
}

window.viewEnquiryDetail = function(name, email, property, date, msg) {
  document.getElementById('enquiryBody').innerHTML = `
    <div style="display:grid;gap:16px;">
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Name</label><div style="color:var(--text-primary);font-size:15px;font-weight:600;margin-top:4px;">${name}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Email</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${email}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Property</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${property}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Date</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${date}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Message</label><div style="color:var(--text-secondary);font-size:14px;margin-top:4px;line-height:1.6;background:rgba(18,18,30,0.4);border-radius:8px;padding:12px;">${msg}</div></div>
    </div>`;
  document.getElementById('enquiryOverlay').classList.add('active');
};
