import { service } from '@/lib/db'
import { demo } from '@/lib/env'

export const dynamic='force-dynamic'
export async function GET(req:Request){
  const secret=process.env.CRON_SECRET
  if(!secret||req.headers.get('authorization')!=='Bearer '+secret)
    return new Response(null,{status:401})
  if(demo)return new Response(null,{status:503})
  const {error}=await service().from('settings').select('id').limit(1)
  return Response.json({ok:!error},{status:error?503:200,headers:{'Cache-Control':'no-store'}})
}
