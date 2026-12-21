import { readFile } from 'node:fs/promises'
import { demo } from '@/lib/env'
import photos from '@/preview/photos.json'

export async function GET(_: Request,ctx: RouteContext<'/preview/[id]/[file]'>) {
  const {id,file}=await ctx.params
  if(!demo || !(id==='author'||photos.some(p=>p.id===id)) || !/^(480|960|2000)\.webp$/.test(file))
    return new Response(null,{status:404})
  const bytes = await readFile(process.cwd()+'/preview/'+id+'/'+file)
  return new Response(new Uint8Array(bytes),{headers:{
    'Content-Type':'image/webp','Cache-Control':'public, max-age=3600'
  }})
}
