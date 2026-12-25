import 'server-only'
import type { ContactMessage } from './contact'
import type { Locale } from './i18n'
import { EMAIL } from './site'

/**
 * Envía con la API de Resend. Es una sola petición, así que no hace falta su SDK.
 * Mientras el dominio no esté verificado allí, el remitente de pruebas solo
 * puede escribir al correo con el que se abrió la cuenta.
 */
export async function sendEmail(
  { name, email, message }: ContactMessage,
  locale: Locale,
): Promise<void> {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('Falta RESEND_API_KEY')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'danirolan.com <onboarding@resend.dev>',
      to: process.env.CONTACT_TO || EMAIL,
      reply_to: email,
      subject: `Mensaje de ${name.replace(/\s+/g, ' ')} en danirolan.com (${locale})`,
      text: `${message}\n\n${name}\n${email}`,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Resend respondió ${response.status}`)
}
