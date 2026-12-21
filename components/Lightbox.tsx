import { useEffect,useRef,useState } from 'react'
import { ArrowLeft,ArrowRight,X } from 'lucide-react'
import type { Photo } from '@/lib/models'
import Picture from './Picture'

export default function Lightbox({photos,initial,close}:{
  photos:Photo[],initial:number,close:()=>void
}){
  const [index,set]=useState(initial)
  const dialog=useRef<HTMLDialogElement>(null)
  const start=useRef(0)
  const photo=photos[index]
  const step=(n:number)=>set(i=>(i+n+photos.length)%photos.length)
  useEffect(()=>{
    const node=dialog.current!
    const trigger=document.activeElement
    node.showModal()
    document.body.style.overflow='hidden'
    return ()=>{
      node.close()
      document.body.style.overflow=''
      if(trigger instanceof HTMLElement)trigger.focus({preventScroll:true})
    }
  },[])
  return <dialog ref={dialog} aria-label="Photography viewer" onCancel={close}
    onKeyDown={e=>{
      if(e.key==='ArrowLeft') step(-1)
      if(e.key==='ArrowRight') step(1)
    }}
    onTouchStart={e=>start.current=e.touches[0].clientX}
    onTouchEnd={e=>{
      const diff=start.current-e.changedTouches[0].clientX
      if(Math.abs(diff)>55) step(Math.sign(diff))
    }}>
    <button aria-label="Close" onClick={close}><X/></button>
    <button aria-label="Previous photograph" onClick={()=>step(-1)}><ArrowLeft/></button>
    <figure aria-live="polite"><Picture key={photo.id} photo={photo} priority/>
      <figcaption>{photo.title}{photo.caption&&' — '+photo.caption}</figcaption>
    </figure>
    <button aria-label="Next photograph" onClick={()=>step(1)}><ArrowRight/></button>
  </dialog>
}
