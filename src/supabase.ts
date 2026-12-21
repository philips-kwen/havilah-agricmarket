import { createClient } from '@supabase/supabase-js';

const defaultUrl = 'https://tktgznajsxuaptabrsdx.supabase.co';
const defaultKey = 'sb_publishable_BhtDLPpc5hUV2P3fLwQcSg_UNFn-pUR';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || defaultUrl;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || defaultKey;

// Clean up URL in case user provided /rest/v1/ or trailing slash
const cleanUrl = (url: string) => {
  try {
    const cleaned = url.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return cleaned;
    }
  } catch {}
  return defaultUrl;
};

const supabaseUrl = cleanUrl(rawUrl);
const supabaseAnonKey = rawKey && rawKey !== 'YOUR_SUPABASE_ANON_KEY' ? rawKey : defaultKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return Boolean(
    supabaseUrl && 
    supabaseUrl !== 'https://placeholder.supabase.co' &&
    supabaseAnonKey && 
    supabaseAnonKey !== 'placeholder-key' && 
    supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY'
  );
};
