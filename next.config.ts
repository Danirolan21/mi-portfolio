import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // El layout raíz vive en app/[lang], así que el 404 necesita su propia página.
    globalNotFound: true,
  },
  // El español se sirve en "/" y el inglés en "/en". Por dentro son la misma ruta, app/[lang].
  async rewrites() {
    return [{ source: '/', destination: '/es' }]
  },
  async redirects() {
    return [{ source: '/es', destination: '/', permanent: true }]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
