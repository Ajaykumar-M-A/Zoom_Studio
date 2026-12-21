import { useRef } from 'react'
import { ArrowDown,ArrowUp,GripVertical } from 'lucide-react'
import type { Data } from './Console'
import { post,type Run } from './api'
import { source } from '@/lib/models'
import PhotoForm from './PhotoForm'

export type Props=Data&{run:Run}
function Order({data,kind,children}:{data:Props,kind:'photos'|'categories',children:React.ReactNode[]}){
  const origin=useRef(-1)
  function move(i:number,j:number){
    const ids=data[kind].map(row=>row.id)
    if(i===j||i<0||j<0||j>=ids.length)return
    ids.splice(j,0,...ids.splice(i,1))
    void data.run(()=>post('manage',{action:'order',kind,ids}))
  }
  return children.map((child,i)=><div className="card" key={data[kind][i].id}
    onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(origin.current,i)}}>
    <div className="row">
      <span draggable onDragStart={e=>{
        origin.current=i
        e.dataTransfer.setData('text/plain',String(i))
      }} onDragEnd={()=>origin.current=-1} style={{cursor:'grab'}}><GripVertical/></span>
      <button aria-label="Move up" disabled={!i} onClick={()=>move(i,i-1)}><ArrowUp size={16}/></button>
      <button aria-label="Move down" disabled={i===children.length-1}
        onClick={()=>move(i,i+1)}><ArrowDown size={16}/></button>
      {child}
    </div>
  </div>)
}
export function Photos(data:Props){
  return <>
    <p>Drag the grip or use the arrows. Featured images appear first in the portfolio.</p>
    {!data.photos.length&&<p>No photos yet. Start in Upload.</p>}
    <Order data={data} kind="photos">{data.photos.map(p=><details key={p.id}>
      <summary><img src={source(p,480)} loading="lazy" alt={p.alt_text}/>{p.title}
        <small> · {p.published?'Published':'Draft'}{p.is_hero?' · Hero':''}{p.featured?' · Featured':''}</small>
      </summary>
      <PhotoForm {...data} photo={p}/>
    </details>)}</Order>
  </>
}
export function Categories(data:Props){
  async function save(e:React.FormEvent<HTMLFormElement>,id?:string){
    e.preventDefault()
    const form=e.currentTarget
    const name=new FormData(form).get('name')
    if(await data.run(()=>post('manage',{action:'category',id,name}))&&!id)form.reset()
  }
  return <>
    <form className="row" onSubmit={e=>save(e)}>
      <input name="name" aria-label="New category" placeholder="Category name" maxLength={64} required/>
      <button className="cta">Add category</button>
    </form>
    <Order data={data} kind="categories">{data.categories.map(c=>
      <form className="row grow" key={c.id} onSubmit={e=>save(e,c.id)}>
        <input aria-label="Category name" name="name" defaultValue={c.name} maxLength={64} required/>
        <button>Rename</button>
        <button type="button" className="danger" onClick={()=>{
          if(confirm('Delete this category? Its photos will become uncategorised.'))
            void data.run(()=>post('manage',{action:'remove',id:c.id}),'Category removed.')
        }}>Delete</button>
      </form>)}</Order>
  </>
}
