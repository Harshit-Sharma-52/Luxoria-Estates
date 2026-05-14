import { CONFIG } from '../config/index.js';

export function normalizeImageUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('//')) return 'https:' + trimmed;
  return null;
}

export function convertGoogleDriveUrl(url) {
  if (!url) return null;
  const match = url.match(/[?&]id=([^&]+)/);
  if (match) return `https://drive.google.com/uc?export=view&id=${match[1]}`;
  const fileMatch = url.match(/\/d\/([^/]+)/);
  if (fileMatch) return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;
  return url;
}

export function getImageUrl(url) {
  const parsed = normalizeImageUrl(url);
  if (!parsed) return CONFIG.FALLBACK_IMAGE;
  if (parsed.includes('drive.google.com') || parsed.includes('drive.usercontent.google.com')) {
    return convertGoogleDriveUrl(parsed);
  }
  return parsed;
}

export function createImageElement(src, alt, className) {
  const img = document.createElement('img');
  img.loading = 'lazy';
  if (src && typeof src === 'string' && src.startsWith('http')) {
    img.src = src;
    img.onerror = function () {
      this.onerror = null;
      this.style.display = 'none';
      const fallback = this.parentElement?.querySelector('.img-fallback');
      if (fallback) fallback.style.display = 'flex';
    };
  } else {
    img.style.display = 'none';
  }
  img.alt = alt || 'Luxury property';
  if (className) img.className = className;
  img.style.objectFit = 'cover';
  img.style.width = '100%';
  img.style.height = '100%';
  return img;
}

export function createPropertyImageHTML(data) {
  if (!data) return '';
  const imgUrl = getImageUrl(data.image);
  const hasImage = imgUrl !== CONFIG.FALLBACK_IMAGE && imgUrl !== null;
  if (hasImage) {
    return `<img src="${imgUrl}" alt="${data.title || 'Luxury property'}" class="prop-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" style="object-fit:cover;width:100%;height:100%;"><div class="img-fallback" style="display:none;width:100%;height:100%;background:${data.color || 'linear-gradient(135deg, #1a1a2e, #16213e)'};align-items:center;justify-content:center;"><span style="font-size:40px;opacity:0.3;">🏛️</span></div>`;
  }
  return `<div class="prop-img" style="background:${data.color || 'linear-gradient(135deg, #1a1a2e, #16213e)'};display:flex;align-items:center;justify-content:center;"><span style="font-size:40px;opacity:0.3;">🏛️</span></div>`;
}

export function preloadImage(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(false); return; }
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

export function validateImage(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|avif|svg)(\?.*)?$/i.test(trimmed) ||
    /^https?:\/\//i.test(trimmed);
}

export function createSkeletonLoader() {
  const div = document.createElement('div');
  div.className = 'skeleton-loader';
  div.style.cssText = 'width:100%;height:100%;background:linear-gradient(90deg,var(--carbon-medium) 25%,var(--carbon-light) 50%,var(--carbon-medium) 75%);background-size:200% 100%;animation:skeletonShimmer 1.5s ease-in-out infinite;border-radius:inherit;';
  return div;
}

export function createAspectRatioContainer(ratio) {
  const container = document.createElement('div');
  container.style.cssText = `position:relative;width:100%;padding-bottom:${(1 / ratio) * 100}%;overflow:hidden;background:var(--carbon-dark);`;
  const inner = document.createElement('div');
  inner.style.cssText = 'position:absolute;inset:0;';
  container.appendChild(inner);
  return { container, inner };
}
