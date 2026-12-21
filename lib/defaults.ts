import type { Settings } from './schema'

export const names = ['Weddings','Pre-Wedding','Fashion','Editorial']
export const defaults: Settings = {
  hero: {
    title: 'Zoom Studio', signature: 'Signature by Sachu',
    tagline: 'Timeless wedding & fashion photography'
  },
  about: {
    title: 'Behind the lens', photo: '',
    bio: 'I’m Sachu, the photographer behind Zoom Studio. I look for the little gestures that tell a story. A glance across a crowded room. A hand adjusting a fold of silk. A smile just before the shutter clicks.',
    highlights: 'I work with couples, models and designers on weddings, personal portraits and fashion campaigns.'
  },
  services: [
    {name:'Wedding', description:'From the first preparations to the final dance, a full day of photographs.', price:'From ₹45,000'},
    {name:'Pre-Wedding', description:'A relaxed session for two, somewhere that means something to you.', price:'From ₹15,000'},
    {name:'Fashion Shoot', description:'Creative direction and considered portraits for your book or campaign.', price:'From ₹20,000'},
    {name:'Event', description:'Candid coverage of the people and details that made the occasion yours.', price:'From ₹12,000'}
  ],
  testimonials: [
    { name:'Anya & Arun', quote:'We barely noticed the camera. Somehow Sachu caught every look we shared across the room.' },
    { name:'Mira', quote:'The light, the movement, even the texture of each fabric came through beautifully.' },
    { name:'Neha & Dev', quote:'Our favourite photograph is of our parents laughing together. We never saw that moment until we opened the gallery.' }
  ],
  contact: {email:'hello@example.com', phone:'', whatsapp:'', location:'Kerala, India'},
  social: {instagram:'',facebook:''},
  watermark: {text:'Signature by Sachu', position:'bottom-right', opacity:.76, size:.19, logo:''}
}
