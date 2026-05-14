import { CONFIG } from '../config/index.js';

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CONFIG.AUTH_USER_KEY));
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem(CONFIG.AUTH_TOKEN_KEY);
}

export function setSession(user, token) {
  localStorage.setItem(CONFIG.AUTH_USER_KEY, JSON.stringify(user));
  localStorage.setItem(CONFIG.AUTH_TOKEN_KEY, token);
}

export function clearSession() {
  localStorage.removeItem(CONFIG.AUTH_USER_KEY);
  localStorage.removeItem(CONFIG.AUTH_TOKEN_KEY);
}

export function isAuthenticated() {
  return !!getCurrentUser();
}

export function isAdmin() {
  const user = getCurrentUser();
  return user && user.role === 'admin';
}

export const PROTECTED_PAGES = ['page-dashboard', 'page-admin', 'page-saved'];
export const ADMIN_PAGES = ['page-admin'];

export function requireAuth(pageId) {
  if (!PROTECTED_PAGES.includes(pageId)) return true;
  if (!isAuthenticated()) return false;
  if (ADMIN_PAGES.includes(pageId) && !isAdmin()) return false;
  return true;
}

export function getRedirectIntent() {
  try {
    return sessionStorage.getItem('luxoria_redirect_intent') || null;
  } catch { return null; }
}

export function setRedirectIntent(pageId) {
  try {
    if (pageId) sessionStorage.setItem('luxoria_redirect_intent', pageId);
    else sessionStorage.removeItem('luxoria_redirect_intent');
  } catch {}
}

export const AUTH_CREDENTIALS = {
  username: CONFIG.CREDENTIALS.username,
  password: CONFIG.CREDENTIALS.password
};
