import { z } from 'zod'

const label = z.string().trim().min(1).max(100)
const copy = z.string().trim().max(2000)
const link = z.union([z.url({protocol:/^https$/}), z.literal('')])
export const settingsSchema = z.object({
  hero: z.object({ title: label, tagline: label, signature: label }),
  about: z.object({ title: label, bio: copy, highlights: copy, photo: z.uuid().or(z.literal('')) }),
  services: z.array(z.object({ name: label, description: copy, price: label })).min(1).max(20),
  testimonials: z.array(z.object({ name: label, quote: copy.min(1) })).max(30),
  social: z.object({ instagram: link, facebook: link }),
  contact: z.object({
    email: z.email().or(z.literal('')), phone: z.string().max(32),
    whatsapp: z.string().regex(/^\d{7,15}$|^$/), location: label
  }),
  watermark: z.object({
    text: label, logo: z.string().regex(/^logos\/[a-f0-9-]+\.png$|^$/),
    position: z.enum(['bottom-right','center','tiled']),
    opacity: z.number().min(.05).max(1), size: z.number().min(.08).max(.6)
  })
})
export type Settings = z.infer<typeof settingsSchema>
export const photoSchema = z.object({
  title: label, caption: copy, alt_text: copy.min(1), category_id: z.uuid().nullable(),
  tags: z.array(label).max(40), featured: z.boolean(), is_hero: z.boolean(),
  published: z.boolean(), watermark_enabled: z.boolean()
})
export const messageSchema = z.object({
  name: label, email: z.email().max(254), message: copy.min(5), shoot_type: label,
  shoot_date: z.iso.date().or(z.literal('')).transform(d => d || null)
})
