import { loginUser } from '../services/auth.js';
import { updateNavForAuth } from '../components/nav.js';
import { getRedirectIntent } from '../state/auth.js';

export function initLogin() {
  const loginBtn = document.getElementById('loginBtn');
  const passwordInput = document.getElementById('loginPassword');
  if (loginBtn) loginBtn.onclick = handleLogin;
  if (passwordInput) passwordInput.onkeydown = (e) => { if (e.key === 'Enter') handleLogin(); };
}

window.handleLogin = handleLogin;

async function handleLogin() {
  const username = document.getElementById('loginUsername')?.value.trim();
  const password = document.getElementById('loginPassword')?.value.trim();
  const errorEl = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');
  if (!username || !password) {
    if (errorEl) { errorEl.textContent = 'Please enter both username and password.'; errorEl.style.display = 'block'; }
    return;
  }
  if (errorEl) errorEl.style.display = 'none';
  if (btn) { btn.textContent = 'Signing in...'; btn.disabled = true; }
  try {
    await loginUser(username, password);
    updateNavForAuth();
    const intent = getRedirectIntent();
    if (window.navigateTo) window.navigateTo(intent || 'page-dashboard');
  } catch (err) {
    if (errorEl) { errorEl.textContent = err.message || 'Invalid credentials.'; errorEl.style.display = 'block'; }
  }
  if (btn) { btn.textContent = 'Sign In'; btn.disabled = false; }
  const pwEl = document.getElementById('loginPassword');
  if (pwEl) pwEl.value = '';
}
