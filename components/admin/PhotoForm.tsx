import type { Props } from './Library'
import type { AdminPhoto } from '@/lib/models'
import { post } from './api'

export default function PhotoForm({photo:p,run,categories,mode}:Props&{photo:AdminPhoto}){
  const fixed=!p.master_path||mode==='none'
  function save(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const fields={
      title:f.get('title'),caption:f.get('caption'),alt_text:f.get('alt_text'),
      category_id:f.get('category_id')||null,
      tags:String(f.get('tags')).split(',').map(t=>t.trim()).filter(Boolean),
      featured:f.has('featured'),is_hero:f.has('is_hero'),published:f.has('published'),
      watermark_enabled:fixed?p.watermark_enabled:f.has('watermark_enabled')
    }
    void run(()=>post('photo',{action:'save',id:p.id,fields}))
  }
  return <form className="card" onSubmit={save}>
    <label>Title<input name="title" defaultValue={p.title} required maxLength={100}/></label>
    <label>Caption<textarea name="caption" defaultValue={p.caption} maxLength={2000}/></label>
    <label>Alt text<input name="alt_text" defaultValue={p.alt_text} required/></label>
    <label>Tags, separated by commas<input name="tags" defaultValue={p.tags.join(', ')}/></label>
    <label>Category<select name="category_id" defaultValue={p.category_id||''}>
      <option value="">Uncategorised</option>
      {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
    </select></label>
    <div className="actions">
      {(['featured','is_hero','published','watermark_enabled'] as const).map((field,i)=>
        <label key={field} className="check">
          <input type="checkbox" defaultChecked={p[field]} name={field} disabled={fixed&&i===3}/>
          {['Featured','Hero','Published','Watermark'][i]}
        </label>)}
    </div>
    {fixed&&<small>Regeneration requires a retained master and enabled master storage.</small>}
    <div className="actions"><button className="cta">Save photo</button>
      <button type="button" className="danger" onClick={()=>{
        if(confirm('Delete this photograph, all sizes and its master permanently?'))
          void run(()=>post('photo',{action:'delete',id:p.id}),'Photograph removed.')
      }}>Delete</button></div>
  </form>
}
