export const THEME_KEY = 'theme'

export type Theme = 'light' | 'dark'

/**
 * Se ejecuta en el <head>, antes de pintar, para que no haya destello. Usa la
 * elección guardada y, si no hay, la del sistema, también cuando esta cambia.
 */
export const themeScript = `(() => {
  const root = document.documentElement
  const system = matchMedia('(prefers-color-scheme: dark)')
  const saved = () => { try { return localStorage.getItem('${THEME_KEY}') } catch { return null } }
  const apply = () => {
    const theme = saved()
    root.dataset.theme = theme === 'light' || theme === 'dark' ? theme : system.matches ? 'dark' : 'light'
  }
  apply()
  system.addEventListener('change', apply)
})()`
