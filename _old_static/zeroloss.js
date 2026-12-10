/* ═══════════════════════════════════════════════════════════
   ZEROLOSS — Main JavaScript
   zeroloss.js
═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   PAGE SWITCHING
────────────────────────────────────────── */
function showPage(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + name);
  if (target) target.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-page') === name);
  });

  // Scroll to top instantly
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Re-initialise scroll-reveal for the new page
  initReveal();
}


/* ──────────────────────────────────────────
   SERVICE TAB SWITCHING
────────────────────────────────────────── */
function switchTab(id, el) {
  // Deactivate all tabs & panels
  document.querySelectorAll('.svc-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.svc-panel').forEach(p => p.classList.remove('active'));

  // Activate the clicked tab (or find it by data-tab when called programmatically)
  if (!el) el = document.querySelector('.svc-tab[data-tab="' + id + '"]');
  if (el) el.classList.add('active');

  // Activate matching panel
  const panel = document.getElementById('tab-' + id);
  if (panel) panel.classList.add('active');
}

/* Navigate to the Services page and open a specific service tab */
function goService(id) {
  showPage('services');
  switchTab(id);
  const el = document.querySelector('.svc-panel.active');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


/* ──────────────────────────────────────────
   SCROLL BEHAVIOURS
────────────────────────────────────────── */
function onScroll() {
  const scrolled = window.scrollY > 20;
  const showBtn  = window.scrollY > 400;

  // Nav shadow
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', scrolled);

  // Scroll-top button visibility
  const btn = document.getElementById('scrollTop');
  if (btn) btn.classList.toggle('show', showBtn);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', onScroll, { passive: true });


/* ──────────────────────────────────────────
   SCROLL-REVEAL ANIMATIONS
────────────────────────────────────────── */
let revealObserver = null;

function initReveal() {
  // Disconnect previous observer if any
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        // Stop watching once revealed
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  // Observe every .rv element inside the active page
  document.querySelectorAll('.page.active .rv').forEach(el => {
    el.classList.remove('vis'); // Reset on page change
    revealObserver.observe(el);
  });
}


/* ──────────────────────────────────────────
   CONTACT FORM SUBMISSION
────────────────────────────────────────── */
function submitForm(event) {
  event.preventDefault();

  const btn = document.getElementById('submitBtn');
  if (!btn) return;

  // Loading state
  btn.textContent = 'Submitting…';
  btn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    const form    = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    const ref     = document.getElementById('caseRef');

    if (form)    form.style.display = 'none';
    if (success) success.style.display = 'block';

    // Generate random 4-digit case reference
    if (ref) ref.textContent = Math.floor(1000 + Math.random() * 9000);
  }, 1200);
}


/* ──────────────────────────────────────────
   INIT ON DOM READY
────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Kick off reveal animations for the default (home) page
  initReveal();
});
