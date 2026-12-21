import { demo } from '@/lib/env'
import { service } from '@/lib/db'
import { fail,limited,sameSite } from '@/lib/http'
import { messageSchema } from '@/lib/schema'

export async function POST(req:Request){
  if(!sameSite(req))return fail('Invalid origin',403)
  if(demo)return fail('Connect Supabase to receive enquiries.',503)
  if(Number(req.headers.get('content-length'))>20000)return fail('Message too large.',413)
  const body=await req.json().catch(()=>null)
  if(body?.website)return Response.json({ok:true})
  const parsed=messageSchema.safeParse(body)
  if(!parsed.success)return fail('Check your name, email, date, shoot type and message.')
  if(await limited(req,'contact',5))return fail('Please wait 15 minutes before sending again.',429)
  const db=service()
  const {error}=await db.from('messages').insert(parsed.data)
  if(error)return fail('Could not send. Please try again later.',503)
  if(process.env.RESEND_API_KEY){
    const {data}=await db.from('settings').select('contact').single()
    if(data?.contact.email){
      const response=await fetch('https://api.resend.com/emails',{
        method:'POST',headers:{'Content-Type':'application/json',
          Authorization:'Bearer '+process.env.RESEND_API_KEY},
        body:JSON.stringify({
          from:process.env.RESEND_FROM||'Zoom Studio <onboarding@resend.dev>',
          to:data.contact.email,subject:'New photography enquiry',reply_to:parsed.data.email,
          text:Object.values(parsed.data).join('\n')
        }),signal:AbortSignal.timeout(6000)
      }).catch(()=>null)
      if(!response?.ok)console.error('Email notification failed. Message saved in inbox.')
    }
  }
  return Response.json({ok:true})
}
