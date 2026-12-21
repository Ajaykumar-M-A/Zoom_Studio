import 'server-only'
import { createHash } from 'node:crypto'
import { service } from './db'
import { revalidatePath,revalidateTag } from 'next/cache'
import { admin } from './auth'
import type { SupabaseClient } from '@supabase/supabase-js'
import { ZodError } from 'zod'

export const fail=(error:string,status=400)=>Response.json({error},{status})
export function sameSite(req:Request){
  const origin=req.headers.get('origin')
  return !!origin && URL.canParse(origin) && new URL(origin).host===req.headers.get('host') &&
    req.headers.get('sec-fetch-site')!=='cross-site'
}
export async function limited(req:Request,kind:string,max:number,identity?:string){
  const ip=req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-real-ip')||'local'
  const key=createHash('sha256').update(kind+':'+(identity||ip)).digest('hex')
  const {data,error}=await service().rpc('take_attempt',{identity_hash:key,max_hits:max})
  return !!error || data!==true
}
export function invalidate(){
  revalidateTag('studio',{expire:0})
  revalidatePath('/')
}
export function protectedRoute(fn:(req:Request,db:SupabaseClient)=>Promise<unknown>){
  return async (req:Request)=>{
    if(!sameSite(req))return fail('Invalid origin',403)
    const session=await admin()
    if(!session)return fail('Please sign in again.',401)
    try{
      const result=await fn(req,session.db)
      return Response.json(result??{ok:true})
    }catch(e){
      if(e instanceof ZodError)return fail('Check '+e.issues[0].path.join('.')+': '+e.issues[0].message)
      console.error('Admin operation failed',e instanceof Error?e.message:'Database or storage error')
      return fail('Could not save. Check the file, fields and connection, then retry.',422)
    }
  }
}
