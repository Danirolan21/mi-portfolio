import Image from 'next/image'
import photo from '@/assets/images/foto.jpg'
import type { Dictionary } from '@/content/dictionary'
import type { Locale } from '@/lib/i18n'
import { cvPath } from '@/lib/site'
import { ActionLink } from './action-link'
import { TracksPreview } from './tracks-preview'
import { WaveName } from './wave-name'

export function Hero({
  locale,
  dictionary: { hero, sections },
  now,
}: {
  locale: Locale
  dictionary: Dictionary
  now: Date
}) {
  return (
    <>
      <section
        id="top"
        className="shell scroll-mt-32 pt-[clamp(2.5rem,6vw,5.5rem)] pb-[clamp(3.5rem,7vw,6.5rem)]"
      >
        <div className="grid items-end gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1fr)_clamp(12rem,21vw,18.75rem)]">
          <WaveName lines={['Daniel', 'Rodríguez']} />
          <Image
            src={photo}
            alt={hero.photoAlt}
            preload
            fetchPriority="high"
            sizes="(min-width: 1429px) 300px, (min-width: 821px) 21vw, 260px"
            className="aspect-4/5 w-full max-w-65 rounded-block object-cover md:max-w-none"
          />
        </div>
        <div className="mt-11 grid items-end gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex max-w-170 flex-col gap-3.5">
            <p className="text-[clamp(1.375rem,2.3vw,1.875rem)] leading-tight font-semibold text-pretty">
              {hero.lead}
            </p>
            <p className="text-pretty text-muted">{hero.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionLink variant="solid" href={cvPath[locale]}>
              {hero.cv}
            </ActionLink>
            <ActionLink href={`#${sections.contact.id}`}>{hero.write}</ActionLink>
          </div>
        </div>
      </section>
      <TracksPreview href={`#${sections.career.id}`} label={hero.toCareer} now={now} />
    </>
  )
}
