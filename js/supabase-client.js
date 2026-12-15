/**
 * Supabase client (frontend-only).
 * Uses Supabase JS from CDN (loaded in HTML).
 */
(function () {
  const url = window.SITE && window.SITE.supabaseUrl;
  const key = window.SITE && window.SITE.supabaseAnonKey;

  if (!window.supabase || !url || !key) {
    window.sb = null;
    return;
  }

  window.sb = window.supabase.createClient(url, key);
})();
