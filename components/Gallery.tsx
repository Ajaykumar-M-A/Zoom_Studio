'use client'
import { useState } from 'react'
import type { Photo,Category } from '@/lib/models'
import { Wall } from './styles/Wall'
import Picture from './Picture'
import Lightbox from './Lightbox'

type Props = {photos:Photo[],categories:Category[],more:boolean}
export default function Gallery(props:Props){
  const [list,setList]=useState(props.photos)
  const [cat,setCat]=useState('')
  const [more,setMore]=useState(props.more)
  const [page,setPage]=useState(0)
  const [busy,setBusy]=useState(false)
  const [retry,setRetry]=useState<null|[string,number]>(null)
  const [active,setActive]=useState<number|null>(null)
  async function load(id:string,next=0){
    setBusy(true)
    setRetry(null)
    try{
      const res=await fetch('/api/photos?category='+encodeURIComponent(id)+'&page='+next)
      if(!res.ok) throw Error()
      const data:Omit<Props,'categories'>=await res.json()
      setCat(id)
      setList(next?[...list,...data.photos]:data.photos)
      setMore(data.more)
      setPage(next)
    }catch{setRetry([id,next])}
    finally{setBusy(false)}
  }
  return <Wall id="portfolio" className="block">
    <div className="heading">
      <div><p className="kicker">Portfolio</p><h2>Selected work</h2></div>
      <div className="filters">
        {[{id:'',name:'All'},...props.categories].map(c=>
          <button key={c.id} disabled={busy} aria-pressed={cat===c.id}
            onClick={()=>load(c.id)}>{c.name}</button>)}
      </div>
    </div>
    <div className="masonry" key={cat} aria-busy={busy} onContextMenu={e=>e.preventDefault()}>
      {list.map((p,i)=><button className="photo" key={p.id} onClick={()=>setActive(i)}
        style={{animationDelay:(i%6)*55+'ms'}} aria-label={'Open '+p.alt_text}>
        <Picture photo={p} sizes="(max-width:760px) 46vw, 30vw"/>
        <span>{p.title}<small>{props.categories.find(c=>c.id===p.category_id)?.name}</small></span>
      </button>)}
    </div>
    {busy&&<div className="skeleton" aria-label="Loading photographs"><i/><i/><i/></div>}
    {!list.length&&!busy&&<p>New photographs will be here soon.</p>}
    {retry?<p role="alert">The gallery couldn’t load. <button onClick={()=>load(...retry)}>Try again</button></p>:
      more&&<button className="cta" disabled={busy} onClick={()=>load(cat,page+1)}>Load more</button>}
    {active!==null&&<Lightbox photos={list} initial={active} close={()=>setActive(null)}/>}
  </Wall>
}
