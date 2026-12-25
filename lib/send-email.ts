import 'server-only'
import type { ContactMessage } from './contact'
import { takeSlot } from './daily-slots'
import type { Locale } from './i18n'
import { EMAIL } from './site'

const triedSlots = new Set<string>()

/**
 * Envía con la API de Resend. Con `fetch` basta, así que no hace falta su SDK.
 * Mientras el dominio no esté verificado allí, el remitente de pruebas solo
 * puede escribir al correo con el que se abrió la cuenta.
 *
 * Cada mensaje ocupa uno de los huecos del día: si un bot se salta la trampa,
 * agota los de esta web y no el cupo de toda la cuenta.
 */
export async function sendEmail(
  { name, email, message }: ContactMessage,
  locale: Locale,
): Promise<void> {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('Falta RESEND_API_KEY')

  const body = JSON.stringify({
    from: process.env.CONTACT_FROM || 'danirolan.com <onboarding@resend.dev>',
    to: process.env.CONTACT_TO || EMAIL,
    reply_to: email,
    subject: `Mensaje de ${name.replace(/\s+/g, ' ')} en danirolan.com (${locale})`,
    text: `${message}\n\n${name}\n${email}`,
  })
  const signal = AbortSignal.timeout(8000)

  let slot: string | undefined
  while ((slot = takeSlot(triedSlots, new Date()))) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': slot,
      },
      body,
      signal,
    })
    if (response.ok) return
    // 409: otro mensaje ya ocupa ese hueco.
    if (response.status !== 409) throw new Error(`Resend respondió ${response.status}`)
  }
  throw new Error('No quedan huecos libres para enviar hoy')
}
