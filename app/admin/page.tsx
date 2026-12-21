import { redirect } from 'next/navigation'
import { admin } from '@/lib/auth'
import { service } from '@/lib/db'
import { mode } from '@/lib/env'
import { settingsSchema } from '@/lib/schema'
import type { AdminPhoto,Category,Message } from '@/lib/models'
import Console from '@/components/admin/Console'

export const dynamic='force-dynamic'
export default async function Dashboard(){
  const session=await admin()
  if(!session)redirect('/admin/login')
  const {db,expires}=session
  async function readAll<T>(table:string,order='sort_order'){
    const rows:T[]=[]
    for(;;){
      const client=table==='photos'?service():db
      const {data}=await client.from(table).select('*').order(order,{ascending:table!=='messages'})
        .order('id').range(rows.length,rows.length+249).returns<T[]>().throwOnError()
      rows.push(...data)
      if(data.length<250)return rows
    }
  }
  const [photos,categories,messages,{data}]=await Promise.all([
    readAll<AdminPhoto>('photos'),readAll<Category>('categories'),
    readAll<Message>('messages','created_at'),db.from('settings').select('*').single().throwOnError()
  ])
  return <Console {...{photos,categories,messages,expires,mode,settings:settingsSchema.parse(data)}}/>
}
