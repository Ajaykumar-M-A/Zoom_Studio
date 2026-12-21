import { mkdir,readFile,writeFile } from 'node:fs/promises'
import { portraits,original } from './collection'
import { render } from '../lib/images/process'
import { widths } from '../lib/models'
import { defaults } from '../lib/defaults'

async function preview(){
  const rows = []
  for (const [id,title,category] of portraits) {
    const input = await readFile(original(id))
    const is_hero:boolean = rows.length < 4
    const {files,...info} = await render(input,defaults.watermark)
    const dir = 'preview/'+id
    await mkdir(dir,{recursive:true})
    await Promise.all(files.map((data,i)=>writeFile(dir+'/'+widths[i]+'.webp',data)))
    rows.push({id,title,category_id:String(category),alt_text:title,caption:'',tags:[],
      ...info,public_path:'/preview/'+id,sort_order:rows.length,is_hero,published:true,
      featured:false,watermark_enabled:true})
    console.log(title)
  }
  await writeFile('preview/photos.json','[\n'+rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]')
}
preview()
