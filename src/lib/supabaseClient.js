import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  console.warn(
    'Manke VITE_SUPABASE_URL oswa VITE_SUPABASE_ANON_KEY nan .env — sit la pap ka konekte ak Supabase.'
  )
}

export const supabase = createClient(url, anonKey)
