/* ============================================================
   EcoFoodie – Contact Page JavaScript (contact.js)
   Handles: Form validation, tab switching, FAQ accordion
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   1. Form Tab Switching
────────────────────────────────────────── */
(function initTabs() {
  const tabs   = document.querySelectorAll('.form-tab');
  const panels = document.querySelectorAll('.tab-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ──────────────────────────────────────────
   2. Contact Form Validation & Submission
────────────────────────────────────────── */
function initContactForm(formId, feedbackId) {
  const form     = document.getElementById(formId);
  const feedback = document.getElementById(feedbackId);
  if (!form) return;

  /* Real-time validation on blur */
  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      /* Remove error once user starts typing */
      if (field.value.trim()) clearError(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isValid = validateForm(form);
    if (!isValid) return;

    /* Simulate submission */
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      if (feedback) feedback.classList.add('success');
    }, 1200);
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function validateField(field) {
  const value = field.value.trim();
  let errorMsg = '';

  if (!value) {
    errorMsg = `${getLabel(field)} is required.`;
  } else if (field.type === 'email' && !isValidEmail(value)) {
    errorMsg = 'Please enter a valid email address.';
  } else if (field.type === 'tel' && value.length > 0 && !isValidPhone(value)) {
    errorMsg = 'Please enter a valid UK phone number.';
  }

  if (errorMsg) {
    showError(field, errorMsg);
    return false;
  }
  clearError(field);
  return true;
}

function showError(field, message) {
  field.classList.add('error');
  let errorEl = field.parentNode.querySelector('.error-msg');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'error-msg';
    field.parentNode.appendChild(errorEl);
  }
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

function clearError(field) {
  field.classList.remove('error');
  const errorEl = field.parentNode.querySelector('.error-msg');
  if (errorEl) errorEl.classList.remove('visible');
}

function getLabel(field) {
  const label = document.querySelector(`label[for="${field.id}"]`);
  return label ? label.textContent.replace('*', '').trim() : 'This field';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  /* UK phone pattern: starts with +44 or 07/08 etc. */
  return /^(\+44|0)[0-9\s\-]{9,14}$/.test(phone.replace(/\s/g, ' '));
}

/* ──────────────────────────────────────────
   3. FAQ Accordion
────────────────────────────────────────── */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      /* Close all others (single-open accordion) */
      faqItems.forEach(i => {
        i.classList.remove('open');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      /* Toggle clicked item */
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ──────────────────────────────────────────
   4. Init forms on DOMContentLoaded
────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initContactForm('contactForm',    'contactFeedback');
  initContactForm('farmerRegForm',  'farmerFeedback');
});
