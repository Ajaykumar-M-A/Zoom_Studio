import sharp from 'sharp'
import { loadSync } from 'opentype.js'
import path from 'node:path'
import type { Settings } from '../schema'

type Mark = Settings['watermark']
function lettering(text: string) {
  const font = loadSync(path.join(process.cwd(),
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff'))
  const letters = font.getPath(text, 0, 0, 130)
  const { x1,y1,x2,y2 } = letters.getBoundingBox()
  if (x2 <= x1 || y2 <= y1) throw Error('Invalid lettering')
  const box = [x1-4,y1-4,x2-x1+8,y2-y1+8].join(' ')
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">
    <path fill="white" stroke="#252021" stroke-width=".8" d="${letters.toPathData(2)}"/></svg>`)
}

export async function stamp(w: number, h: number, config: Mark, png?: Buffer) {
  const tiled = config.position === 'tiled'
  const image = await sharp(png ?? lettering(config.text))
    .resize(Math.max(1,Math.round(w*config.size)), Math.max(1,Math.round(h*.3)), { fit:'inside' })
    .ensureAlpha().png().toBuffer()
  const layer = sharp(image)
  if (tiled) layer.rotate(-32,{background:'#00000000'})
  const { data,info } = await layer.raw().toBuffer({resolveWithObject:true})
  for (let i=3;i<data.length;i+=4) data[i] = Math.round(data[i]*config.opacity)
  const rgba = sharp(data,{raw:info})
  if (tiled) {
    const gap = Math.ceil(w*.05)
    const tile = await rgba.extend({top:gap,bottom:gap,left:gap,right:gap,background:'#00000000'})
      .png().toBuffer()
    const input = await sharp({create:{width:w,height:h,channels:4,background:'#00000000'}})
      .composite([{input:tile,tile:true,gravity:'centre'}]).png().toBuffer()
    return {input}
  }
  const input = await rgba.png().toBuffer()
  if(config.position==='center') return {input,gravity:'centre'}
  const pad = Math.floor(Math.min(w,h)*.034)
  return {input,left:w-info.width-pad,top:h-info.height-pad}
}
