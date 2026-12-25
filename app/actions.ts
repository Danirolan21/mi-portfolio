'use server'

import { type ContactField, type ContactMessage, invalidFields, readMessage } from '@/lib/contact'
import { defaultLocale, isLocale } from '@/lib/i18n'
import { sendEmail } from '@/lib/send-email'

export type ContactState =
  | { status: 'idle' | 'sent' }
  | { status: 'invalid'; fields: ContactField[]; values: ContactMessage }
  | { status: 'failed'; values: ContactMessage }

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  // Ha picado en la trampa: se le dice que sí y no se envía nada.
  if (form.get('subject')) return { status: 'sent' }

  const values = readMessage(form)
  const fields = invalidFields(values)
  if (fields.length > 0) return { status: 'invalid', fields, values }

  const locale = String(form.get('locale'))
  try {
    await sendEmail(values, isLocale(locale) ? locale : defaultLocale)
    return { status: 'sent' }
  } catch (error) {
    console.error('No se pudo enviar el mensaje de contacto:', error)
    return { status: 'failed', values }
  }
}
