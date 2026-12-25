'use client'

import { useEffect, useRef } from 'react'
import {
  type Advance,
  ADVANCE_STOPS,
  advanceAt,
  fitLine,
  idleWidths,
  pointerWidths,
  REST_WIDTH,
} from '@/lib/wave'

/** Tiempo que la onda sigue sola después de la última señal de actividad. */
const IDLE_MS = 5000
/** Tiempo que las letras siguen al puntero después de que se pare. */
const POINTER_MS = 2500
/** Radianes por milisegundo. */
const PHASE_SPEED = 1 / 1500
/** Inercia de las letras y de la frenada, en ms. */
const LETTER_LAG = 177
const BRAKE_LAG = 500
/** En reposo la onda es lenta: con unos 30 fotogramas por segundo sobra. */
const IDLE_FRAME_MS = 32

type Line = {
  letters: HTMLElement[]
  advances: Advance[]
  /** Posición de cada letra en el flujo, en em. */
  origins: number[]
  total: number
  widths: number[]
}

const wdth = (width: number) => `'wdth' ${width.toFixed(1)}`

/** Mide el avance de cada letra en tres anchuras y fija su caja. */
function measure(element: HTMLElement, index: number, fontSize: number): Line {
  const letters = [...element.children] as HTMLElement[]
  const samples = ADVANCE_STOPS.map((stop) => {
    for (const letter of letters) {
      letter.style.width = ''
      letter.style.fontVariationSettings = wdth(stop)
    }
    return letters.map((letter) => letter.getBoundingClientRect().width / fontSize)
  })
  const advances = letters.map((_, i): Advance => [samples[0][i], samples[1][i], samples[2][i]])
  const rest = advances.map((advance) => advanceAt(advance, REST_WIDTH))

  let total = 0
  const origins = rest.map((width) => {
    const origin = total
    total += width
    return origin
  })
  // La caja no cambia nunca: las letras se mueven con transform, sin recolocar nada.
  letters.forEach((letter, i) => {
    letter.style.width = `${rest[i]}em`
  })
  return { letters, advances, origins, total, widths: idleWidths(letters.length, index, 0) }
}

function paint(line: Line) {
  let x = 0
  line.letters.forEach((letter, i) => {
    letter.style.fontVariationSettings = wdth(line.widths[i])
    letter.style.transform = `translateX(${(x - line.origins[i]).toFixed(4)}em)`
    x += advanceAt(line.advances[i], line.widths[i])
  })
}

function startWave(heading: HTMLElement): () => void {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const elements = [...heading.children] as HTMLElement[]
  let fontSize = 0
  let lines: Line[] = []
  let box = { left: 0, top: 0, width: 0, height: 0 }

  let frame = 0
  let previous = 0
  let phase = 0
  let speed = 1
  let visible = false
  let lastActivity = performance.now()
  let pointer = { x: 0, y: 0, at: -Infinity }

  const locate = () => {
    const rect = heading.getBoundingClientRect()
    box = { left: rect.left, top: rect.top + scrollY, width: rect.width, height: rect.height }
    fontSize = parseFloat(getComputedStyle(heading).fontSize)
  }

  const pointerIsNear = (now: number) =>
    now - pointer.at < POINTER_MS &&
    pointer.y > box.top - 60 &&
    pointer.y < box.top + box.height + 60

  const step = (now: number) => {
    const near = pointerIsNear(now)
    const elapsed = now - previous
    if (!near && elapsed < IDLE_FRAME_MS - 4) {
      frame = requestAnimationFrame(step)
      return
    }
    previous = now
    const delta = Math.min(elapsed, 100)

    const active = now - lastActivity < IDLE_MS
    speed += ((active ? 1 : 0) - speed) * (1 - Math.exp(-delta / BRAKE_LAG))
    phase += delta * PHASE_SPEED * speed

    const follow = 1 - Math.exp(-delta / LETTER_LAG)
    let moving = 0
    lines.forEach((line, index) => {
      let shape: number[]
      if (near) {
        let x = 0
        const centers = line.widths.map((width, i) => {
          const advance = advanceAt(line.advances[i], width)
          x += advance
          return x - advance / 2
        })
        const reach = (box.width * 0.16) / fontSize
        shape = pointerWidths(centers, (pointer.x - box.left) / fontSize, reach)
      } else {
        shape = idleWidths(line.letters.length, index, phase)
      }
      const eased = line.widths.map((width, i) => width + (shape[i] - width) * follow)
      const next = fitLine(eased, line.advances, line.total)
      next.forEach((width, i) => (moving = Math.max(moving, Math.abs(width - line.widths[i]))))
      line.widths = next
      paint(line)
    })

    // Sin actividad y ya quieta, se deja de pedir fotogramas.
    frame = near || active || moving > 0.02 ? requestAnimationFrame(step) : 0
  }

  const update = () => {
    const run = visible && !document.hidden && !reducedMotion.matches && lines.length > 0
    if (run && !frame) {
      previous = performance.now()
      frame = requestAnimationFrame(step)
    } else if (!run && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }

  const onActivity = () => {
    lastActivity = performance.now()
    update()
  }
  const onPointer = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY + scrollY, at: performance.now() }
    onActivity()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) onActivity()
    else update()
  })
  const controller = new AbortController()
  const { signal } = controller

  document.fonts.ready.then(() => {
    if (signal.aborted) return
    locate()
    lines = elements.map((element, index) => measure(element, index, fontSize))
    for (const line of lines) {
      line.widths = fitLine(line.widths, line.advances, line.total)
      paint(line)
    }
    observer.observe(heading)
    addEventListener('pointermove', onPointer, { passive: true, signal })
    addEventListener('scroll', onActivity, { passive: true, signal })
    addEventListener('resize', locate, { passive: true, signal })
    document.addEventListener('visibilitychange', update, { signal })
    reducedMotion.addEventListener('change', update, { signal })
  })

  return () => {
    controller.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}

/** El nombre de la portada: las letras se ensanchan y estrechan como una onda. */
export function WaveName({ lines }: { lines: readonly string[] }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => (ref.current ? startWave(ref.current) : undefined), [])

  return (
    <h1
      ref={ref}
      aria-label={lines.join(' ')}
      className="text-name leading-[0.88] font-extrabold tracking-[-0.035em] whitespace-nowrap"
    >
      {lines.map((line, index) => {
        const widths = idleWidths(line.length, index, 0)
        return (
          <span key={line} aria-hidden className="block">
            {[...line].map((letter, i) => (
              <span
                key={i}
                className="inline-block"
                style={{ fontVariationSettings: wdth(widths[i]) }}
              >
                {letter}
              </span>
            ))}
          </span>
        )
      })}
    </h1>
  )
}
