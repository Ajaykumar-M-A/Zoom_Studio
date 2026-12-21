'use client'
import { useState } from 'react'
import { Panel } from '@/components/admin/Panel'
import { demo } from '@/lib/env'

export default function Login(){
  const [status,set]=useState('')
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const body=JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))
    set('Signing in…')
    try{
      const res=await fetch('/api/session',{method:'POST',body,headers:{'Content-Type':'application/json'}})
      if(res.ok)location.replace('/admin')
      else set((await res.json()).error)
    }catch{set('Could not connect. Try again.')}
  }
  return <Panel><form className="card login" onSubmit={submit}>
    <a className="kicker" href="/">Zoom Studio</a>
    <h1>Studio sign in</h1>
    <label>Email<input type="email" name="email" autoComplete="email" required/></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required/></label>
    <button className="cta" disabled={demo||status==='Signing in…'}>Sign in</button>
    <p role="status">{demo?'Local preview. Connect Supabase to enable sign-in.':status}</p>
  </form></Panel>
}
