/**
 * Simple CMS loader: fetch content from Supabase and override window.SITE.
 * Also updates common elements (email links, brand name text).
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

    // Merge CMS content over defaults
    window.SITE = Object.assign({}, window.SITE || {}, data.data);
    const s = window.SITE;

    // Update common elements safely
    document.querySelectorAll('[data-cms="name"]').forEach(el => el.textContent = s.name || el.textContent);
    document.querySelectorAll('[data-cms="role"]').forEach(el => el.textContent = s.role || el.textContent);
    document.querySelectorAll('[data-cms="tagline"]').forEach(el => el.textContent = s.tagline || el.textContent);
    document.querySelectorAll('[data-cms="email"]').forEach(el => {
      if (s.email) { el.textContent = s.email; if (el.tagName === 'A') el.href = 'mailto:' + s.email; }
    });
    document.querySelectorAll('[data-cms="location"]').forEach(el => el.textContent = s.location || el.textContent);
  } catch (e) {
    console.warn('CMS load skipped:', e);
  }
})();
