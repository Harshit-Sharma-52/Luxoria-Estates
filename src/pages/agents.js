import { agentsData } from '../data/agents.js';

export function renderAgents() {
  const grid = document.getElementById('agentsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  agentsData.forEach(a => {
    const card = document.createElement('div');
    card.className = 'agent-card';
    card.innerHTML = `
      <div class="agent-avatar">
        ${a.initials}
        <div class="agent-avatar-ring"></div>
      </div>
      <h3 class="agent-name">${a.name}</h3>
      <div class="agent-role">${a.role}</div>
      <div class="agent-stats">
        <div class="agent-stat">
          <span class="agent-stat-value">${a.properties}</span>
          <span class="agent-stat-label">Properties</span>
        </div>
        <div class="agent-stat">
          <span class="agent-stat-value">${a.experience}</span>
          <span class="agent-stat-label">Years Exp</span>
        </div>
      </div>
      <button class="agent-contact" onclick="navigateTo('page-contact')">Contact Agent</button>`;
    grid.appendChild(card);
  });
}
