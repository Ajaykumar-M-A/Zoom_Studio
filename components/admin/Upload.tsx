import { useEffect,useState } from 'react'
import { useRouter } from 'next/navigation'
import { formats,maxBytes,type Category } from '@/lib/models'
import { post,errorText } from './api'

type Item={file:File,progress:number,error?:string,done?:boolean}
function transfer(url:string,file:File,onProgress:(percent:number)=>void){
  return new Promise<void>((resolve,reject)=>{
    const xhr=new XMLHttpRequest()
    xhr.open('PUT',url)
    xhr.timeout=180000
    xhr.setRequestHeader('Content-Type',file.type)
    xhr.upload.onprogress=e=>onProgress(Math.round(e.loaded/file.size*80))
    const fail=()=>reject(Error('Storage upload failed. Try again.'))
    xhr.onerror=xhr.ontimeout=fail
    xhr.onload=()=>xhr.status>=200&&xhr.status<300?resolve():fail()
    xhr.send(file)
  })
}
function Thumbnail({file}:{file:File}){
  const [url,set]=useState('')
  useEffect(()=>{
    const uri=URL.createObjectURL(file)
    set(uri)
    return ()=>URL.revokeObjectURL(uri)
  },[file])
  return url?<img src={url} alt={file.name}/>:null
}
type Props={categories:Category[],busy:boolean,lock:(v:boolean)=>void}
export default function Upload({categories,busy,lock}:Props){
  const [items,set]=useState<Item[]>([])
  const [category,choose]=useState('')
  const [mark,toggle]=useState(true)
  const router=useRouter()
  function add(files:FileList|null){
    if(!busy&&files)set(prev=>[...prev,...Array.from(files,file=>({file,progress:0}))])
  }
  async function send(indices:number[]){
    lock(true)
    for(const i of indices){
      const {file}=items[i]
      const update=(patch:Partial<Item>)=>set(prev=>prev.map((r,j)=>i===j?{...r,...patch}:r))
      try{
        if(!formats.includes(file.type)||file.size>maxBytes)throw Error('Choose JPG, PNG or WebP up to 30 MB.')
        update({progress:1,error:undefined})
        const {path,signedUrl}=await post('sign',{type:file.type,size:file.size})
        await transfer(signedUrl,file,progress=>update({progress}))
        update({progress:86})
        const title=file.name.replace(/\.[^.]+$/,'').slice(0,100).trim()||'Untitled'
        await post('process',{path,title,category_id:category||null,watermark_enabled:mark,
          caption:'',alt_text:title,tags:[],published:false,featured:false,is_hero:false})
        update({progress:100,done:true})
      }catch(e){update({error:errorText(e),progress:0})}
    }
    lock(false)
    router.refresh()
  }
  const pending=items.flatMap((it,i)=>it.done?[]:[i])
  return <section className="card">
    <h2>Upload photographs</h2>
    <label className="drop" onDragOver={e=>e.preventDefault()}
      onDrop={e=>{e.preventDefault();add(e.dataTransfer.files)}}>
      Drop images here or choose files
      <input type="file" multiple disabled={busy} accept={formats.join(',')}
        onChange={e=>{add(e.target.files);e.target.value=''}}/>
      <small>JPG, PNG or WebP · 30 MB and 65 megapixels per photo</small>
    </label>
    <label>Category<select disabled={busy} value={category} onChange={e=>choose(e.target.value)}>
      <option value="">Uncategorised</option>
      {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
    </select></label>
    <label className="check"><input type="checkbox" checked={mark} disabled={busy}
      onChange={e=>toggle(e.target.checked)}/>Apply watermark</label>
    <div className="actions"><button className="cta" disabled={busy||!pending.length}
      onClick={()=>send(pending)}>Upload {pending.length} as drafts</button>
      <button disabled={busy} onClick={()=>set([])}>Clear queue</button></div>
    {items.map(({file,progress,error,done},i)=><div className="row" key={i}>
      {formats.includes(file.type)&&file.size<=maxBytes&&<Thumbnail file={file}/>}
      <div className="grow"><p>{file.name}</p><progress aria-label={file.name} max={100} value={progress}/>
        <small>{error||(done?'Saved to Photos':progress>=86?'Processing…':progress+'%')}</small></div>
      {error&&<button disabled={busy} onClick={()=>send([i])}>Retry</button>}
    </div>)}
  </section>
}
