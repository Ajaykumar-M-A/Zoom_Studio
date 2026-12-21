export type Category = { id: string, name: string, slug: string, sort_order: number }
export type Photo = {
  id: string
  title: string
  caption: string
  alt_text: string
  category_id: string | null
  tags: string[]
  public_path: string
  width: number
  height: number
  blur_data_url: string
  sort_order: number
  featured: boolean
  is_hero: boolean
  published: boolean
  watermark_enabled: boolean
}
export type AdminPhoto = Photo & { master_path: string | null }
export type Message = {
  id: string, name: string, email: string, shoot_date: string | null,
  shoot_type: string, message: string, is_read: boolean, created_at: string
}
export const widths = [480,960,2000]
export const maxBytes = 30 * 1024 * 1024
export const pageSize = 12
export const formats = ['image/jpeg','image/png','image/webp']
export const fields = 'id,title,caption,alt_text,category_id,tags,public_path,width,height,' +
  'blur_data_url,sort_order,featured,is_hero,published,watermark_enabled'
export function source(photo: Photo, width = 960) {
  const base = photo.public_path.startsWith('/') ? '' :
    process.env.NEXT_PUBLIC_SUPABASE_URL + '/storage/v1/object/public/public-photos/'
  return base + photo.public_path + '/' + width + '.webp'
}
