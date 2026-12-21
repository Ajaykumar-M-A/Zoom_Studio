import type { Message } from '@/lib/models'
import { changeMessage } from '@/app/admin/actions'
import type {Run} from './api'

export default function Inbox({messages,run}:{messages:Message[],run:Run}){
  if(!messages.length)return <p>No enquiries yet.</p>
  return messages.map(m=><article className="card" key={m.id}>
    <small>{!m.is_read&&'NEW · '}{m.created_at.slice(0,10)} · {m.shoot_type} · {m.shoot_date||'Date open'}</small>
    <h3>{m.name}</h3>
    <a href={'mailto:'+m.email}>{m.email}</a><p>{m.message}</p>
    <div className="actions">
      {!m.is_read&&<button onClick={()=>run(()=>changeMessage(m.id,false))}>Mark read</button>}
      <button className="danger" onClick={()=>{
        if(confirm('Permanently delete this enquiry?'))void run(()=>changeMessage(m.id,true),'Deleted.')
      }}>Delete</button>
    </div>
  </article>)
}
