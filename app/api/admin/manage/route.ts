import { z } from 'zod'
import { settingsSchema } from '@/lib/schema'
import { protectedRoute,invalidate } from '@/lib/http'

const input=z.discriminatedUnion('action',[
  z.object({action:z.literal('settings'),settings:settingsSchema}),
  z.object({action:z.literal('category'),id:z.uuid().optional(),name:z.string().trim().min(1).max(64)}),
  z.object({action:z.literal('remove'),id:z.uuid()}),
  z.object({action:z.literal('order'),kind:z.enum(['photos','categories']),ids:z.array(z.uuid())})
])
export const POST=protectedRoute(async (req,db)=>{
  const v=input.parse(await req.json())
  switch(v.action){
    case 'settings':
      await db.from('settings').upsert({id:1,...v.settings}).throwOnError()
      break
    case 'category':{
      const slug=v.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')
      if(!slug)throw Error('Missing slug')
      const row={name:v.name,slug}
      if(v.id)await db.from('categories').update(row).eq('id',v.id).throwOnError()
      else await db.from('categories').insert(row).throwOnError()
      break
    }
    case 'remove':
      await db.from('categories').delete().eq('id',v.id).throwOnError()
      break
    case 'order':
      await db.rpc('reorder_items',{kind:v.kind,ids:v.ids}).throwOnError()
  }
  invalidate()
})
