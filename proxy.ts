import { NextResponse,type NextRequest } from 'next/server'
import { cookieName,verify } from './lib/auth'

export async function proxy(request:NextRequest) {
  if(request.nextUrl.pathname==='/admin/login')return NextResponse.next()
  const token=request.cookies.get(cookieName)?.value
  if(await verify(token))return NextResponse.next()
  const response=NextResponse.redirect(new URL('/admin/login',request.url))
  response.cookies.delete(cookieName)
  return response
}
export const config={matcher:'/admin/:path*'}
