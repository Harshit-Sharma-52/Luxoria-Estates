import { getCurrentUser, isAuthenticated } from '../state/auth.js';

function setSignInLink(link) {
  if (!link) return;
  const user = getCurrentUser();
  if (user) {
    link.textContent = `👤 ${user.name}`;
    link.onclick = (e) => {
      e.preventDefault();
      if (window.navigateTo) window.navigateTo('page-dashboard');
    };
    link.style.background = 'linear-gradient(135deg, #7c3aed, #d4af37)';
    link.style.color = '#fff';
    link.style.borderRadius = '25px';
    link.style.padding = '10px 20px';
  } else {
    link.textContent = 'Sign In';
    link.onclick = (e) => {
      e.preventDefault();
      if (window.navigateTo) window.navigateTo('page-login');
    };
    link.style.background = '';
    link.style.color = '';
    link.style.borderRadius = '';
    link.style.padding = '';
  }
}

export function updateNavForAuth() {
  setSignInLink(document.getElementById('navLoginLink'));
  setSignInLink(document.getElementById('navLoginLinkDesktop'));
}

export function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 80);
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }
  });
}

window.handleNavLogin = function() {
  const user = getCurrentUser();
  if (user) {
    if (window.navigateTo) window.navigateTo('page-dashboard');
  } else {
    if (window.navigateTo) window.navigateTo('page-login');
  }
};

export function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });
}
