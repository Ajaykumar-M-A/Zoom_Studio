import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createClient } from '@supabase/supabase-js'
import sharp from 'sharp'
import { defaults } from '../lib/defaults'
import { createPhoto,regenerate,purge,remove } from '../lib/images/storage'
import type { AdminPhoto } from '../lib/models'

test('upload, regeneration, rollback and deletion through Supabase client',async()=>{
  const files=new Map<string,Buffer>()
  let row:AdminPhoto|null=null
  let offline=false
  const mock:typeof fetch=async (url,options)=>{
    const path=new URL(String(url)).pathname
    const method=options?.method
    const body=options?.body
    if(path==='/rest/v1/settings')return Response.json(defaults)
    if(path==='/rest/v1/photos'){
      const data=JSON.parse(String(body))
      if(offline)return Response.json({message:'Offline'},{status:503})
      row={...row,...data}
      return Response.json(row)
    }
    const key=path.replace('/storage/v1/object/','')
    if(method==='POST'){
      assert.ok(Buffer.isBuffer(body))
      files.set(key,body)
      return Response.json({Key:key})
    }
    if(method==='DELETE'){
      for(const path of JSON.parse(String(body)).prefixes)files.delete(key+'/'+path)
      return Response.json([])
    }
    const data=files.get(key)
    assert.ok(data,key)
    return new Response(new Uint8Array(data))
  }
  const db=createClient('https://studio.example.com','test-key',{global:{fetch:mock}})
  const image=await sharp({create:{width:720,height:540,channels:3,background:'#345'}}).jpeg().toBuffer()
  await createPhoto(db,image,{title:'Test',watermark_enabled:true})
  const get=():AdminPhoto=>row!
  const old=get().public_path
  assert.equal(files.size,4)
  assert.ok(files.has('masters/'+get().master_path))
  assert.ok(files.has('public-photos/'+old+'/480.webp'))
  await regenerate(db,get(),{watermark_enabled:false})
  assert.equal(files.size,4)
  assert.notEqual(get().public_path,old)
  assert.equal(get().watermark_enabled,false)
  assert.ok(!files.has('public-photos/'+old+'/480.webp'))
  offline=true
  await assert.rejects(createPhoto(db,image,{title:'Failure'}))
  assert.equal(files.size,4)
  await purge(db,get().public_path)
  await remove(db,'masters',[get().master_path!])
  assert.equal(files.size,0)
})
