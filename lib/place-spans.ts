import type { CareerEntry } from '@/content/career'
import { position, toDecimalYear } from './timeline'

const round = (value: number) => Math.round(value * 100) / 100

/** De fechas a porcentajes de la escala. `today` se resuelve con `now`. */
export function placeSpans(spans: CareerEntry['spans'], now: Date) {
  return spans.map(([from, to]) => {
    const start = position(from)
    const end = position(to === 'today' ? toDecimalYear(now) : to)
    return { start: round(start), width: round(end - start), end: round(end) }
  })
}
