import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { url,anon } from './env'

const options = {auth:{persistSession:false,autoRefreshToken:false}}
export const publicDb = () => createClient(url,anon,options)
export const service = () => createClient(url,process.env.SUPABASE_SERVICE_ROLE_KEY!,options)
