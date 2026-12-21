import { cookies } from 'next/headers'
import { z } from 'zod'
import { authClient,options,cookieName } from '@/lib/auth'
import { fail,limited,sameSite } from '@/lib/http'
import { demo } from '@/lib/env'

const credentials=z.object({email:z.email().max(254),password:z.string().min(1).max(1024)})
export async function POST(req:Request){
  if(!sameSite(req))return fail('Invalid origin',403)
  if(demo)return fail('Connect Supabase before signing in.',503)
  const parsed=credentials.safeParse(await req.json().catch(()=>null))
  if(!parsed.success)return fail('Enter your email address and password.')
  if(await limited(req,'login',10)||await limited(req,'email',6,parsed.data.email.toLowerCase()))
    return fail('Too many attempts. Try again in 15 minutes.',429)
  const client=authClient()
  const {data,error}=await client.auth.signInWithPassword(parsed.data)
  if(error||!data.session||!(await authClient(data.session.access_token).rpc('is_admin')).data){
    if(data.session)await client.auth.signOut({scope:'local'})
    return fail('Sign-in failed. Check your credentials and studio access.',403)
  }
  const expires=new Date(data.session.expires_at!*1000)
  ;(await cookies()).set(cookieName,data.session.access_token,{...options,expires})
  return Response.json({ok:true})
}
export async function DELETE(req:Request){
  if(!sameSite(req))return fail('Invalid origin',403)
  const jar=await cookies()
  const token=jar.get(cookieName)?.value
  jar.delete(cookieName)
  if(token)await authClient(token).auth.admin.signOut(token,'local')
  return Response.json({ok:true})
}
