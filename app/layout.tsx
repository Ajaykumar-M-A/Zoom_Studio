import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource-variable/manrope'
import { Registry } from '@/components/Registry'
import { site } from '@/lib/env'
import type { Metadata } from 'next'

const title = 'Zoom Studio — Wedding & Fashion Photography'
const description = 'Explore wedding stories, fashion editorials and portraits by Sachu at Zoom Studio.'
export const metadata:Metadata = {
  metadataBase:new URL(site),title,description,
  openGraph:{type:'website',url:site,title,description,siteName:'Zoom Studio'}
}
export default function Root({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Registry>{children}</Registry></body></html>
}
