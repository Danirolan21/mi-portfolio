/** Mensajes que la web puede enviar al día. La cuenta de Resend admite 100 y la comparte otra app. */
export const DAILY_LIMIT = 20

/**
 * Reserva al azar uno de los huecos del día que este servidor aún no ha probado.
 *
 * El hueco se usa como clave de envío. Resend acepta cada clave una sola vez en
 * 24 horas, así que hace de contador común a todos los servidores sin montar una
 * base de datos. `tried` evita volver a preguntar por huecos ya gastados: el
 * límite de peticiones por segundo también es de toda la cuenta.
 */
export function takeSlot(
  tried: Set<string>,
  now: Date,
  random: () => number = Math.random,
): string | undefined {
  const day = now.toISOString().slice(0, 10)
  const free = Array.from(
    { length: DAILY_LIMIT },
    (_, slot) => `danirolan.com/${day}/${slot}`,
  ).filter((key) => !tried.has(key))
  const slot = free[Math.floor(random() * free.length)]
  if (slot) tried.add(slot)
  return slot
}
