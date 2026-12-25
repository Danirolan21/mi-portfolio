/**
 * Escala de la trayectoria. No es lineal: los años recientes, con más bloques,
 * ocupan más ancho que los primeros. Los pesos suman 100.
 */
const YEAR_WEIGHTS: ReadonlyArray<readonly [year: number, weight: number]> = [
  [2020, 8],
  [2021, 4],
  [2022, 8],
  [2023, 12],
  [2024, 18],
  [2025, 20],
  [2026, 23],
  [2027, 7],
]

const FIRST_YEAR = YEAR_WEIGHTS[0][0]
const LAST_YEAR = YEAR_WEIGHTS[YEAR_WEIGHTS.length - 1][0]

/** Años con etiqueta. El último solo da aire a lo que sigue en curso. */
export const labelledYears = YEAR_WEIGHTS.slice(0, -1).map(([year]) => year)

/** Final de la escala, para lo que todavía no ha terminado. */
export const OPEN_END = LAST_YEAR + 1

/** Primer día de un mes (1 a 12) como año decimal. */
export function from(year: number, month: number): number {
  return year + (month - 1) / 12
}

/** Último día de un mes (1 a 12) como año decimal. */
export function until(year: number, month: number): number {
  return year + month / 12
}

export function toDecimalYear(date: Date): number {
  const year = date.getUTCFullYear()
  const start = Date.UTC(year, 0, 1)
  const end = Date.UTC(year + 1, 0, 1)
  return year + (date.getTime() - start) / (end - start)
}

/** Posición de un año decimal en la escala, de 0 a 100. */
export function position(decimalYear: number): number {
  const value = Math.min(Math.max(decimalYear, FIRST_YEAR), OPEN_END)
  let offset = 0
  for (const [year, weight] of YEAR_WEIGHTS) {
    if (value < year + 1) return offset + (value - year) * weight
    offset += weight
  }
  return offset
}
