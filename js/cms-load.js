/**
 * Simple CMS loader: fetch content from Supabase and override window.SITE.
 * Applies key fields to elements with data-cms attributes.
 */
(async function () {
  if (!window.sb) return;
  try {
    const { data, error } = await window.sb
      .from('site_content')
      .select('data')
      .eq('id', 1)
      .maybeSingle();
    if (error || !data || !data.data || !Object.keys(data.data).length) return;

    window.SITE = Object.assign({}, window.SITE || {}, data.data);
    const s = window.SITE;

    const setText = (key, value) => {
      if (!value) return;
      document.querySelectorAll(`[data-cms="${key}"]`).forEach(el => { el.textContent = value; });
    };

    setText('name', s.name);
    setText('role', s.role);
    setText('tagline', s.tagline);
    setText('location', s.location);
    setText('availability', s.availability);
    setText('educationShort', s.educationShort);

    document.querySelectorAll('[data-cms="email"]').forEach(el => {
      if (s.email) { el.textContent = s.email; if (el.tagName === 'A') el.href = 'mailto:' + s.email; }
    });

    // Update title/hero name occurrences
    if (s.name) {
      document.querySelectorAll('[data-cms="hero-name"]').forEach(el => { el.textContent = s.name; });
      document.querySelectorAll('[data-cms="brand-name"]').forEach(el => { el.textContent = s.name; });
    }

    // Stats (if present)
    if (Array.isArray(s.stats)) {
      document.querySelectorAll('[data-cms-stat]').forEach((el) => {
        const idx = Number(el.getAttribute('data-cms-stat'));
        const stat = s.stats[idx];
        if (!stat) return;
        const v = el.querySelector('.stat-value');
        const l = el.querySelector('.stat-label');
        if (v && stat.value != null) v.textContent = stat.value;
        if (l && stat.label != null) l.textContent = stat.label;
      });
    }
  } catch (e) {
    console.warn('CMS load skipped:', e);
  }
})();
