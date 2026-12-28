/* NEW MATCHING CENTER - Supabase public client configuration.
   This publishable key is intended for browser use. Never put a service_role/secret key here. */
window.NMC_SUPABASE_URL = 'https://ujclkilammebqhzpicud.supabase.co';
window.NMC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_jtSyBztz7DZvSuL9T5FzCw_O2g13Ejg';
window.nmcSupabaseReady = false;
(function () {
  function init() {
    if (!window.supabase || !window.supabase.createClient) return;
    window.nmcSupabase = window.supabase.createClient(
      window.NMC_SUPABASE_URL,
      window.NMC_SUPABASE_PUBLISHABLE_KEY,
      { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
    );
    window.nmcSupabaseReady = true;
    window.dispatchEvent(new Event('nmc-supabase-ready'));
  }
  if (window.supabase) init();
  else window.addEventListener('load', init, { once: true });
})();
