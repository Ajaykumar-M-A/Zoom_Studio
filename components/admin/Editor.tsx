import { useState } from 'react'
import type { Props } from './Library'
import { post } from './api'
import { settingsSchema } from '@/lib/schema'
import Watermark from './Watermark'

export default function Editor(props:Props){
  const [s,set]=useState(props.settings)
  const [file,select]=useState<File|null>(null)
  function field(group:'about'|'hero'|'social'|'contact',key:string,label:string,area=false){
    const attrs={
      value:(s[group] as Record<string,string>)[key],
      onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>
        set({...s,[group]:{...s[group],[key]:e.target.value}})
    }
    return <label>{label}{area?<textarea {...attrs}/>:<input {...attrs}/>}</label>
  }
  async function save(){
    const valid=settingsSchema.safeParse(s)
    if(!valid.success){
      const issue=valid.error.issues[0]
      throw Error('Check '+issue.path.join('.')+' — '+issue.message)
    }
    const settings=valid.data
    if(file)settings.watermark.logo=(await post('logo',file)).path
    await post('manage',{action:'settings',settings})
    set(settings)
    select(null)
  }
  return <form onSubmit={e=>{e.preventDefault();void props.run(save,'Settings saved.')}}>
    <fieldset><legend>Opening slide</legend>
      {field('hero','title','Studio name')}{field('hero','signature','Signature')}
      {field('hero','tagline','Tagline')}
    </fieldset>
    <fieldset><legend>About</legend>
      {field('about','title','Heading')}{field('about','bio','Biography',true)}
      {field('about','highlights','Highlights or clients',true)}
      <label>Portrait<select value={s.about.photo}
        onChange={e=>set({...s,about:{...s.about,photo:e.target.value}})}>
        <option value="">No portrait</option>
        {props.photos.filter(p=>p.published).map(p=><option key={p.id} value={p.id}>{p.title}</option>)}
      </select></label>
    </fieldset>
    <fieldset><legend>Contact & social links</legend>
      <div className="columns">
        {field('contact','email','Contact email')}{field('contact','phone','Phone')}
        {field('contact','whatsapp','WhatsApp with country code, digits only')}
        {field('contact','location','Location')}
        {field('social','instagram','Instagram HTTPS URL')}{field('social','facebook','Facebook HTTPS URL')}
      </div>
    </fieldset>
    <fieldset><legend>Services & pricing</legend>
      {s.services.map((row,i)=><div className="card" key={i}>
        {(['name','description','price'] as const).map(key=>
          <label key={key}>{key}<input required value={row[key]} onChange={e=>set({...s,
            services:s.services.map((r,j)=>i===j?{...r,[key]:e.target.value}:r)})}/></label>)}
        <button type="button" disabled={s.services.length===1}
          onClick={()=>set({...s,services:s.services.filter((_,j)=>i!==j)})}>Remove service</button>
      </div>)}
      <button type="button" onClick={()=>set({...s,services:[...s.services,
        {name:'',price:'',description:''}]})}>Add service</button>
    </fieldset>
    <fieldset><legend>Testimonials</legend>
      {s.testimonials.map((row,i)=><div className="card" key={i}>
        <label>Client<input value={row.name} required onChange={e=>set({...s,
          testimonials:s.testimonials.map((r,j)=>i===j?{...r,name:e.target.value}:r)})}/></label>
        <label>Quote<textarea value={row.quote} required onChange={e=>set({...s,
          testimonials:s.testimonials.map((r,j)=>i===j?{...r,quote:e.target.value}:r)})}/></label>
        <button type="button" onClick={()=>set({...s,
          testimonials:s.testimonials.filter((_,j)=>i!==j)})}>Remove review</button>
      </div>)}
      <button type="button" onClick={()=>set({...s,testimonials:[...s.testimonials,
        {name:'',quote:''}]})}>Add review</button>
    </fieldset>
    <Watermark {...props} mark={s.watermark} file={file} select={select}
      change={watermark=>set({...s,watermark})}/>
    <button className="cta save">Save settings</button>
  </form>
}
