import type { Locale } from '@/lib/i18n'
import type { CareerId, Kind, TrackId } from './career'
import { en } from './en'
import { es } from './es'
import type { ColumnId, StackWord, TechId } from './stack'

export type SectionId = 'projects' | 'career' | 'stack' | 'about' | 'contact'

type Project = { name: string; lead: string; body: string }

export type CareerText = {
  /** Nombre dentro de las pistas, donde el sitio es justo. */
  short: string
  title: string
  place: string
  date: string
  text: string
}

export type ContactFormText = {
  name: string
  email: string
  message: string
  trap: string
  send: string
  sending: string
  sent: string
  /** Va seguido de la dirección de correo. */
  failed: string
  errors: { name: string; email: string; message: string }
}

/** Forma común de los textos: si a un idioma le falta algo, no compila. */
export type Dictionary = {
  meta: { title: string; description: string; jobTitle: string; ogAlt: string }
  nav: {
    label: string
    skip: string
    toDark: string
    toLight: string
    themeLabel: string
    otherLocale: string
    /** En el idioma de destino: lo lee quien lo necesita. */
    otherLocaleLabel: string
  }
  sections: Record<SectionId, { id: string; nav: string }>
  hero: {
    photoAlt: string
    lead: string
    body: string
    cv: string
    write: string
    toCareer: string
  }
  projects: {
    title: string
    demo: string
    code: string
    myVirtualAcademy: Project & { note: string; imageAlt: string }
    gigManager: Project & { imageAlt: string }
    ahorrosApp: Project
  }
  career: {
    title: string
    intro: string
    hint: string
    pickerLabel: string
    verify: string
    kinds: Record<Kind, string>
    tracks: Record<TrackId, string>
    entries: Record<CareerId, CareerText>
  }
  stack: {
    title: string
    techHeader: string
    also: string
    words: Record<StackWord, string>
    columns: Record<ColumnId, string>
    tech: Record<TechId, string>
  }
  about: {
    title: string
    lead: string
    body: string
    asides: ReadonlyArray<{ title: string; text: string }>
  }
  contact: { title: string; lead: string; previousSite: string; form: ContactFormText }
}

const dictionaries: Record<Locale, Dictionary> = { es, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
