'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Motion(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.to('.scene',{yPercent:15,ease:'none',scrollTrigger:{
        trigger:'#home',start:'top top',end:'bottom top',scrub:true
      }})
      gsap.utils.toArray<HTMLElement>('.block').forEach(section=>{
        gsap.from(section,{opacity:0,y:28,duration:.8,ease:'power2.out',
          scrollTrigger:{trigger:section,start:'top 94%',once:true}})
      })
      ScrollTrigger.batch('.masonry img',{start:'top 96%',once:true,
        onEnter:images=>gsap.from(images,{autoAlpha:0,duration:.65,stagger:.09,clearProps:'opacity,visibility'})})
    })
    const observer=new ResizeObserver(()=>ScrollTrigger.refresh())
    observer.observe(document.querySelector('#portfolio')!)
    return ()=>{observer.disconnect();media.revert()}
  },[])
  return null
}
