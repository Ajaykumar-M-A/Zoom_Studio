'use server'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { admin } from '@/lib/auth'

export async function changeMessage(id:string,remove:boolean){
  const session=await admin()
  if(!session||!z.uuid().safeParse(id).success||typeof remove!=='boolean')throw Error('Access denied')
  const messages=session.db.from('messages')
  await (remove?messages.delete():messages.update({is_read:true})).eq('id',id).throwOnError()
  revalidatePath('/admin')
}
