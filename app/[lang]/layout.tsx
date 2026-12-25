import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import '../globals.css'
import { getDictionary } from '@/content/dictionary'
import { archivo } from '@/lib/fonts'
import { isLocale, localePath, locales } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'
import { themeScript } from '@/lib/theme'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e4e5ea' },
    { media: '(prefers-color-scheme: dark)', color: '#17181c' },
  ],
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const { meta } = getDictionary(lang)
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: meta.ogAlt }

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath[lang],
      languages: { ...localePath, 'x-default': localePath.es },
    },
    openGraph: {
      type: 'profile',
      siteName: 'danirolan.com',
      url: localePath[lang],
      title: meta.title,
      description: meta.description,
      locale: lang === 'es' ? 'es_ES' : 'en_GB',
      images: [image],
    },
    twitter: { card: 'summary_large_image', images: [image] },
  }
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[lang]'> & { children: ReactNode }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    // El script del tema cambia data-theme antes de que React hidrate.
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
