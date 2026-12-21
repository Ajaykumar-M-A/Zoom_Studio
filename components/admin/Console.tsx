'use client'
import { useEffect,useState } from 'react'
import { useRouter } from 'next/navigation'
import type { AdminPhoto,Category,Message } from '@/lib/models'
import type { Settings } from '@/lib/schema'
import { Panel } from './Panel'
import { errorText,type Run } from './api'
import { Categories,Photos } from './Library'
import Upload from './Upload'
import Editor from './Editor'
import Inbox from './Inbox'

export type Data={
  photos:AdminPhoto[],categories:Category[],messages:Message[],settings:Settings,expires:number,mode:string
}
const tabs=['Overview','Upload','Photos','Categories','Settings','Inbox']
export default function Console(data:Data){
  const [tab,set]=useState('Overview')
  const [status,notify]=useState('')
  const [busy,lock]=useState(false)
  const router=useRouter()
  useEffect(()=>{
    const expire=()=>location.replace('/admin/login')
    const timer=setTimeout(expire,Math.max(0,data.expires-Date.now()))
    const check=()=>{if(Date.now()>=data.expires)expire()}
    const restore=(event:PageTransitionEvent)=>{if(event.persisted)location.reload()}
    window.addEventListener('focus',check)
    window.addEventListener('pageshow',restore)
    return ()=>{
      clearTimeout(timer)
      window.removeEventListener('focus',check)
      window.removeEventListener('pageshow',restore)
    }
  },[data.expires])
  const run:Run=async(work,message='Saved. ' )=>{
    if(busy)return false
    lock(true)
    notify('Saving…')
    try{await work();notify(message);router.refresh();return true}
    catch(e){notify(errorText(e));return false}
    finally{lock(false)}
  }
  const counts=[data.photos.length,data.categories.length,data.messages.filter(m=>!m.is_read).length]
  return <Panel>
    <header>
      <h1>Zoom Studio</h1>
      <div className="actions"><a href="/" target="_blank" rel="noreferrer">View site ↗</a>
        <button onClick={async()=>{
          await fetch('/api/session',{method:'DELETE'})
          location.replace('/admin/login')
        }}>Sign out</button>
      </div>
    </header>
    <nav>{tabs.map(t=><button key={t} aria-pressed={tab===t} disabled={busy}
      onClick={()=>{set(t);notify('')}}>{t}</button>)}</nav>
    <p role="status">{status}</p>
    {tab==='Overview'&&<>
      <div className="columns">{['Photos','Categories','Unread messages'].map((label,i)=>
        <div className="card" key={label}><span className="stat">{counts[i]}</span>{label}</div>)}</div>
      <div className="card"><h2>Studio overview</h2>
        <p>Master storage is set to {data.mode}. New photos start as drafts.</p>
        <div><button className="cta" onClick={()=>set('Upload')}>Upload photos</button></div>
      </div>
    </>}
    {tab==='Upload'&&<Upload categories={data.categories} lock={lock} busy={busy}/>}
    {tab==='Photos'&&<Photos {...data} run={run}/>}
    {tab==='Categories'&&<Categories {...data} run={run}/>}
    {tab==='Settings'&&<Editor {...data} run={run}/>}
    {tab==='Inbox'&&<Inbox messages={data.messages} run={run}/>}
  </Panel>
}
