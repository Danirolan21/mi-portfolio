import { career, rows } from '@/content/career'
import type { Dictionary } from '@/content/dictionary'
import { placeSpans } from '@/lib/place-spans'
import { labelledYears, position, toDecimalYear } from '@/lib/timeline'
import { CareerTracks } from './career-tracks'

export function Career({
  dictionary: { career: text, sections },
  now,
}: {
  dictionary: Dictionary
  now: Date
}) {
  const entries = career.map(({ id, kind, row, spans, label, stack, credential }) => ({
    id,
    kind,
    row,
    label,
    credential,
    stack: stack?.join(', '),
    clips: placeSpans(spans, now),
    ...text.entries[id],
  }))

  return (
    <section id={sections.career.id} className="shell flex flex-col gap-10 py-section">
      <div className="grid items-end gap-x-16 gap-y-5 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <h2 className="heading">{text.title}</h2>
        <p className="text-pretty text-muted">
          {text.intro} <span className="hidden wide:inline">{text.hint}</span>
        </p>
      </div>
      <CareerTracks
        entries={entries}
        rowNames={rows.map((track, i) => (track === rows[i - 1] ? null : text.tracks[track]))}
        years={labelledYears.map((year) => ({ year, left: position(year) }))}
        today={position(toDecimalYear(now))}
        kinds={text.kinds}
        pickerLabel={text.pickerLabel}
        verifyLabel={text.verify}
      />
    </section>
  )
}
