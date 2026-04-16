import { createClient } from '@supabase/supabase-js';

// Hardcoded Supabase credentials (anon/public key - safe for client-side use)
const supabaseUrl = 'https://zfsphlghmkdtysbqnvpm.supabase.co';
const supabaseAnonKey = 'sb_publishable_JqjDFvVNPQo5KY6_mnPzTQ_G12NiOrQ';

let supabase: ReturnType<typeof createClient>;

try {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} catch (err) {
  console.error('[Cosmeo] Failed to initialize Supabase client:', err);
  supabase = createClient('https://placeholder.supabase.co', 'placeholder-key');
}

export { supabase };

