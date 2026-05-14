import { readFileSync } from 'fs';
const js = readFileSync('luxoria.js', 'utf8');
const patterns = [
  'luxoria_user',
  'luxoria_token',
  'role',
  'admin',
  'PROTECTED_PAGES',
  'page-admin',
  'page-dashboard',
  'page-saved',
  'requireAuth',
  'getCurrentUser',
  'setRedirectIntent',
  'getRedirectIntent',
  'sessionStorage',
  'AUTH_USER_KEY',
  'clearSession',
  'localStorage.getItem',
  'JSON.parse'
];
patterns.forEach(p => {
  console.log(p + ': ' + (js.includes(p) ? 'FOUND' : 'MISSING'));
});
console.log('Total length:', js.length);
// Search for auth-related minified code
const idx = js.lastIndexOf('function');
console.log('\nLast 1000 chars:', js.slice(-1000));
