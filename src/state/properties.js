import { CONFIG } from '../config/index.js';
import { propertiesData as localProperties } from '../data/properties.js';

let cached = null;
const DELETED_IDS_KEY = 'luxoria_deleted_ids';

function getDeletedIds() {
  try {
    const data = localStorage.getItem(DELETED_IDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

function addDeletedId(id) {
  const ids = getDeletedIds();
  if (!ids.includes(id)) {
    ids.push(id);
    localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
  }
}

export function removeDeletedId(id) {
  const ids = getDeletedIds().filter(did => did !== id);
  localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
}

function filterDeleted(props) {
  const deletedIds = getDeletedIds();
  if (deletedIds.length === 0) return props;
  return props.filter(p => !deletedIds.includes(p.id));
}

export function getProperties() {
  const stored = loadFromLocalStorage();
  if (stored && stored.length > 0) {
    cached = stored;
    return filterDeleted(cached);
  }
  if (cached && cached.length > 0) return filterDeleted(cached);
  if (window.__remoteProperties && window.__remoteProperties.length > 0) {
    cached = window.__remoteProperties;
    saveToLocalStorage(cached);
    return filterDeleted(cached);
  }
  cached = localProperties;
  return filterDeleted(cached);
}

function loadFromLocalStorage() {
  try {
    const data = localStorage.getItem(CONFIG.PROPERTIES_LOCAL_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return null;
}

function saveToLocalStorage(props) {
  try {
    localStorage.setItem(CONFIG.PROPERTIES_LOCAL_KEY, JSON.stringify(props));
  } catch (e) {}
}

export function getPropertyById(id) {
  return getProperties().find(p => p.id === id);
}

export function setRemoteProperties(props) {
  window.__remoteProperties = props;
  cached = props;
}

export function addProperty(prop) {
  const props = getProperties();
  const maxId = Math.max(...props.map(p => p.id), 0);
  prop.id = prop.id || maxId + 1;
  props.unshift(prop);
  cached = props;
  saveToLocalStorage(props);
}

export function updateProperty(id, updates) {
  const props = getProperties();
  const idx = props.findIndex(p => p.id === id);
  if (idx > -1) {
    Object.assign(props[idx], updates);
    cached = props;
    saveToLocalStorage(props);
  }
}

export function removeProperty(id) {
  const props = getProperties();
  const idx = props.findIndex(p => p.id === id);
  if (idx > -1) {
    props.splice(idx, 1);
    cached = props;
    saveToLocalStorage(props);
  }
  addDeletedId(id);
}

export function getFeaturedProperties() {
  return getProperties().filter(p => p.tag === 'featured');
}

export function getFilteredProperties(filter) {
  if (filter === 'all') return getProperties();
  return getProperties().filter(p => p.category === filter || p.type === filter);
}

export function clearCache() {
  cached = null;
}
