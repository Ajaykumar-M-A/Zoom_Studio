'use client'
import { useEffect,useState } from 'react'
import { Pause,Play } from 'lucide-react'
import type {Settings} from '@/lib/schema'

export default function Reviews({reviews}:{reviews:Settings['testimonials']}){
  const [i,set]=useState(0)
  const [paused,pause]=useState(false)
  useEffect(()=>{
    if(paused||reviews.length<2||matchMedia('(prefers-reduced-motion:reduce)').matches)return
    const id=setInterval(()=>set(n=>(n+1)%reviews.length),7000)
    return ()=>clearInterval(id)
  },[reviews,paused])
  if(!reviews.length)return null
  return <section className="reviews block">
    <h2 className="kicker">Client notes</h2>
    <blockquote key={i}>“{reviews[i].quote}”</blockquote>
    <p>{reviews[i].name}</p>
    {reviews.map((r,n)=><button key={n} aria-label={'Review '+(n+1)} aria-pressed={n===i}
      onClick={()=>set(n)} />)}
    <button aria-label={paused?'Play':'Pause'} onClick={()=>pause(!paused)}>
      {paused?<Play size={15}/>:<Pause size={15}/>}
    </button>
  </section>
}
