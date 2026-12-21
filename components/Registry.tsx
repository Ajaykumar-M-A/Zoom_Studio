'use client'
import { useState,type ReactNode } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet,StyleSheetManager,ThemeProvider } from 'styled-components'
import { Global,theme } from './styles/Global'

export function Registry({children}:{children:ReactNode}){
  const [sheet] = useState(()=>new ServerStyleSheet())
  useServerInsertedHTML(()=>{
    const styles = sheet.getStyleElement()
    sheet.instance.clearTag()
    return <>{styles}</>
  })
  const body = <ThemeProvider theme={theme}><Global/>{children}</ThemeProvider>
  return typeof window==='undefined' ?
    <StyleSheetManager sheet={sheet.instance}>{body}</StyleSheetManager> : body
}
