import 'server-only'
import { unstable_cache } from 'next/cache'
import { demo } from './env'
import { publicDb } from './db'
import { fields,pageSize,type Photo,type Category } from './models'
import { settingsSchema } from './schema'
import { names,defaults } from './defaults'
import sample from '../preview/photos.json'
import author from '../preview/author.json'

export async function gallery(category='',page=0) {
  const start = page*pageSize
  if(demo) {
    const all = sample.filter(p=>!category || p.category_id===category)
    return {photos:all.slice(start,start+pageSize) as Photo[],more:all.length>start+pageSize}
  }
  let query = publicDb().from('photos').select(fields).eq('published',true)
    .order('featured',{ascending:false}).order('sort_order').order('id')
  if(category) query=query.eq('category_id',category)
  const {data,error} = await query.range(start,start+pageSize).returns<Photo[]>()
  if(error) throw error
  return {photos:data.slice(0,pageSize),more:data.length>pageSize}
}

async function readSite() {
  if(demo) return {
    settings:defaults,categories:names.map((name,i)=>({id:String(i),name,slug:name,sort_order:i})),
    heroes:sample.filter(p=>p.is_hero) as Photo[],
    bio:{...sample[0],...author,id:'author',public_path:'/preview/author',is_hero:false,
      alt_text:'Photographer tossing a camera in autumn light'} as Photo,...await gallery()
  }
  const db = publicDb()
  const [settingsRow,categoryRows,heroRows,first] = await Promise.all([
    db.from('settings').select('*').single().throwOnError(),
    db.from('categories').select('*').order('sort_order').order('id').returns<Category[]>().throwOnError(),
    db.from('photos').select(fields).eq('is_hero',true).eq('published',true)
      .order('sort_order').order('id').limit(10).returns<Photo[]>().throwOnError(),
    gallery()
  ])
  const settings = settingsSchema.parse(settingsRow.data)
  const bio = settings.about.photo ? (await db.from('photos').select(fields)
    .eq('id',settings.about.photo).maybeSingle<Photo>().throwOnError()).data : null
  return {settings,categories:categoryRows.data,bio,
    heroes:heroRows.data.length ? heroRows.data : first.photos.slice(0,1), ...first}
}
export const getSite = unstable_cache(readSite,['studio'],{tags:['studio'],revalidate:3600})
