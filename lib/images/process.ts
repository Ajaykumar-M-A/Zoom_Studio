import sharp from 'sharp'
import { formats, maxBytes, widths } from '../models'
import type { Settings } from '../schema'
import { stamp } from './stamp'

sharp.cache(false)
const open = (file: Buffer) => sharp(file,{limitInputPixels:65_000_000,failOn:'warning'})
export async function inspect(file: Buffer, logo=false) {
  if (!file.length || file.length > (logo ? 2*1024*1024 : maxBytes)) throw Error('Invalid size')
  const {format,width,height,pages} = await open(file).metadata()
  if (!formats.includes('image/'+format) || (pages && pages>1) || (logo && format!=='png'))
    throw Error('Invalid image')
  if (!width || !height || (!logo && (Math.min(width,height)<100 || Math.max(width/height,height/width)>6)))
    throw Error('Invalid dimensions')
}
export async function compressed(file: Buffer) {
  return open(file).rotate().resize(3000,3000,{fit:'inside',withoutEnlargement:true})
    .webp({quality:96,smartSubsample:true,effort:5}).toBuffer()
}
export async function render(file: Buffer, config: Settings['watermark'] | null, logo?: Buffer) {
  await inspect(file)
  const {data,info} = await open(file).rotate()
    .resize(2000,2000,{fit:'inside',withoutEnlargement:true})
    .flatten({background:'#fff'}).removeAlpha().raw().toBuffer({resolveWithObject:true})
  const {width,height} = info
  let pixels = data
  if(config) {
    const overlay = await stamp(width,height,config,logo)
    pixels = await sharp(data,{raw:info}).composite([overlay]).removeAlpha().raw().toBuffer()
  }
  const variant = (size:number) => sharp(pixels,{raw:{width,height,channels:3}})
    .resize({width:size,withoutEnlargement:true}).webp({quality:90,smartSubsample:true,effort:5}).toBuffer()
  const files = await Promise.all(widths.map(variant))
  const blur_data_url = 'data:image/webp;base64,'+(await variant(18)).toString('base64')
  return {width,height,files,blur_data_url}
}
