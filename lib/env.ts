export const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
export const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
export const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
export const demo = !url && !anon
export const mode = process.env.MASTER_STORAGE_MODE || 'compressed'
