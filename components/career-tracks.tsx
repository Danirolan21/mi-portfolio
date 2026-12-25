'use client'

import { useState } from 'react'
import type { CareerEntry, CareerId, Kind } from '@/content/career'
import type { CareerText } from '@/content/dictionary'
import { kindColor } from './kind-color'

type Entry = CareerText &
  Pick<CareerEntry, 'id' | 'kind' | 'row' | 'label' | 'credential'> & {
    stack?: string
    clips: ReadonlyArray<{ start: number; width: number; end: number }>
  }

const kindOrder: readonly Kind[] = ['work', 'study', 'cert', 'project']

/**
 * La trayectoria es una sola lista agrupada por tipo. En pantallas anchas las
 * pistas eligen qué elemento de esa lista se ve; en el resto se lee entera.
 */
export function CareerTracks({
  entries,
  rowNames,
  years,
  today,
  kinds,
  pickerLabel,
  verifyLabel,
}: {
  entries: readonly Entry[]
  rowNames: ReadonlyArray<string | null>
  years: ReadonlyArray<{ year: number; left: number }>
  today: number
  kinds: Record<Kind, string>
  pickerLabel: string
  verifyLabel: string
}) {
  const [selected, setSelected] = useState<CareerId>('netcheck')
  const selectedKind = entries.find((entry) => entry.id === selected)?.kind

  return (
    <div className="flex flex-col gap-8">
      <div
        role="radiogroup"
        aria-label={pickerLabel}
        className="hidden grid-cols-[8.25rem_minmax(0,1fr)] rounded-block border border-line bg-panel wide:grid no-script:hidden"
      >
        <div aria-hidden className="border-r border-line pt-9 text-[0.9375rem] font-semibold">
          {rowNames.map((name, row) => (
            <div key={row} className="flex h-13.5 items-center border-t border-line pl-4">
              {name}
            </div>
          ))}
        </div>
        <div className="relative pt-9">
          {years.map(({ year, left }) => (
            <div
              key={year}
              aria-hidden
              className="absolute inset-y-0 border-l border-line pt-1.75 pl-[clamp(0.25rem,1.6vw-0.9rem,0.5rem)] text-[clamp(0.75rem,1vw,0.875rem)] text-muted first:border-l-0"
              style={{ left: `${left}%` }}
            >
              {year}
            </div>
          ))}
          {rowNames.map((_, row) => (
            <div key={row} className="relative h-13.5 border-t border-line">
              {entries
                .filter((entry) => entry.row === row)
                .map((entry) => (
                  <Clips
                    key={entry.id}
                    entry={entry}
                    checked={entry.id === selected}
                    onSelect={() => setSelected(entry.id)}
                  />
                ))}
            </div>
          ))}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-ink"
            style={{ left: `${today}%` }}
          />
        </div>
      </div>

      <div aria-live="polite" className="flex flex-col gap-12 wide:block wide:min-h-37.5">
        {kindOrder.map((kind) => (
          <div key={kind}>
            <h3
              className={`mb-4 flex items-center gap-3 text-base font-semibold no-script:not-sr-only no-script:flex ${selectedKind === kind ? 'wide:sr-only' : 'wide:hidden'}`}
            >
              <span aria-hidden className={`size-3.5 rounded-block ${kindColor[kind]}`} />
              {kinds[kind]}
            </h3>
            {entries
              .filter((entry) => entry.kind === kind)
              .map((entry) => (
                <Detail
                  key={entry.id}
                  entry={entry}
                  selected={entry.id === selected}
                  verifyLabel={verifyLabel}
                />
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Un botón de opción nativo por elemento: una sola parada de tabulador y las
 * flechas para moverse. Cada bloque es una etiqueta suya, y puede haber varios.
 */
function Clips({
  entry: { id, kind, label, short, title, place, clips },
  checked,
  onSelect,
}: {
  entry: Entry
  checked: boolean
  onSelect: () => void
}) {
  const inputId = `track-${id}`
  const outside =
    'absolute top-1/2 -translate-y-1/2 bg-panel px-1 text-[clamp(0.75rem,1vw,0.875rem)] font-semibold'

  return (
    <div className="contents">
      <input
        id={inputId}
        type="radio"
        name="career"
        value={id}
        checked={checked}
        onChange={onSelect}
        aria-label={`${title}, ${place}`}
        className="peer sr-only"
        style={{ left: `${clips[0].start}%` }}
      />
      {clips.map(({ start, width, end }) => (
        <label
          key={start}
          htmlFor={inputId}
          className="group contents cursor-pointer whitespace-nowrap peer-checked:[--gap:var(--panel)] peer-checked:[--ring:var(--ink)] peer-focus-visible:[--focus:var(--ink)]"
        >
          <span
            className={`absolute inset-y-1.25 flex cursor-pointer items-center overflow-hidden rounded-block px-[clamp(0.3rem,1.6vw-0.85rem,0.625rem)] text-[clamp(0.75rem,1vw,0.875rem)] font-semibold text-on-block shadow-[0_0_0_3px_var(--gap,transparent),0_0_0_6px_var(--ring,transparent)] outline-3 outline-offset-8 outline-[var(--focus,transparent)] ${kindColor[kind]}`}
            style={{ left: `${start}%`, width: `${width}%` }}
          >
            {label ? null : short}
          </span>
          {label === 'after' && (
            <span className={`${outside} ml-1.5 cursor-pointer`} style={{ left: `${end}%` }}>
              {short}
            </span>
          )}
          {label === 'before' && (
            <span
              className={`${outside} mr-1.5 cursor-pointer`}
              style={{ right: `${100 - start}%` }}
            >
              {short}
            </span>
          )}
        </label>
      ))}
    </div>
  )
}

function Detail({
  entry: { kind, title, place, date, text, stack, credential },
  selected,
  verifyLabel,
}: {
  entry: Entry
  selected: boolean
  verifyLabel: string
}) {
  return (
    <article
      className={`grid grid-cols-[0.875rem_minmax(0,1fr)] gap-x-4 border-t border-line py-4.5 text-base wide:border-0 wide:p-0 wide:text-[1.125rem] ${selected ? '' : 'wide:hidden no-script:grid'}`}
    >
      <div aria-hidden className={`rounded-block wide:hidden ${kindColor[kind]}`} />
      <div className="grid gap-x-16 gap-y-1 wide:col-span-2 wide:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="flex flex-col gap-1 wide:gap-1.5">
          <h4 className="text-[1.3125rem] leading-tight font-bold text-balance wide:text-3xl wide:leading-[1.1]">
            {title}
          </h4>
          <p className="font-semibold">{place}</p>
          <p className="text-muted">{date}</p>
        </div>
        {/* Los proyectos ya se cuentan enteros más arriba: en la lista basta la ficha. */}
        <div
          className={`flex-col gap-2 pt-1 wide:flex wide:gap-2.5 wide:pt-0 ${kind === 'project' ? 'hidden' : 'flex'}`}
        >
          <p className="text-pretty">{text}</p>
          {stack && <p className="font-semibold">{stack}</p>}
          {credential && (
            <a href={credential} className="self-start py-1 font-semibold underline">
              {verifyLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
