import { onSync } from '../services/sheets.js';

let indicatorEl = null;

export function createSyncIndicator() {
  if (indicatorEl) return indicatorEl;
  indicatorEl = document.createElement('div');
  indicatorEl.id = 'syncIndicator';
  indicatorEl.className = 'sync-indicator';
  indicatorEl.innerHTML = '<span class="sync-dot idle" id="syncDot"></span><span id="syncText">Synced</span>';
  document.body.appendChild(indicatorEl);
  onSync(updateIndicator);
  return indicatorEl;
}

function updateIndicator(status) {
  if (!indicatorEl) return;
  const dot = indicatorEl.querySelector('#syncDot');
  const text = indicatorEl.querySelector('#syncText');
  indicatorEl.classList.add('visible');
  switch (status.type) {
    case 'syncing':
      dot.className = 'sync-dot syncing';
      text.textContent = 'Syncing...';
      break;
    case 'success':
      dot.className = 'sync-dot success';
      text.textContent = status.count ? `${status.count} properties live` : 'Synced';
      setTimeout(() => { if (indicatorEl) indicatorEl.classList.remove('visible'); }, 3000);
      break;
    case 'error':
      dot.className = 'sync-dot error';
      text.textContent = 'Sync error — retrying...';
      break;
    case 'polling_started':
      dot.className = 'sync-dot success';
      text.textContent = `Auto-refresh ${Math.round(status.interval / 1000)}s`;
      break;
    case 'polling_stopped':
      dot.className = 'sync-dot idle';
      text.textContent = 'Live sync paused';
      break;
    default:
      dot.className = 'sync-dot idle';
      text.textContent = 'Idle';
  }
}

export function showSyncStatus(message, type) {
  if (!indicatorEl) createSyncIndicator();
  const dot = indicatorEl.querySelector('#syncDot');
  const text = indicatorEl.querySelector('#syncText');
  indicatorEl.classList.add('visible');
  text.textContent = message;
  dot.className = `sync-dot ${type === 'success' ? 'success' : type === 'error' ? 'error' : type === 'warning' ? 'syncing' : 'idle'}`;
  setTimeout(() => { if (indicatorEl) indicatorEl.classList.remove('visible'); }, 4000);
}
