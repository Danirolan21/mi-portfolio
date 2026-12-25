/**
 * Genera las imágenes que salen al compartir la web (public/og-es.png y og-en.png)
 * fotografiando la portada real. Con la web compilada:
 *
 *   pnpm start        en una terminal
 *   pnpm og           en otra
 */
import { chromium } from '@playwright/test'

const base = process.env.BASE_URL ?? 'http://localhost:3000'
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })

for (const [lang, path] of [
  ['es', '/'],
  ['en', '/en'],
]) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content: `
      header, footer, main > section:not(#top),
      #top > div:last-child > div:last-child,
      #top > div:last-child p + p { display: none !important }
      #top { padding: 44px 64px 0 !important }
      #top > div:first-child { grid-template-columns: minmax(0, 1fr) 240px !important }
      #top h1 { font-size: 150px !important }
      #top > div:last-child { display: block !important; margin-top: 28px !important }
      #top > div:last-child > div { max-width: 860px !important }
      #top > div:last-child p { font-size: 30px !important }
      #top + a { position: absolute; inset: auto 0 0; padding-bottom: 16px !important }
    `,
  })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `public/og-${lang}.png` })
  await page.close()
}

await browser.close()
