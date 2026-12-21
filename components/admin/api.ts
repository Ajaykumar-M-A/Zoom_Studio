export async function post(name:string,data:unknown){
  const file=data instanceof File
  const res=await fetch('/api/admin/'+name,{
    method:'POST',headers:{'Content-Type':file?data.type:'application/json'},
    body:file?data:JSON.stringify(data)
  })
  if(res.status===401)location.replace('/admin/login')
  const result=await res.json().catch(()=>({error:'Request failed.'}))
  if(!res.ok)throw Error(result.error||'Please try again.')
  return result
}
export type Run=(work:()=>Promise<unknown>,message?:string)=>Promise<boolean>
export const errorText=(e:unknown)=>e instanceof Error?e.message:'Could not save. Please retry.'
