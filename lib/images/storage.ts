import type { SupabaseClient } from '@supabase/supabase-js'
import { widths,type AdminPhoto } from '../models'
import { mode } from '../env'
import { settingsSchema } from '../schema'
import { compressed,inspect,render } from './process'

export async function download(db:SupabaseClient,path:string){
  const {data,error}=await db.storage.from('masters').download(path)
  if(error)throw error
  return Buffer.from(await data.arrayBuffer())
}
export async function remove(db:SupabaseClient,bucket:string,paths:string[]){
  if(!paths.length)return
  const {error}=await db.storage.from(bucket).remove(paths)
  if(error)throw error
}
export function purge(db:SupabaseClient,path:string){
  return remove(db,'public-photos',widths.map(w=>path+'/'+w+'.webp'))
}
async function variants(db:SupabaseClient,id:string,input:Buffer,mark:boolean){
  const {data}=await db.from('settings').select('*').single().throwOnError()
  const wm=settingsSchema.parse(data).watermark
  const logo=mark&&wm.logo?await download(db,wm.logo):undefined
  const {files,...meta}=await render(input,mark?wm:null,logo)
  const public_path=id+'/'+crypto.randomUUID()
  const results=await Promise.allSettled(files.map(async (file,i)=>{
    const {error}=await db.storage.from('public-photos')
      .upload(public_path+'/'+widths[i]+'.webp',file,{contentType:'image/webp',cacheControl:'3600'})
    if(error)throw error
  }))
  if(results.some(r=>r.status==='rejected')){
    await purge(db,public_path)
    throw Error('Could not write variants')
  }
  return {...meta,public_path}
}
export async function createPhoto(db:SupabaseClient,input:Buffer,fields:Partial<AdminPhoto>){
  await inspect(input)
  if(!['none','compressed','full'].includes(mode))throw Error('Invalid storage mode')
  const id=crypto.randomUUID()
  const master_path=mode==='none'?null:'originals/'+id
  const result=await variants(db,id,input,fields.watermark_enabled!==false)
  try{
    if(master_path){
      const file=mode==='full'?input:await compressed(input)
      const contentType=file[0]===255?'image/jpeg':file[0]===137?'image/png':'image/webp'
      const {error}=await db.storage.from('masters').upload(master_path,file,{contentType})
      if(error)throw error
    }
    await db.from('photos').insert({...fields,...result,id,master_path}).throwOnError()
    return id
  }catch(e){
    await purge(db,result.public_path)
    if(master_path)await remove(db,'masters',[master_path])
    throw e
  }
}
export async function regenerate(db:SupabaseClient,photo:AdminPhoto,edit:Partial<AdminPhoto>){
  if(!photo.master_path||mode==='none')throw Error('No master')
  const file=await download(db,photo.master_path)
  const result=await variants(db,photo.id,file,edit.watermark_enabled??photo.watermark_enabled)
  const {error}=await db.from('photos').update({...edit,...result}).eq('id',photo.id)
    .eq('public_path',photo.public_path).select('id').single()
  if(error){await purge(db,result.public_path);throw error}
  await purge(db,photo.public_path)
}
