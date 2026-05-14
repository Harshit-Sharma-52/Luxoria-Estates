import { projectsData } from '../data/projects.js';
import { createPropertyImageHTML } from '../utils/imageUtils.js';

export function renderProjects() {
  const container = document.getElementById('projectsContainer');
  if (!container) return;
  container.innerHTML = '';
  projectsData.forEach(p => {
    const item = document.createElement('div');
    item.className = 'project-showcase-item';
    item.innerHTML = `
      <div class="project-showcase-image">
        ${createPropertyImageHTML(p)}
      </div>
      <div class="project-showcase-content">
        <span class="project-showcase-tag">${p.tag}</span>
        <h3 class="project-showcase-title">${p.title}</h3>
        <p class="project-showcase-desc">${p.desc}</p>
        <div class="project-showcase-features">
          ${p.features.map(f => `<span class="project-feature">${f}</span>`).join('')}
        </div>
      </div>`;
    container.appendChild(item);
  });
}
