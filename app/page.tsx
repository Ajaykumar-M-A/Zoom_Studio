import { getSite } from '@/lib/site'
import { source } from '@/lib/models'
import { site } from '@/lib/env'
import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import Gallery from '@/components/Gallery'
import Story from '@/components/Story'
import Motion from '@/components/Motion'

export const revalidate = 3600
export async function generateMetadata(){
  const {heroes,settings:{hero}}=await getSite()
  const title=hero.title+' — '+hero.tagline
  const images=heroes.length?[{url:source(heroes[0],2000),alt:heroes[0].alt_text}]:[]
  return {title,alternates:{canonical:site},openGraph:{
    type:'website',title,description:hero.tagline,url:site,siteName:hero.title,images
  }}
}
export default async function Home(){
  const {settings,photos,heroes,more,categories,bio}=await getSite()
  return <>
    <Nav/>
    <main>
      <Hero heroes={heroes} copy={settings.hero}/>
      <Gallery photos={photos} more={more} categories={categories}/>
    </main>
    <Story s={settings} bio={bio}/>
    <Motion/>
  </>
}
