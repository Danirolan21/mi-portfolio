export type ContactField = 'name' | 'email' | 'message'

export type ContactMessage = Record<ContactField, string>

export const contactLimits: Record<ContactField, number> = {
  name: 100,
  email: 254,
  message: 5000,
}

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function readMessage(form: FormData): ContactMessage {
  const read = (field: ContactField) => {
    const value = form.get(field)
    return typeof value === 'string' ? value.trim() : ''
  }
  return { name: read('name'), email: read('email'), message: read('message') }
}

/** Campos que no valen. La lista vacía significa que se puede enviar. */
export function invalidFields(message: ContactMessage): ContactField[] {
  return (Object.keys(contactLimits) as ContactField[]).filter((field) => {
    const value = message[field]
    if (!value || value.length > contactLimits[field]) return true
    return field === 'email' && !EMAIL_SHAPE.test(value)
  })
}
