import { apiGet } from './api.js';
import { setRemoteProperties, clearCache } from '../state/properties.js';
import { startPolling as startSheetsPolling, stopPolling, fetchProperties } from './sheets.js';
import { normalizeProperties } from './propertyService.js';
import { CONFIG } from '../config/index.js';

export async function loadRemoteProperties() {
  try {
    const data = await apiGet('properties');
    if (data.properties && data.properties.length > 0) {
      const normalized = normalizeProperties(data.properties);
      setRemoteProperties(normalized);
      return normalized;
    }
  } catch (e) {}
  return null;
}

export function startPolling(interval) {
  startSheetsPolling(interval || CONFIG.POLL_INTERVAL);
}

export function stopDataPolling() {
  stopPolling();
}

export function resetDataCache() {
  clearCache();
}
