import {test} from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {inspect,render,compressed} from '../lib/images/process'
import {defaults} from '../lib/defaults'
import {messageSchema,settingsSchema} from '../lib/schema'

test('validates input bytes, logo format, contact fields and settings',async()=>{
  await assert.rejects(inspect(Buffer.from('invalid')))
  await assert.rejects(inspect(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"/>')))
  const jpeg=await sharp({create:{width:160,height:120,channels:3,background:'black'}}).jpeg().toBuffer()
  await assert.rejects(inspect(jpeg,true))
  assert.equal(settingsSchema.safeParse(defaults).success,true)
  assert.equal(messageSchema.safeParse({name:'a',email:'bad'}).success,false)
  assert.equal(messageSchema.parse({name:'Sam',email:'sam@example.org',message:'hello!',
    shoot_type:'Wedding',shoot_date:''}).shoot_date,null)
})
test('orients masters, caps dimensions and generates three WebP sizes and blur',async()=>{
  const input=await sharp({create:{width:1800,height:3200,channels:3,background:'#643215'}})
    .withMetadata({orientation:6}).jpeg().toBuffer()
  const master=await compressed(input)
  assert.equal((await sharp(master).metadata()).width,3000)
  const result=await render(master,null)
  assert.deepEqual([result.width,result.height],[2000,1125])
  assert.match(result.blur_data_url,/^data:image\/webp;base64,/)
  const sizes=await Promise.all(result.files.map(file=>sharp(file).metadata()))
  assert.deepEqual(sizes.map(m=>m.width),[480,960,2000])
  assert.ok(sizes.every(m=>m.format==='webp'&&!m.exif))
})
test('text and transparent PNG compositing visibly changes image for each placement',async()=>{
  const input=await sharp({create:{width:640,height:480,channels:3,background:'#000'}}).png().toBuffer()
  const logo=await sharp({create:{width:160,height:80,channels:4,background:'#ffffffff'}}).png().toBuffer()
  const base=(await render(input,null)).files[0]
  for(const position of ['bottom-right','center','tiled'] as const){
    const text=await render(input,{...defaults.watermark,position})
    assert.notDeepEqual(text.files[0],base)
    const image=await render(input,{...defaults.watermark,position},logo)
    assert.notDeepEqual(image.files[0],text.files[0])
    assert.notDeepEqual(image.files[0],base)
  }
})
