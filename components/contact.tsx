import type { Dictionary } from '@/content/dictionary'
import type { Locale } from '@/lib/i18n'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PREVIOUS_SITE_URL } from '@/lib/site'
import { ContactForm } from './contact-form'

const links = [
  { href: `mailto:${EMAIL}`, text: EMAIL },
  { href: LINKEDIN_URL, text: 'LinkedIn' },
  { href: GITHUB_URL, text: 'GitHub' },
]

export function Contact({
  locale,
  dictionary: { contact, sections },
  now,
}: {
  locale: Locale
  dictionary: Dictionary
  now: Date
}) {
  return (
    <footer id={sections.contact.id} className="bg-inverse pt-section pb-8 text-inverse-ink">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="flex flex-col items-start gap-7">
            <h2 className="heading text-shout">{contact.title}</h2>
            <p className="max-w-115 text-xl leading-[1.4] text-pretty">{contact.lead}</p>
            <ul className="font-semibold">
              {links.map(({ href, text }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block py-2.25 wrap-anywhere underline hover:decoration-3"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm locale={locale} text={contact.form} />
        </div>
        <div className="mt-18 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-inverse-muted pt-5 text-[0.9375rem] text-inverse-muted">
          <p>Daniel Rodríguez Lancha, {now.getUTCFullYear()}</p>
          <a href={PREVIOUS_SITE_URL} className="py-1 underline hover:decoration-3">
            {contact.previousSite}
          </a>
        </div>
      </div>
    </footer>
  )
}
