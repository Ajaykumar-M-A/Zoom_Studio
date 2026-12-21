import { gallery } from '@/lib/site'
import { z } from 'zod'

export async function GET(req:Request) {
  const params = new URL(req.url).searchParams
  const category = params.get('category') || ''
  const page = Number(params.get('page') || 0)
  if ((category && !/^\d$/.test(category) && !z.uuid().safeParse(category).success)
    || !Number.isSafeInteger(page) || page<0 || page>100000)
    return Response.json({error:'Invalid request'},{status:400})
  try { return Response.json(await gallery(category,page)) }
  catch { return Response.json({error:'Gallery unavailable'},{status:503}) }
}
