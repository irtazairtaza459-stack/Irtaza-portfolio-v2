/**
 * Main JS: nav, reveal animations, skill bars, contact form.
 */
(function () {
  'use strict';

  // ---------- Mobile nav ----------
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (toggle.contains(e.target) || nav.contains(e.target)) return;
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // ---------- Active nav link ----------
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  const show = (el) => el.classList.add('visible');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          // animate bars inside
          entry.target.querySelectorAll('.bar-fill[data-level]').forEach(animateBar);
          if (entry.target.classList && entry.target.classList.contains('bar-fill')) {
            animateBar(entry.target);
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => io.observe(el));

    // also observe standalone bars
    document.querySelectorAll('.bar-fill[data-level]').forEach((bar) => {
      if (bar.closest('.reveal')) return; // handled by parent
      io.observe(bar);
    });
  } else {
    revealEls.forEach(show);
    document.querySelectorAll('.bar-fill[data-level]').forEach(animateBar);
  }

  function animateBar(bar) {
    const level = bar.getAttribute('data-level');
    if (level) bar.style.width = level + '%';
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Contact form ----------
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', handleContactSubmit);
  }

  async function handleContactSubmit(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const btn = document.getElementById('submitBtn');
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || 'New portfolio message';
    const message = form.message.value.trim();

    // basic validation
    const errors = [];
    if (name.length < 2) errors.push('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email.');
    if (message.length < 10) errors.push('Message should be at least 10 characters.');
    if (errors.length) {
      showStatus(status, errors.join(' '), 'error');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending...';
    showStatus(status, '', '');

    const payload = {
      name,
      email,
      subject,
      message,
      _subject: `Portfolio message: ${subject}`,
      _template: 'table',
      _captcha: 'false'
    };

    try {
      // 1) Send to Gmail inbox via FormSubmit (AJAX)
      const recipient = (window.SITE && window.SITE.formSubmitEmail) || 'irtazairtaza459@gmail.com';
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error('FormSubmit failed: ' + t);
      }

      // 2) Optional: also save to Supabase if configured
      await saveToSupabase({ name, email, subject, message });

      form.reset();
      showStatus(status, 'Thank you! Your message has been sent. I will reply to you soon.', 'success');
    } catch (err) {
      console.error(err);
      // Fallback: open mail client
      showStatus(status, 'Could not send automatically right now. Opening your email app as a fallback...', 'error');
      const mailto = `mailto:${encodeURIComponent((window.SITE && window.SITE.email) || 'irtazairtaza459@gmail.com')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message)}`;
      setTimeout(() => { window.location.href = mailto; }, 800);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send message';
    }
  }

  async function saveToSupabase({ name, email, subject, message }) {
    const url = window.SITE && window.SITE.supabaseUrl;
    const key = window.SITE && window.SITE.supabaseAnonKey;
    if (!url || !key) return; // not configured, skip silently
    try {
      const endpoint = url.replace(/\/$/, '') + '/rest/v1/messages';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': key,
          'Authorization': 'Bearer ' + key,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (!res.ok) {
        console.warn('Supabase save failed:', await res.text());
      }
    } catch (err) {
      console.warn('Supabase save error:', err);
    }
  }

  function showStatus(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-status' + (msg ? ' show' : '') + (type ? ' ' + type : '');
  }
})();
