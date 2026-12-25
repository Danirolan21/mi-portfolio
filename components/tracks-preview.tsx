import { career, rows } from '@/content/career'
import { placeSpans } from '@/lib/place-spans'
import { kindColor } from './kind-color'

/** La trayectoria en miniatura, a todo el ancho. Es un enlace a la sección. */
export function TracksPreview({ href, label, now }: { href: string; label: string; now: Date }) {
  return (
    <a href={href} aria-label={label} className="block overflow-hidden pb-7 -outline-offset-3">
      {rows.map((_, row) => (
        <span key={row} className="relative mb-1 block h-3.5">
          {career
            .filter((entry) => entry.row === row)
            .flatMap((entry) =>
              placeSpans(entry.spans, now).map(({ start, width }) => (
                <span
                  key={`${entry.id}-${start}`}
                  className={`absolute inset-y-0 rounded-[2px] ${kindColor[entry.kind]}`}
                  style={{ left: `${start}%`, width: `${width}%` }}
                />
              )),
            )}
        </span>
      ))}
    </a>
  )
}
