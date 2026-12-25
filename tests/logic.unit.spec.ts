import { expect, test } from '@playwright/test'
import { invalidFields } from '../lib/contact'
import { DAILY_LIMIT, takeSlot } from '../lib/daily-slots'
import { from, OPEN_END, position, toDecimalYear, until } from '../lib/timeline'
import { type Advance, advanceAt, fitLine, idleWidths, MAX_WIDTH, MIN_WIDTH } from '../lib/wave'

test.describe('escala de la trayectoria', () => {
  test('va de 0 a 100 y siempre avanza', () => {
    expect(position(2020)).toBe(0)
    expect(position(OPEN_END)).toBe(100)
    let previous = -1
    for (let year = 2020; year <= OPEN_END; year += 0.1) {
      expect(position(year)).toBeGreaterThan(previous)
      previous = position(year)
    }
  })

  test('no se sale aunque la fecha quede fuera', () => {
    expect(position(1999)).toBe(0)
    expect(position(2040)).toBe(100)
  })

  test('el final de un mes es el principio del siguiente', () => {
    expect(until(2025, 8)).toBeCloseTo(from(2025, 9))
    expect(until(2025, 12)).toBe(from(2026, 1))
    expect(toDecimalYear(new Date('2026-01-01T00:00:00Z'))).toBe(2026)
  })
})

test.describe('onda del nombre', () => {
  const advances: Advance[] = [
    [0.5, 0.72, 0.9],
    [0.22, 0.3, 0.36],
    [0.7, 0.95, 1.2],
    [0.4, 0.58, 0.7],
  ]
  const length = (widths: number[]) =>
    widths.reduce((sum, width, i) => sum + advanceAt(advances[i], width), 0)

  test('la línea mide siempre lo mismo', () => {
    const total = length([94, 94, 94, 94])
    for (let phase = 0; phase < 7; phase += 0.25) {
      const widths = fitLine(idleWidths(4, 0, phase), advances, total)
      expect(length(widths)).toBeCloseTo(total, 2)
      expect(Math.min(...widths)).toBeGreaterThanOrEqual(MIN_WIDTH)
      expect(Math.max(...widths)).toBeLessThanOrEqual(MAX_WIDTH)
    }
  })
})

test('validación del formulario', () => {
  const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hola' }
  expect(invalidFields(valid)).toEqual([])
  expect(invalidFields({ ...valid, email: 'ada@example' })).toEqual(['email'])
  expect(invalidFields({ ...valid, message: 'a'.repeat(5001) })).toEqual(['message'])
  expect(invalidFields({ name: '', email: '', message: '' })).toEqual(['name', 'email', 'message'])
})

test.describe('tope diario de mensajes', () => {
  const now = new Date('2026-12-25T23:59:00Z')

  test('reparte cada hueco una vez y luego se niega', () => {
    const tried = new Set<string>()
    const slots = Array.from({ length: DAILY_LIMIT }, () => takeSlot(tried, now))
    expect(new Set(slots).size).toBe(DAILY_LIMIT)
    expect(slots).not.toContain(undefined)
    expect(takeSlot(tried, now)).toBeUndefined()
  })

  test('otro servidor reparte los mismos huecos, no otros nuevos', () => {
    const fill = () => {
      const tried = new Set<string>()
      while (takeSlot(tried, now));
      return [...tried].sort()
    }
    expect(fill()).toEqual(fill())
  })

  test('al día siguiente se renuevan', () => {
    const tried = new Set<string>()
    while (takeSlot(tried, now));
    expect(takeSlot(tried, new Date('2026-12-26T00:00:00Z'))).toBeDefined()
  })
})
