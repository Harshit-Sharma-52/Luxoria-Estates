import { CONFIG } from './config/index.js';
import { initLoader } from './components/loader.js';
import { initHeroParticles } from './components/particles.js';
import { initFeaturedCarousel, updateCarouselOnResize, nextFeatured, prevFeatured } from './components/carousel.js';
import { initRevealObserver } from './components/reveal.js';
import { initHeaderScroll, initMobileMenu, updateNavForAuth } from './components/nav.js';
import { initContactForm, initNewsletter } from './pages/contact.js';
import { renderListings, loadMoreListings } from './pages/listings.js';
import { renderServices } from './pages/services.js';
import { renderAgents } from './pages/agents.js';
import { renderBlog } from './pages/blog.js';
import { renderProjects } from './pages/projects.js';
import { renderBookingCalendar } from './pages/booking.js';
import { renderSavedProperties } from './pages/saved.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderAdminDashboard, openAddPropertyModal, closeAddPropertyModal, addNewProperty, showAdminReports, closeReportsModal, closeEnquiryModal } from './pages/admin.js';
import { openPropertyDetail, closePropertyDetail, sendPropertyInquiry } from './components/property-modal.js';
import { initLogin } from './pages/login.js';
import { renderAbout } from './pages/about.js';
import { loadRemoteProperties, startPolling } from './services/loader.js';
import { createSyncIndicator } from './components/sync-indicator.js';
import { initHome } from './pages/home.js';
import { animateHeroStats } from './components/stats.js';
import { getCurrentUser, isAuthenticated, requireAuth, setRedirectIntent, getRedirectIntent } from './state/auth.js';
import { getProperties, getPropertyById } from './state/properties.js';
import { logoutUser as doLogout } from './services/auth.js';
import { showToast } from './utils/dom.js';

const PAGE_RENDER_MAP = {
  'page-listings': renderListings,
  'page-saved': renderSavedProperties,
  'page-dashboard': renderDashboard,
  'page-admin': renderAdminDashboard,
  'page-blog': renderBlog,
  'page-agents': renderAgents,
  'page-services': renderServices,
  'page-projects': renderProjects,
  'page-booking': renderBookingCalendar,
  'page-contact': initContactForm,
  'page-about': renderAbout,
  'page-login': initLogin,
  'page-home': initHome
};

export function navigateTo(pageId, skipAuthCheck) {
  if (!skipAuthCheck) {
    if (!requireAuth(pageId)) {
      const authed = !!getCurrentUser();
      if (authed) {
        navigateTo('page-dashboard', true);
      } else {
        setRedirectIntent(pageId);
        navigateTo('page-login', true);
      }
      return;
    }
  }
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) link.classList.add('active');
  });
  const mobileMenu = document.getElementById('navMenu');
  const menuToggle = document.getElementById('menuToggle');
  if (mobileMenu) mobileMenu.classList.remove('active');
  if (menuToggle) menuToggle.classList.remove('active');
  window.location.hash = pageId;
  const renderFn = PAGE_RENDER_MAP[pageId];
  if (renderFn) renderFn();
  setRedirectIntent(null);
}

function handleRoute() {
  updateNavForAuth();
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(hash)) navigateTo(hash);
  else navigateTo('page-home');
}

function safeInit(fn, name) {
  try { fn(); } catch (e) { console.warn('Init error [' + name + ']:', e); }
}

document.addEventListener('DOMContentLoaded', () => {
  safeInit(initLoader, 'loader');
  safeInit(initHeroParticles, 'heroParticles');
  safeInit(initFeaturedCarousel, 'featuredCarousel');
  safeInit(initHeaderScroll, 'headerScroll');
  safeInit(initMobileMenu, 'mobileMenu');
  safeInit(initContactForm, 'contactForm');
  safeInit(initNewsletter, 'newsletter');
  safeInit(handleRoute, 'handleRoute');
  safeInit(() => window.addEventListener('hashchange', handleRoute), 'hashchange');
  safeInit(initHome, 'home');
  safeInit(createSyncIndicator, 'syncIndicator');
  safeInit(() => startPolling(30000), 'polling');
  safeInit(() => setTimeout(initRevealObserver, 1000), 'revealObserver');
  loadRemoteProperties().then(remote => {
    if (remote) {
      window.__useRemote = true;
      safeInit(() => { if (document.getElementById('page-home')?.classList.contains('active')) initHome(); }, 'remoteHome');
      safeInit(() => { if (document.getElementById('page-listings')?.classList.contains('active')) renderListings(); }, 'remoteListings');
      safeInit(() => { if (document.getElementById('page-admin')?.classList.contains('active')) renderAdminDashboard(); }, 'remoteAdmin');
      safeInit(() => { if (document.getElementById('page-saved')?.classList.contains('active')) renderSavedProperties(); }, 'remoteSaved');
      safeInit(initFeaturedCarousel, 'remoteCarousel');
    }
  });
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(updateCarouselOnResize, 250);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['propertyOverlay', 'addPropertyOverlay', 'reportsOverlay', 'enquiryOverlay'].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.classList.contains('active')) el.classList.remove('active');
    });
  }
  if (e.key === 'ArrowLeft') prevFeatured();
  if (e.key === 'ArrowRight') nextFeatured();
});

window.navigateTo = navigateTo;
window.prevFeatured = prevFeatured;
window.nextFeatured = nextFeatured;
window.renderListings = renderListings;
window.loadMoreListings = loadMoreListings;
window.openPropertyDetail = openPropertyDetail;
window.closePropertyDetail = closePropertyDetail;
window.sendPropertyInquiry = sendPropertyInquiry;
window.openAddPropertyModal = openAddPropertyModal;
window.closeAddPropertyModal = closeAddPropertyModal;
window.addNewProperty = addNewProperty;
window.showAdminReports = showAdminReports;
window.closeReportsModal = closeReportsModal;
window.closeEnquiryModal = closeEnquiryModal;
window.getProperties = getProperties;
window.getPropertyById = getPropertyById;
window.logoutUser = () => doLogout();

console.log('%c Luxoria Estates ', 'background: linear-gradient(135deg, #7c3aed, #d4af37); color: #fff; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 4px; font-family: "Playfair Display", serif;');
console.log('%c Premium Luxury Real Estate Platform ', 'color: #d4af37; font-size: 12px; font-family: "Inter", sans-serif;');
