import { createClient } from '@supabase/supabase-js'
import { readFile } from 'node:fs/promises'
import { defaults,names } from '../lib/defaults'
import { createPhoto } from '../lib/images/storage'
import { samples,portraits,original } from './collection'

async function seed(){
  const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {auth:{persistSession:false,autoRefreshToken:false}})
  const categories=names.map((name,sort_order)=>({name,sort_order,slug:name.toLowerCase()}))
  await db.from('categories').upsert(categories,{onConflict:'slug',ignoreDuplicates:true}).throwOnError()
  await db.from('settings').upsert({id:1,...defaults},{ignoreDuplicates:true}).throwOnError()
  console.log('Default settings and categories ready.')
  const local=process.argv.includes('--local-photos')
  if(!local&&!process.argv.includes('--unsplash'))return
  const {data:cats}=await db.from('categories').select('*').throwOnError()
  const items=local?portraits:samples
  for(const [order,[key,title,index]] of items.entries()){
    const {data}=await db.from('photos').select('id').eq('title',title).limit(1).throwOnError()
    if(data.length)continue
    const input=local?await readFile(original(key)):await fetch(
      'https://images.unsplash.com/photo-'+key+'?w=2400&fm=jpg&q=95'
    ).then(async res=>{
      if(!res.ok)throw Error('Unsplash photo unavailable: '+key)
      return Buffer.from(await res.arrayBuffer())
    })
    const id=await createPhoto(db,input,{
      title,alt_text:title,category_id:cats.find(c=>c.name===names[index])?.id,
      sort_order:order,published:true,is_hero:order<(local?4:2),watermark_enabled:true
    })
    if(!local&&key===samples.at(-1)?.[0]){
      const {data:row}=await db.from('settings').select('about').single().throwOnError()
      if(!row.about.photo)
        await db.from('settings').update({about:{...row.about,photo:id}}).eq('id',1).throwOnError()
    }
    console.log('Published',title)
  }
}
seed().catch(e=>{console.error(e.message);process.exitCode=1})
