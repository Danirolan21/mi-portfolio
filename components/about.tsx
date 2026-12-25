import type { Dictionary } from '@/content/dictionary'

export function About({ dictionary: { about, sections } }: { dictionary: Dictionary }) {
  return (
    <section id={sections.about.id} className="shell py-section">
      <div className="grid gap-x-16 gap-y-9 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <h2 className="heading">{about.title}</h2>
        <div className="flex flex-col gap-5">
          <p className="text-[clamp(1.25rem,1.9vw,1.5625rem)] leading-[1.4] text-pretty">
            {about.lead}
          </p>
          <p className="text-pretty text-muted">{about.body}</p>
          <div className="mt-3 grid gap-x-10 gap-y-7 border-t border-line pt-6 md:grid-cols-2">
            {about.asides.map(({ title, text }) => (
              <div key={title} className="flex flex-col gap-1.5">
                <h3 className="text-[1.3125rem] leading-snug font-bold">{title}</h3>
                <p className="text-[1.0625rem] text-pretty text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
