// Public browser configuration only. Never put server secrets in this file.
export const config = {
  supabaseUrl: (window.ROLLY_CONFIG?.SUPABASE_URL || '').trim(),
  publishableKey: (window.ROLLY_CONFIG?.SUPABASE_PUBLISHABLE_KEY || '').trim(),
  selarLink: window.ROLLY_CONFIG?.SELAR_LINK || 'https://selar.com/9wc7075020',
  sites: window.ROLLY_CONFIG?.SITES || {}
};
export function assertPublicConfig() {
  if (!config.supabaseUrl || !config.publishableKey) {
    console.warn('ROLLY requires SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in public runtime config.');
  }
}
