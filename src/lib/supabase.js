import { createClient } from '@supabase/supabase-js';

// Set in .env.local for development and in Netlify for the live site.
// The publishable key is meant to be public: the database only allows reading.
const url = process.env.REACT_APP_SUPABASE_URL;
const key = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;
