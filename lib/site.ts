import type { Locale } from './i18n'

/** Dominio canónico: el apex redirige a www en Vercel. */
export const SITE_URL = 'https://www.danirolan.com'

export const PREVIOUS_SITE_URL = 'https://v1.danirolan.com'

export const EMAIL = 'danielrodriguezlancha@gmail.com'
export const LINKEDIN_URL = 'https://linkedin.com/in/daniel-rodriguez-lancha'
export const GITHUB_URL = 'https://github.com/Danirolan21'

export const cvPath: Record<Locale, string> = { es: '/cv.pdf', en: '/cv-en.pdf' }
