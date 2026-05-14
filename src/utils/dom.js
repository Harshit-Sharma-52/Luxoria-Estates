export function $(selector, context) {
  return (context || document).querySelector(selector);
}

export function $$(selector, context) {
  return Array.from((context || document).querySelectorAll(selector));
}

export function createElement(tag, attrs, children) {
  const el = document.createElement(tag);
  if (attrs) {
    Object.entries(attrs).forEach(([key, val]) => {
      if (key === 'className') el.className = val;
      else if (key === 'style' && typeof val === 'object') Object.assign(el.style, val);
      else if (key.startsWith('on')) el.addEventListener(key.slice(2), val);
      else if (key === 'dataset') Object.assign(el.dataset, val);
      else el.setAttribute(key, val);
    });
  }
  if (children) {
    if (typeof children === 'string') el.innerHTML = children;
    else if (Array.isArray(children)) children.forEach(c => { if (c instanceof Node) el.appendChild(c); });
    else if (children instanceof Node) el.appendChild(children);
  }
  return el;
}

export function html(strings, ...vals) {
  return strings.reduce((acc, str, i) => acc + str + (vals[i] !== undefined ? vals[i] : ''), '');
}

export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

let toastTimer = null;

export function showToast(message, type) {
  const existing = document.getElementById('luxoriaToast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'luxoriaToast';
  const colors = {
    success: 'rgba(16,185,129,0.95)',
    error: 'rgba(239,68,68,0.95)',
    warning: 'rgba(245,158,11,0.95)',
    info: 'rgba(59,130,246,0.95)'
  };
  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  toast.style.cssText = `position:fixed;bottom:80px;right:20px;z-index:99999;background:${colors[type]||colors.info};color:#fff;padding:14px 24px;border-radius:12px;font-family:'Inter',sans-serif;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.4);display:flex;align-items:center;gap:10px;transform:translateY(20px);opacity:0;transition:all 0.3s cubic-bezier(0.4,0,0.2,1);backdrop-filter:blur(8px);max-width:400px;`;
  toast.innerHTML = `<span style="font-size:16px;font-weight:700;">${icons[type]||'ℹ'}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
