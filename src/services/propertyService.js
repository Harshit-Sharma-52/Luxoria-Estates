import { getProperties, setRemoteProperties, addProperty, updateProperty as stateUpdate, removeProperty as stateRemove, removeDeletedId, clearCache } from '../state/properties.js';
import { apiGet, apiPost } from './api.js';
import { getImageUrl } from '../utils/imageUtils.js';
import { getSyncStatus, syncNow } from './sheets.js';
import { CONFIG } from '../config/index.js';

export function normalizeProperty(raw) {
  if (!raw) return null;
  return {
    id: parseInt(raw.id) || 0,
    title: String(raw.title || '').trim(),
    location: String(raw.location || '').trim(),
    price: parseFloat(raw.price) || 0,
    priceLabel: String(raw.priceLabel || raw.pricelabel || ''),
    beds: parseInt(raw.beds) || 0,
    baths: parseInt(raw.baths) || 0,
    sqft: parseInt(raw.sqft) || 0,
    type: String(raw.type || 'sale').trim(),
    category: String(raw.category || 'luxury').trim(),
    tag: String(raw.tag || '').trim(),
    description: String(raw.description || '').trim(),
    features: Array.isArray(raw.features)
      ? raw.features.map(f => String(f).trim()).filter(Boolean)
      : typeof raw.features === 'string'
        ? raw.features.split(',').map(f => f.trim()).filter(Boolean)
        : [],
    year: parseInt(raw.year) || new Date().getFullYear(),
    agent: parseInt(raw.agent) || 1,
    color: String(raw.color || 'linear-gradient(135deg, #1a1a2e, #16213e)'),
    image: raw.image || null,
    imageUrl: getImageUrl(raw.image),
    created: raw.created || new Date().toISOString()
  };
}

export function normalizeProperties(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map(normalizeProperty).filter(Boolean);
}

export async function fetchAllProperties(forceRefresh) {
  try {
    const data = await apiGet('properties', { cacheKey: forceRefresh ? null : 'properties' });
    if (data && data.properties && data.properties.length > 0) {
      const normalized = normalizeProperties(data.properties);
      setRemoteProperties(normalized);
      return normalized;
    }
  } catch (e) {
    console.warn('Failed to fetch properties from server:', e);
  }
  const local = getProperties();
  return normalizeProperties(local);
}

export async function addPropertySync(propData) {
  const normalized = normalizeProperty(propData);
  if (!normalized) throw new Error('Invalid property data');
  addProperty(normalized);
  try {
    const result = await apiPost('properties', {
      action: 'add',
      id: normalized.id,
      title: normalized.title,
      location: normalized.location,
      price: normalized.price,
      priceLabel: normalized.priceLabel,
      beds: normalized.beds,
      baths: normalized.baths,
      sqft: normalized.sqft,
      type: normalized.type,
      category: normalized.category,
      tag: normalized.tag,
      description: normalized.description || '',
      features: normalized.features.join(', '),
      year: normalized.year,
      agent: normalized.agent || 1,
      color: normalized.color || 'linear-gradient(135deg, #1a1a2e, #16213e)',
      image: normalized.image || ''
    });
    if (result && result.success) syncNow();
  } catch (e) {
    console.warn('Property saved locally, server sync pending.');
  }
  return normalized;
}

export async function updatePropertySync(id, updates) {
  const props = getProperties();
  const existing = props.find(p => p.id === id);
  const merged = { ...existing, ...updates };
  stateUpdate(id, updates);
  try {
    const result = await apiPost('properties', {
      action: 'edit',
      id: merged.id,
      title: merged.title || '',
      location: merged.location || '',
      price: merged.price || 0,
      priceLabel: merged.priceLabel || '',
      beds: merged.beds || 0,
      baths: merged.baths || 0,
      sqft: merged.sqft || 0,
      type: merged.type || 'sale',
      category: merged.category || 'luxury',
      tag: merged.tag || '',
      description: merged.description || '',
      features: (merged.features || []).join(', '),
      year: merged.year || 2026,
      agent: merged.agent || 1,
      color: merged.color || 'linear-gradient(135deg, #1a1a2e, #16213e)',
      image: merged.image || ''
    });
    if (result && result.success) syncNow();
  } catch (e) {
    console.warn('Property updated locally, server sync pending.');
  }
}

export async function deletePropertySync(id) {
  stateRemove(id);
  try {
    const result = await apiPost('properties', { action: 'delete', id });
    if (result && result.success) {
      removeDeletedId(id);
      syncNow();
    }
  } catch (e) {
    console.warn('Property deleted locally, server sync pending.');
  }
}

export function getSyncInfo() {
  return getSyncStatus();
}

export function getPropertiesByType(type) {
  return getProperties().filter(p => p.type === type);
}

export function getPropertiesByCategory(category) {
  return getProperties().filter(p => p.category === category);
}

export function getFeatured() {
  return getProperties().filter(p => p.tag === 'featured');
}

export function searchProperties(query) {
  if (!query || !query.trim()) return getProperties();
  const q = query.toLowerCase().trim();
  return getProperties().filter(p =>
    (p.title && p.title.toLowerCase().includes(q)) ||
    (p.location && p.location.toLowerCase().includes(q)) ||
    (p.description && p.description.toLowerCase().includes(q)) ||
    (p.type && p.type.toLowerCase().includes(q)) ||
    (p.category && p.category.toLowerCase().includes(q))
  );
}

export function sortProperties(props, sortBy, ascending) {
  const arr = [...props];
  const dir = ascending ? 1 : -1;
  arr.sort((a, b) => {
    let va = a[sortBy], vb = b[sortBy];
    if (typeof va === 'string') va = va.toLowerCase();
    if (typeof vb === 'string') vb = vb.toLowerCase();
    if (va < vb) return -1 * dir;
    if (va > vb) return 1 * dir;
    return 0;
  });
  return arr;
}
