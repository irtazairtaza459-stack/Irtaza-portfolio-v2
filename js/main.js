/**
 * Main JS: nav, reveal animations, skill bars, contact form (Supabase).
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
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  const show = (el) => el.classList.add('visible');
  function animateBar(bar) {
    const level = bar.getAttribute('data-level');
    if (level) bar.style.width = level + '%';
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          entry.target.querySelectorAll('.bar-fill[data-level]').forEach(animateBar);
          if (entry.target.classList && entry.target.classList.contains('bar-fill')) animateBar(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
    document.querySelectorAll('.bar-fill[data-level]').forEach((bar) => {
      if (!bar.closest('.reveal')) io.observe(bar);
    });
  } else {
    revealEls.forEach(show);
    document.querySelectorAll('.bar-fill[data-level]').forEach(animateBar);
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Contact form (Supabase) ----------
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', handleContactSubmit);

  async function handleContactSubmit(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const btn = document.getElementById('submitBtn');
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || 'New portfolio message';
    const message = form.message.value.trim();

    const errors = [];
    if (name.length < 2) errors.push('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email.');
    if (message.length < 10) errors.push('Message should be at least 10 characters.');
    if (errors.length) {
      showStatus(status, errors.join(' '), 'error');
      return;
    }

    if (!window.sb) {
      showStatus(status, 'Supabase is not configured. Please add your Supabase URL and key in js/site-data.js.', 'error');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending...';
    showStatus(status, '', '');

    try {
      // 1) Save message to Supabase Database
      const { error: dbError } = await window.sb
        .from('messages')
        .insert([{ name, email, subject, message }]);
      if (dbError) throw dbError;

      // 2) Call Supabase Edge Function to send email notification to Gmail inbox
      const notifyEmail = (window.SITE && window.SITE.notifyEmail) || 'irtazairtaza459@gmail.com';
      const { error: fnError } = await window.sb.functions.invoke('send-contact-email', {
        body: { name, email, subject, message, to: notifyEmail }
      });
      if (fnError) {
        // Message is already saved in DB; email function may not be deployed yet
        console.warn('Email function error:', fnError);
        showStatus(status, 'Message saved successfully! (Email notification will work after Edge Function setup.)', 'success');
        form.reset();
        return;
      }

      form.reset();
      showStatus(status, 'Thank you! Your message has been sent. I will reply to you soon.', 'success');
    } catch (err) {
      console.error('Contact form error:', err);
      const msg = (err && (err.message || err.error_description || err.details)) || 'Unknown error';
      showStatus(status, 'Could not send: ' + msg, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send message';
    }
  }

  function showStatus(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-status' + (msg ? ' show' : '') + (type ? ' ' + type : '');
  }
})();
