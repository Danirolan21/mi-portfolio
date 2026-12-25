import type { Kind } from '@/content/career'

/** Clases completas: Tailwind solo genera las que encuentra escritas. */
export const kindColor: Record<Kind, string> = {
  work: 'bg-work',
  study: 'bg-study',
  cert: 'bg-cert',
  project: 'bg-project',
}
