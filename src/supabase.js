import { createClient } from '@supabase/supabase-js'

// Trage hier deine Supabase-URL und deinen Anon-Key ein
// Du findest beide Werte in deinem Supabase-Projekt unter Settings > API
const SUPABASE_URL = 'https://fvbdjnvsjryawaviyxbz.supabase.co'
const SUPABASE_KEY = 'sb_publishable_jVhOztGnyYFMqpC-zjh5Mw_y3n2iChf'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
