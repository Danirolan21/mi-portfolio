/**
 * Matemática de la onda del nombre, sin DOM: qué anchura (eje wdth de Archivo)
 * le toca a cada letra y cómo se reparte para que la línea mida siempre lo mismo.
 */
export const MIN_WIDTH = 64
export const MAX_WIDTH = 125
export const REST_WIDTH = 94

const SWING = 22

/** Avance de una letra, en em, medido en tres puntos del eje. */
export type Advance = readonly [narrow: number, normal: number, wide: number]

export const ADVANCE_STOPS = [62, 100, 125] as const

function clamp(width: number): number {
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width))
}

/** Convierte una forma cualquiera en anchuras centradas en REST_WIDTH. */
function toWidths(shape: number[]): number[] {
  const mean = shape.reduce((sum, value) => sum + value, 0) / shape.length
  return shape.map((value) => clamp(REST_WIDTH + (value - mean) * SWING))
}

/** Onda en reposo. Con phase = 0 es también lo que pinta el servidor. */
export function idleWidths(letters: number, line: number, phase: number): number[] {
  return toWidths(
    Array.from({ length: letters }, (_, i) => Math.sin(phase + i * 0.85 + line * 2.1)),
  )
}

/** Las letras cercanas al puntero se ensanchan. `reach` es el alcance, en em. */
export function pointerWidths(centers: number[], pointer: number, reach: number): number[] {
  return toWidths(centers.map((center) => 2.4 * Math.exp(-(((center - pointer) / reach) ** 2))))
}

export function advanceAt([narrow, normal, wide]: Advance, width: number): number {
  const [low, mid, high] = ADVANCE_STOPS
  return width <= mid
    ? narrow + ((width - low) / (mid - low)) * (normal - narrow)
    : normal + ((width - mid) / (high - mid)) * (wide - normal)
}

/**
 * Suma a todas las letras la misma corrección hasta que la línea mide `total`.
 * Igualar la media de anchuras no basta: una "m" crece más que una "i".
 */
export function fitLine(widths: number[], advances: Advance[], total: number): number[] {
  let low = MIN_WIDTH - MAX_WIDTH
  let high = MAX_WIDTH - MIN_WIDTH
  for (let step = 0; step < 14; step++) {
    const shift = (low + high) / 2
    const length = widths.reduce(
      (sum, width, i) => sum + advanceAt(advances[i], clamp(width + shift)),
      0,
    )
    if (length < total) low = shift
    else high = shift
  }
  return widths.map((width) => clamp(width + (low + high) / 2))
}
