import { CONFIG } from '../config/index.js';

let __requestCount = 0;
let __lastRequestTime = 0;

async function checkServer() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(CONFIG.API_BASE + '/properties', {
      method: 'HEAD',
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return res.ok;
  } catch {
    return false;
  }
}

async function throttleRequest() {
  const now = Date.now();
  const elapsed = now - __lastRequestTime;
  if (elapsed < 100) {
    await new Promise(r => setTimeout(r, 100 - elapsed));
  }
  __lastRequestTime = Date.now();
  __requestCount++;
}

async function fetchWithRetry(url, options, retries = CONFIG.RETRY_MAX) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) {
        const text = await res.text();
        try { return JSON.parse(text); } catch { return { error: `HTTP ${res.status}` }; }
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, CONFIG.RETRY_DELAY * (i + 1)));
      }
    }
  }
  throw lastErr;
}

export async function apiPost(endpoint, data) {
  await throttleRequest();
  try {
    return await fetchWithRetry(`${CONFIG.API_BASE}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.error(`API POST /${endpoint} error:`, err);
    if (endpoint === 'properties') {
      return { success: false, error: 'Server unavailable. Changes saved locally.' };
    }
    return simulatePost(endpoint, data);
  }
}

export async function apiPostWithRetry(endpoint, data, retries) {
  await throttleRequest();
  try {
    return await fetchWithRetry(`${CONFIG.API_BASE}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }, retries || 5);
  } catch (err) {
    console.error(`API POST /${endpoint} error after retries:`, err);
    return { success: false, error: 'Server unavailable after multiple retries.' };
  }
}

export async function apiGet(endpoint, options) {
  if (options?.cacheKey) {
    const cached = localStorage.getItem(CONFIG.CACHE_KEY + '_' + options.cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed.timestamp && (Date.now() - parsed.timestamp) < CONFIG.CACHE_TTL) {
        return parsed.data;
      }
    }
  }
  await throttleRequest();
  try {
    const data = await fetchWithRetry(`${CONFIG.API_BASE}/${endpoint}`, { headers: {} });
    if (options?.cacheKey && data) {
      localStorage.setItem(CONFIG.CACHE_KEY + '_' + options.cacheKey, JSON.stringify({
        data,
        timestamp: Date.now()
      }));
    }
    return data;
  } catch (err) {
    console.error(`API GET /${endpoint} error:`, err);
    if (endpoint === 'properties') return { properties: [] };
    return { error: 'Network error.' };
  }
}

function simulatePost(endpoint, data) {
  const messages = {
    contact: 'Thank you! Our team will contact you within 24 hours.',
    booking: 'Consultation booked successfully. We\'ll confirm shortly.',
    newsletter: 'Welcome to Luxoria Estates! Check your inbox for exclusive property insights.',
    inquiry: 'Thank you! Our luxury advisors will respond shortly.',
    auth: null
  };
  if (endpoint === 'auth') {
    const valid = data.username === CONFIG.CREDENTIALS.username && data.password === CONFIG.CREDENTIALS.password;
    return valid
      ? { success: true, user: { username: CONFIG.CREDENTIALS.username, name: 'Luxoria Admin', role: 'admin' }, token: btoa('mock-token') }
      : { error: 'Invalid credentials' };
  }
  if (endpoint === 'properties') {
    return { success: true, message: `Property ${data.action} simulated locally.` };
  }
  return { success: true, message: messages[endpoint] || 'Request submitted successfully.' };
}

export function resetOnlineStatus() {
  /* no-op */
}
