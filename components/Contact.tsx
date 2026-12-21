'use client'
import { useState } from 'react'
import { ArrowUpRight,MessageCircle } from 'lucide-react'
import type { Settings } from '@/lib/schema'
import { demo } from '@/lib/env'

export default function Contact({settings:s}:{settings:Settings}){
  const [status,set]=useState('')
  const c=s.contact
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const form=e.currentTarget
    set('Sending…')
    try{
      const body=JSON.stringify(Object.fromEntries(new FormData(form)))
      const res=await fetch('/api/contact',{method:'POST',body,headers:{'Content-Type':'application/json'}})
      if(!res.ok){set((await res.json()).error);return}
      form.reset()
      set('Thank you. Your enquiry has reached the studio.')
    }catch{set('Connection interrupted. Please try again.')}
  }
  return <section className="block split contact" id="contact">
    <div>
      <p className="kicker">Contact</p><h2>Let’s talk</h2>
      <p>{c.location}</p>
      {c.email&&<a href={'mailto:'+c.email}>{c.email}</a>}
      {c.phone&&<a href={'tel:'+c.phone}>{c.phone}</a>}
      {c.whatsapp&&<a href={'https://wa.me/'+c.whatsapp}><MessageCircle size={17}/> WhatsApp</a>}
    </div>
    <form onSubmit={submit}>
      <label>Name<input name="name" required maxLength={100} autoComplete="name"/></label>
      <label>Email<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>
      <label>Shoot date (optional)<input type="date" name="shoot_date"/></label>
      <label>Shoot type<select name="shoot_type" required defaultValue="">
        <option value="" disabled>Select a service</option>
        {s.services.map((item,i)=><option key={i}>{item.name}</option>)}
        <option>Other</option>
      </select></label>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden/>
      <label className="wide">Message<textarea name="message" required minLength={5} maxLength={2000}/></label>
      <div className="wide">
        <button className="cta" disabled={status==='Sending…'}>Send enquiry <ArrowUpRight size={18}/></button>
        <p role="status">{status||(demo?'Preview only. Enquiries are disabled.':'')}</p>
      </div>
    </form>
  </section>
}
