import type { Dictionary, SectionId } from '@/content/dictionary'
import { type Locale, localePath } from '@/lib/i18n'
import { ThemeToggle } from './theme-toggle'

const order: readonly SectionId[] = ['projects', 'career', 'stack', 'about', 'contact']

export function SiteHeader({
  locale,
  dictionary: { nav, sections },
}: {
  locale: Locale
  dictionary: Dictionary
}) {
  const other: Locale = locale === 'es' ? 'en' : 'es'

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-20 -translate-y-24 rounded-block bg-ink px-4 py-3 text-bg focus:translate-y-0"
      >
        {nav.skip}
      </a>
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="shell flex flex-wrap items-center justify-between gap-x-7 text-base">
          <a href="#top" className="py-4 font-bold">
            danirolan.com
          </a>
          <nav
            aria-label={nav.label}
            className="order-last -mx-1 flex w-full justify-between gap-1 text-[clamp(0.75rem,3.85vw,0.9375rem)] whitespace-nowrap md:order-none md:mx-0 md:w-auto md:gap-5.5 md:text-base"
          >
            {order.map((id) => (
              <a
                key={id}
                href={`#${sections[id].id}`}
                className="px-1 py-3 hover:underline hover:decoration-2 md:px-0"
              >
                {sections[id].nav}
              </a>
            ))}
          </nav>
          <div className="-mr-3 flex gap-2">
            <ThemeToggle label={nav.themeLabel} toDark={nav.toDark} toLight={nav.toLight} />
            {/* Enlace normal: cambia el idioma de todo el documento, no solo del contenido. */}
            <a
              href={localePath[other]}
              hrefLang={other}
              lang={other}
              aria-label={`${nav.otherLocale}: ${nav.otherLocaleLabel}`}
              className="flex min-h-11 items-center px-3 hover:underline hover:decoration-2"
            >
              {nav.otherLocale}
            </a>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-0.5 reading-progress h-0.75 bg-work"
        />
      </header>
    </>
  )
}
