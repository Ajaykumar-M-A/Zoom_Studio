import { service } from '@/lib/db'
import { protectedRoute } from '@/lib/http'
import { inspect } from '@/lib/images/process'
import sharp from 'sharp'

export const runtime='nodejs'
export const POST=protectedRoute(async req=>{
  const bytes=Buffer.from(await req.arrayBuffer())
  await inspect(bytes,true)
  const png=await sharp(bytes).resize(1200,600,{fit:'inside',withoutEnlargement:true}).png().toBuffer()
  const path='logos/'+crypto.randomUUID()+'.png'
  const {error}=await service().storage.from('masters').upload(path,png,{contentType:'image/png'})
  if(error)throw error
  return {path}
})
