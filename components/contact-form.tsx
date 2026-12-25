'use client'

import {
  type ComponentProps,
  type SubmitEvent,
  useActionState,
  useState,
  useTransition,
} from 'react'
import { type ContactState, sendMessage } from '@/app/actions'
import type { ContactFormText } from '@/content/dictionary'
import { type ContactField, contactLimits, readMessage } from '@/lib/contact'
import type { Locale } from '@/lib/i18n'
import { EMAIL } from '@/lib/site'

const initialState: ContactState = { status: 'idle' }

const control =
  'w-full rounded-block border border-inverse-muted bg-transparent px-3.5 py-3 text-[1.0625rem] aria-invalid:border-2 aria-invalid:border-current'

export function ContactForm({ locale, text }: { locale: Locale; text: ContactFormText }) {
  // Sin JavaScript, el navegador envía el formulario y la respuesta llega con la página.
  const [pageState, formAction] = useActionState(sendMessage, initialState)
  const values = 'values' in pageState ? pageState.values : undefined
  const [reply, setReply] = useState<ContactState>()
  const [pending, startTransition] = useTransition()
  const state = reply ?? pageState
  const invalid = state.status === 'invalid' ? state.fields : []

  // Con JavaScript se envía a mano: si la petición no llega, React cambiaría toda la
  // página por un error y se perdería lo escrito.
  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    startTransition(async () => {
      const next = await sendMessage(state, data).catch((): ContactState => ({
        status: 'failed',
        values: readMessage(data),
      }))
      if (next.status === 'sent') form.reset()
      setReply(next)
    })
  }

  const field = (name: ContactField) => {
    const hasError = invalid.includes(name)
    return {
      props: {
        name,
        required: true,
        maxLength: contactLimits[name],
        defaultValue: values?.[name],
        'aria-invalid': hasError || undefined,
        'aria-describedby': hasError ? `${name}-error` : undefined,
      },
      error: hasError && (
        <span id={`${name}-error`} className="font-semibold">
          {text.errors[name]}
        </span>
      ),
    }
  }
  const name = field('name')
  const email = field('email')
  const message = field('message')

  return (
    <form action={formAction} onSubmit={onSubmit} className="flex flex-col gap-4.5">
      <input type="hidden" name="locale" value={locale} />
      <Label text={text.name} error={name.error}>
        <input {...name.props} type="text" autoComplete="name" className={control} />
      </Label>
      <Label text={text.email} error={email.error}>
        <input {...email.props} type="email" autoComplete="email" className={control} />
      </Label>
      <Label text={text.message} error={message.error}>
        <textarea {...message.props} rows={5} className={`${control} resize-y`} />
      </Label>
      {/* Trampa: una persona no la ve; muchos bots rellenan todo lo que encuentran. */}
      <div aria-hidden className="absolute -left-[999rem]">
        <label>
          {text.trap}
          <input type="text" name="subject" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="min-h-12.5 self-start rounded-block bg-work px-6.5 font-bold text-on-block hover:underline hover:decoration-2 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? text.sending : text.send}
      </button>
      <p role="status" className="font-semibold text-pretty">
        {state.status === 'sent' && text.sent}
        {state.status === 'failed' && (
          <>
            {text.failed}{' '}
            <a href={`mailto:${EMAIL}`} className="underline">
              {EMAIL}
            </a>
          </>
        )}
      </p>
    </form>
  )
}

function Label({
  text,
  error,
  children,
}: Pick<ComponentProps<'label'>, 'children'> & { text: string; error: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 text-[0.9375rem]">
      <label className="flex flex-col gap-1.5">
        {text}
        {children}
      </label>
      {error}
    </div>
  )
}
