'use client'

import { type Theme, THEME_KEY } from '@/lib/theme'

/**
 * El tema vive en <html data-theme>, no en React: así el botón no necesita
 * saberlo al hidratar y es el CSS quien enseña el texto que toca.
 */
export function ThemeToggle({
  label,
  toDark,
  toLight,
}: {
  label: string
  toDark: string
  toLight: string
}) {
  function toggle() {
    const root = document.documentElement
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Sin almacenamiento, el cambio dura lo que dure la visita.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="min-h-11 px-3 hover:underline hover:decoration-2 no-script:hidden"
    >
      <span className="sr-only">{label} </span>
      <span className="dark:hidden">{toDark}</span>
      <span className="hidden dark:inline">{toLight}</span>
    </button>
  )
}
