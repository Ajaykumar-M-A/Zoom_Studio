import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { anon,url } from './env'

export const cookieName='studio-session'
export const options={httpOnly:true,sameSite:'lax' as const,path:'/',secure:process.env.NODE_ENV==='production'}

// Persist only the short-lived access token. Refresh tokens never enter the browser.
export function authClient(token?:string){
  return createServerClient(url,anon,{
    cookies:{getAll:()=>[],setAll:()=>{}},
    global:token?{headers:{Authorization:'Bearer '+token}}:undefined
  })
}
export async function verify(token?:string){
  if(!url||!anon||!token)return null
  const db=authClient(token)
  const {data,error}=await db.auth.getUser(token)
  if(error||!data.user)return null
  const {data:allowed}=await db.rpc('is_admin')
  if(allowed!==true)return null
  const exp=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString()).exp
  if(!Number.isFinite(exp)||exp*1000<=Date.now())return null
  return {db,expires:exp*1000,email:data.user.email!}
}
export async function admin(){
  return verify((await cookies()).get(cookieName)?.value)
}
