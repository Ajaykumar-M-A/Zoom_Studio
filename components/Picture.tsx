'use client'
import { source,widths,type Photo } from '@/lib/models'

export default function Picture({photo,sizes='100vw',priority=false}:{
  photo:Photo,sizes?:string,priority?:boolean
}) {
  const candidates = widths.map(w=>[Math.min(photo.width,w),source(photo,w)] as const)
  return <img src={source(photo)} sizes={sizes} alt={photo.alt_text}
    ref={node=>{if(node?.complete&&node.naturalWidth)node.classList.add('ready')}}
    width={photo.width} height={photo.height} draggable={false}
    onContextMenu={e=>e.preventDefault()} onDragStart={e=>e.preventDefault()}
    srcSet={[...new Map(candidates)].map(([w,url])=>url+' '+w+'w').join(', ')}
    style={{backgroundImage:'url('+photo.blur_data_url+')',backgroundSize:'cover'}}
    loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'}
    decoding="async" onLoad={e=>e.currentTarget.classList.add('ready')}/>
}
