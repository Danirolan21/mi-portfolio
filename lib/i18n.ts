export const locales = ['es', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'es'

/** Ruta pública de cada idioma. El español vive en la raíz (ver next.config.ts). */
export const localePath: Record<Locale, string> = { es: '/', en: '/en' }

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
