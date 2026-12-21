import { z } from 'zod'
import { formats,maxBytes } from '@/lib/models'
import { service } from '@/lib/db'
import { protectedRoute } from '@/lib/http'

export const POST=protectedRoute(async req=>{
  z.object({size:z.number().int().positive().max(maxBytes),
    type:z.string().refine(t=>formats.includes(t))}).parse(await req.json())
  const path='pending/'+crypto.randomUUID()
  const {data,error}=await service().storage.from('masters').createSignedUploadUrl(path)
  if(error)throw error
  return {path,signedUrl:data.signedUrl}
})
