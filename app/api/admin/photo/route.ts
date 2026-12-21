import { z } from 'zod'
import { service } from '@/lib/db'
import { protectedRoute,invalidate } from '@/lib/http'
import { remove,purge,regenerate } from '@/lib/images/storage'
import { photoSchema } from '@/lib/schema'
import type { AdminPhoto } from '@/lib/models'

export const runtime='nodejs'
export const maxDuration=60
export const POST=protectedRoute(async (req,client)=>{
  const {action,id,fields}=z.object({
    action:z.enum(['save','delete','reapply']),id:z.uuid(),fields:photoSchema.optional()
  }).parse(await req.json())
  const db=service()
  const {data:photo}=await db.from('photos').select('*').eq('id',id)
    .single<AdminPhoto>().throwOnError()
  if(action==='delete'){
    await client.from('photos').update({published:false}).eq('id',id).throwOnError()
    invalidate()
    await purge(db,photo.public_path)
    if(photo.master_path)await remove(db,'masters',[photo.master_path])
    await client.from('photos').delete().eq('id',id).throwOnError()
  }else if(action==='reapply')await regenerate(db,photo,{})
  else if(fields){
    if(photo.watermark_enabled!==fields.watermark_enabled)await regenerate(db,photo,fields)
    else await client.from('photos').update(fields).eq('id',id).throwOnError()
  }
  invalidate()
})
