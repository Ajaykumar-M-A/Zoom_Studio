'use client'
import { useEffect,useState } from 'react'
import { ArrowUpRight,Menu,X } from 'lucide-react'
import { Bar } from './styles/Bar'

const links = ['Home','Portfolio','About','Services','Contact']
export function Logo(){
  return <a className="logo" href="#home" aria-label="Zoom Studio home">
    <svg viewBox="0 0 72 66" width="65" height="61" fill="currentColor" aria-hidden>
      <path d="M5 7h41L11 52h22q8 0 11-11h1l-2 13H3l35-45H18Q8 9 5 20H4Z"/>
      <path d="M62 19h1v13h-1c-2-10-8-13-15-13-12 0-14 12-2 17l10 4c19 8 9 24-7 24-7 0-12-4-15-1h-1V49h1c2 10 8 13 16 13 13 0 15-12 3-17l-10-4c-18-8-10-24 5-24 7 0 12 5 15 2Z"/>
    </svg>
  </a>
}
export default function Nav(){
  const [solid,setSolid]=useState(false)
  const [active,setActive]=useState('home')
  const [open,setOpen]=useState(false)
  useEffect(()=>{
    function scroll(){
      setSolid(window.scrollY>42)
      const current=links.filter(l=>(document.getElementById(l.toLowerCase())?.getBoundingClientRect().top??999)<170)
      setActive(current.at(-1)?.toLowerCase()||'home')
    }
    scroll()
    window.addEventListener('scroll',scroll,{passive:true})
    return ()=>window.removeEventListener('scroll',scroll)
  },[])
  return <Bar $solid={solid||open} onKeyDown={e=>e.key==='Escape'&&setOpen(false)}>
    <Logo/>
    <nav className={open?'open':''} aria-label="Main">
      {links.map(link=><a href={'#'+link.toLowerCase()} key={link}
        aria-current={active===link.toLowerCase()?'location':undefined}
        onClick={()=>setOpen(false)}>{link}</a>)}
    </nav>
    <a className="book" href="#contact" onClick={()=>setOpen(false)}>Book a Shoot <ArrowUpRight size={17}/></a>
    <button className="menu" aria-label="Navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>
      {open?<X/>:<Menu/>}
    </button>
  </Bar>
}
