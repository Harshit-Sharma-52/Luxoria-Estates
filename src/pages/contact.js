import { apiPost } from '../services/api.js';

export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    btn.textContent = 'Sending...';
    btn.disabled = true;
    const result = await apiPost('contact', { name: data.name, email: data.email, phone: data.phone || '', interest: data.interest || '', message: data.message });
    if (result.success) { alert(result.message); form.reset(); }
    else { alert(result.error || 'Failed to send. Please email hello@luxoriaestates.com'); }
    btn.textContent = 'Send Message →';
    btn.disabled = false;
  };
}

export function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const email = input.value.trim();
    const result = await apiPost('newsletter', { email });
    if (result.success) { alert(result.message); input.value = ''; }
    else { alert(result.error || 'Subscription failed. Please try again.'); }
  };
}
