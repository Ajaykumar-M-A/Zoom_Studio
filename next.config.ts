import type { NextConfig } from 'next'

const config: NextConfig = {
  compiler: { styledComponents: true },
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingIncludes: {
    '/preview/*/*': ['./preview/**/*.webp'],
    '/api/admin/*': ['./node_modules/@fontsource/cormorant-garamond/files/*-latin-500-italic.woff']
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Content-Security-Policy', value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'" }
      ]
    }]
  }
}
export default config
