import type { Dictionary } from '@/content/dictionary'
import type { Locale } from '@/lib/i18n'
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from '@/lib/site'

/** Ficha schema.org para buscadores. Solo datos que ya están en la página. */
export function StructuredData({
  locale,
  dictionary: { meta },
}: {
  locale: Locale
  dictionary: Dictionary
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      name: 'Daniel Rodríguez Lancha',
      jobTitle: meta.jobTitle,
      url: SITE_URL,
      address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
      sameAs: [LINKEDIN_URL, GITHUB_URL],
    },
  }
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
