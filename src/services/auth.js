import { apiPost } from './api.js';
import { setSession, clearSession, AUTH_CREDENTIALS } from '../state/auth.js';

export async function loginUser(username, password) {
  const result = await apiPost('auth', { username, password });
  if (result.success) {
    setSession(result.user, result.token);
    return result.user;
  }
  throw new Error(result.error || 'Login failed');
}

export function logoutUser() {
  clearSession();
  updateLoginUI();
  if (window.navigateTo) window.navigateTo('page-home');
}

let _onAuthChange = null;

export function onAuthChange(callback) {
  _onAuthChange = callback;
}

export function updateLoginUI() {
  if (_onAuthChange) _onAuthChange();
}
