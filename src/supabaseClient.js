import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://whweptzxbyyrajxsgpnh.supabase.co'
const supabaseAnonKey = 'sb_publishable_jVacrCpAgppw_bP02Z9kJA_Q1usZO7V'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
