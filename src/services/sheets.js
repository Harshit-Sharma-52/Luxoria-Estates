import { CONFIG } from '../config/index.js';
import { apiGet } from './api.js';
import { setRemoteProperties, clearCache } from '../state/properties.js';
import { normalizeProperties } from './propertyService.js';

let pollTimer = null;
let pollCount = 0;
let lastSyncTime = 0;
let syncListeners = [];
let isSyncing = false;

export function onSync(callback) {
  syncListeners.push(callback);
  return () => {
    syncListeners = syncListeners.filter(l => l !== callback);
  };
}

function notifyListeners(status) {
  syncListeners.forEach(l => l(status));
}

export function getSyncStatus() {
  return {
    lastSync: lastSyncTime,
    isSyncing,
    pollCount
  };
}

export async function fetchProperties(force) {
  if (isSyncing && !force) return null;
  isSyncing = true;
  notifyListeners({ type: 'syncing', timestamp: Date.now() });
  try {
    const data = await apiGet('properties', { cacheKey: force ? null : 'properties' });
    if (data.properties && data.properties.length > 0) {
      const normalized = normalizeProperties(data.properties);
      setRemoteProperties(normalized);
      lastSyncTime = Date.now();
      notifyListeners({ type: 'success', timestamp: lastSyncTime, count: data.properties.length });
      return data.properties;
    }
    notifyListeners({ type: 'empty', timestamp: Date.now() });
    return null;
  } catch (err) {
    notifyListeners({ type: 'error', timestamp: Date.now(), error: err.message });
    return null;
  } finally {
    isSyncing = false;
  }
}

export function startPolling(interval) {
  stopPolling();
  const ms = interval || CONFIG.POLL_INTERVAL;
  pollTimer = setInterval(async () => {
    pollCount++;
    await fetchProperties();
  }, ms);
  notifyListeners({ type: 'polling_started', interval: ms });
}

export function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
    notifyListeners({ type: 'polling_stopped' });
  }
}

export function isPolling() {
  return pollTimer !== null;
}

export async function syncNow() {
  return fetchProperties(true);
}

export function resetSync() {
  clearCache();
  lastSyncTime = 0;
  pollCount = 0;
}
