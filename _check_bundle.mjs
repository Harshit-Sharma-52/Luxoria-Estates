import { readFileSync } from 'fs';
const js = readFileSync('luxoria.js', 'utf8');
const checks = [
  'window.navigateTo',
  'window.logoutUser',
  'window.getProperties',
  'window.getPropertyById',
  'window.handleNavLogin',
  'window.openPropertyDetail',
  'window.closePropertyDetail',
  'window.openAddPropertyModal',
  'window.closeAddPropertyModal',
  'window.addNewProperty',
  'window.loadMoreListings',
  'window.prevFeatured',
  'window.nextFeatured',
  'window.renderListings',
  'document.addEventListener("DOMContentLoaded"',
  'loadRemoteProperties',
  'getCurrentUser',
  'isAdmin',
  'requireAuth',
  'setRedirectIntent',
  'getRedirectIntent',
  '.page.active',
  '.page {',
  'display: block;'
];
checks.forEach(c => {
  console.log(c + ': ' + (js.includes(c) ? 'FOUND' : 'MISSING'));
});
