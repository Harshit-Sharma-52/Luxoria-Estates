import { CONFIG } from '../config/index.js';

export function parseImageUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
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
  if (!url) return CONFIG.FALLBACK_IMAGE;
  const parsed = parseImageUrl(url);
  if (!parsed) return CONFIG.FALLBACK_IMAGE;
  if (parsed.includes('drive.google.com') || parsed.includes('drive.usercontent.google.com')) {
    return convertGoogleDriveUrl(parsed);
  }
  return parsed;
}

export function createImageElement(src, alt, className) {
  const img = document.createElement('img');
  img.src = getImageUrl(src);
  img.alt = alt || 'Luxury property';
  if (className) img.className = className;
  img.loading = 'lazy';
  img.style.objectFit = 'cover';
  img.style.width = '100%';
  img.style.height = '100%';
  img.onerror = function () {
    this.src = CONFIG.FALLBACK_IMAGE;
    this.style.objectFit = 'contain';
  };
  return img;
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
