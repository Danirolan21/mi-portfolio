import type { Metadata } from 'next'
import './globals.css'
import { ActionLink } from '@/components/action-link'
import { archivo } from '@/lib/fonts'
import { localePath } from '@/lib/i18n'
import { themeScript } from '@/lib/theme'

export const metadata: Metadata = {
  title: '404 · danirolan.com',
}

/** Fuera de app/[lang] no se sabe el idioma, así que habla los dos. */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <main className="shell flex min-h-svh flex-col items-start justify-center gap-10 py-section">
          <h1 className="heading text-shout">404</h1>
          <div className="flex flex-col items-start gap-4">
            <p className="text-xl">Aquí no suena nada: esta página no existe.</p>
            <ActionLink variant="solid" href={localePath.es}>
              Volver al inicio
            </ActionLink>
          </div>
          <div lang="en" className="flex flex-col items-start gap-4">
            <p className="text-xl">Nothing playing here: this page doesn’t exist.</p>
            <ActionLink href={localePath.en}>Back to the start</ActionLink>
          </div>
        </main>
      </body>
    </html>
  )
}
