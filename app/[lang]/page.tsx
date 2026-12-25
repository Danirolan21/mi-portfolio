import { notFound } from 'next/navigation'
import { About } from '@/components/about'
import { Career } from '@/components/career'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Stack } from '@/components/stack'
import { StructuredData } from '@/components/structured-data'
import { getDictionary } from '@/content/dictionary'
import { isLocale } from '@/lib/i18n'

// La página es estática, pero la línea de "hoy" avanza: se rehace una vez al día.
export const revalidate = 86400

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dictionary = getDictionary(lang)
  const now = new Date()

  return (
    <>
      <StructuredData locale={lang} dictionary={dictionary} />
      <SiteHeader locale={lang} dictionary={dictionary} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero locale={lang} dictionary={dictionary} now={now} />
        <Projects dictionary={dictionary} />
        <Career dictionary={dictionary} now={now} />
        <Stack dictionary={dictionary} />
        <About dictionary={dictionary} />
      </main>
      <Contact locale={lang} dictionary={dictionary} now={now} />
    </>
  )
}
