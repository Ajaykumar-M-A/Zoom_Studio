import { z } from 'zod'
import { service } from '@/lib/db'
import { invalidate,protectedRoute } from '@/lib/http'
import { createPhoto,download,remove } from '@/lib/images/storage'
import { photoSchema } from '@/lib/schema'

export const runtime='nodejs'
export const maxDuration=60
export const POST=protectedRoute(async req=>{
  const {path,...fields}=photoSchema.extend({path:z.string().regex(/^pending\/[a-f0-9-]{36}$/)})
    .parse(await req.json())
  const db=service()
  try{
    const id=await createPhoto(db,await download(db,path),fields)
    invalidate()
    return {id}
  }finally{await remove(db,'masters',[path])}
})
