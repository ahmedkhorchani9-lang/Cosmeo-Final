import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Trim whitespace to avoid issues with accidental spaces in env variable values
const supabaseUrl = rawUrl ? rawUrl.trim() : '';
const supabaseAnonKey = rawKey ? rawKey.trim() : '';

// Validate URL format before passing to createClient
const isValidUrl = supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://');

let supabase: ReturnType<typeof createClient>;

try {
  if (!isValidUrl || !supabaseAnonKey) {
    console.warn('[Cosmeo] Supabase env vars missing or invalid — using placeholder client. Auth/DB features disabled.');
    supabase = createClient('https://placeholder.supabase.co', 'placeholder-key');
  } else {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  }
} catch (err) {
  console.error('[Cosmeo] Failed to initialize Supabase client:', err);
  supabase = createClient('https://placeholder.supabase.co', 'placeholder-key');
}

export { supabase };
