import type { MetadataRoute } from 'next'
import { localePath, locales } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).href
  const languages = { es: url(localePath.es), en: url(localePath.en) }
  return locales.map((locale) => ({ url: languages[locale], alternates: { languages } }))
}
