import type { Dictionary } from '@/content/dictionary'
import { type Cell, columns, stack } from '@/content/stack'
import { kindColor } from './kind-color'

export function Stack({ dictionary: { stack: text, sections } }: { dictionary: Dictionary }) {
  const cellText = (cell: Cell) => ('word' in cell ? text.words[cell.word] : cell.text)

  /** En la lista no hay cabecera de columna, así que la etiqueta dice también dónde. */
  const tagText = (column: (typeof columns)[number], cell: Cell) => {
    if (column === 'training') return cellText(cell)
    if ('word' in cell && cell.word === 'yes') return text.columns[column]
    return `${text.columns[column]} · ${cellText(cell)}`
  }

  return (
    <section id={sections.stack.id} className="bg-panel py-section">
      <div className="shell flex flex-col gap-10">
        <h2 className="heading">{text.title}</h2>

        <table className="hidden w-full table-fixed border-separate border-spacing-0 text-left text-base wide:table">
          <colgroup>
            <col className="w-[17%]" />
            <col className="w-[12%]" />
            <col className="w-[11%]" />
            <col className="w-[14%]" />
            <col className="w-[11%]" />
            <col className="w-[11%]" />
            <col className="w-[11%]" />
            <col className="w-[13%]" />
          </colgroup>
          <thead className="align-bottom text-sm text-muted">
            <tr>
              <th scope="col" className="border-b border-line px-1.5 py-1.75 font-medium">
                {text.techHeader}
              </th>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="border-b border-line px-1.5 py-1.75 font-medium"
                >
                  {text.columns[column]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stack.map(({ id, cells }) => (
              <tr key={id}>
                <th scope="row" className="border-b border-line px-1.5 py-1.75 font-medium">
                  {text.tech[id]}
                </th>
                {columns.map((column) => {
                  const cell = cells[column]
                  return (
                    <td key={column} className="border-b border-line px-1.5 py-1.75">
                      {cell && (
                        <span
                          className={`flex h-7.5 items-center rounded-block px-2.5 text-sm font-semibold whitespace-nowrap text-on-block ${kindColor[cell.kind]}`}
                        >
                          {cellText(cell)}
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="border-b border-line wide:hidden">
          {stack.map(({ id, cells }) => (
            <div
              key={id}
              className="grid gap-x-8 gap-y-2.5 border-t border-line py-4 md:grid-cols-[14rem_minmax(0,1fr)]"
            >
              <dt className="font-semibold">{text.tech[id]}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {columns.map((column) => {
                    const cell = cells[column]
                    return (
                      cell && (
                        <li
                          key={column}
                          className={`rounded-block px-2.5 py-1 text-sm font-semibold text-on-block ${kindColor[cell.kind]}`}
                        >
                          {tagText(column, cell)}
                        </li>
                      )
                    )
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <p className="max-w-190 text-pretty text-muted">{text.also}</p>
      </div>
    </section>
  )
}
