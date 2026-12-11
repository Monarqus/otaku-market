// =================================================================
// OTAKU MARKET — CONFIGURATION CLIENT SUPABASE
// =================================================================

const SUPABASE_URL = 'https://yhxgaqerlpvxlkdocrwb.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_uZm58DkZEH0Yior261OW8w_6fXItZl5';

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

async function getCurrentUser() {
  if (!supabaseClient) return null;
  const { data, error } = await supabaseClient.auth.getUser();
  if (error || !data || !data.user) return null;
  return data.user;
}
