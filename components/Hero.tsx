'use client'
import { useState } from 'react'
import { ArrowDown,ArrowRight,ArrowLeft } from 'lucide-react'
import { Stage } from './styles/Stage'
import type { Photo } from '@/lib/models'
import type { Settings } from '@/lib/schema'
import Picture from './Picture'

const number = (n:number)=>String(n).padStart(2,'0')
export default function Hero({heroes,copy}:{heroes:Photo[],copy:Settings['hero']}) {
  const [{index,previous},set]=useState({index:0,previous:-1})
  function step(by:number){ set({previous:index,index:(index+by+heroes.length)%heroes.length}) }
  const words = copy.title.split(' ')
  const last = words.pop()
  return <Stage id="home">
    <div className="scene">
      {heroes.map((photo,i)=><div key={photo.id} aria-hidden={i!==index}
        className={'slide '+(photo.height>photo.width?'portrait ':'')+(i===index?'show':'')}>
        {(i===index||i===previous)&&<Picture photo={photo} priority={i===index}
          sizes={photo.height>photo.width?'(max-width:760px) 100vw, 65vw':'100vw'}/>}
      </div>)}
    </div>
    <div className="intro">
      <p className="kicker">{copy.signature}</p>
      <h1>{words.join(' ')} <em>{last}</em></h1>
      <p className="tagline">{copy.tagline}</p>
      <a className="cta" href="#portfolio">View Portfolio <ArrowRight size={21} strokeWidth={1.4}/></a>
    </div>
    <div className="controls">
      <a href="#portfolio" className="scroll"><ArrowDown size={20} strokeWidth={1.4}/> Scroll to explore</a>
      {heroes.length>1&&<div className="pager">
        <div aria-live="polite">{number(index+1)}
          <span><i style={{width:100*(index+1)/heroes.length+'%'}}/></span>
          <small>{number(heroes.length)}</small>
        </div>
        <button aria-label="Previous slide" onClick={()=>step(-1)}><ArrowLeft/></button>
        <button aria-label="Next slide" onClick={()=>step(1)}><ArrowRight/></button>
      </div>}
    </div>
  </Stage>
}
