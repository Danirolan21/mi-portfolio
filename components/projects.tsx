import Image, { type StaticImageData } from 'next/image'
import type { ReactNode } from 'react'
import gigManagerImage from '@/assets/images/gigmanager.jpg'
import myVirtualAcademyImage from '@/assets/images/myvirtualacademy.jpg'
import type { Dictionary } from '@/content/dictionary'
import { projectLinks, projectStack } from '@/content/projects'
import { ActionLink } from './action-link'

const twoColumns = 'grid gap-x-16 gap-y-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]'
const separated = 'border-t border-line pt-article'

function Title({ children }: { children: ReactNode }) {
  return <h3 className="text-title leading-[1.05] font-bold font-stretch-[108%]">{children}</h3>
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="text-xl leading-snug text-pretty">{children}</p>
}

function Body({ children }: { children: ReactNode }) {
  return <p className="text-pretty text-muted">{children}</p>
}

function Tools({ names }: { names: readonly string[] }) {
  return <p className="font-semibold">{names.join(', ')}</p>
}

type ScreenshotProps = { src: StaticImageData; alt: string; sizes: string; crop?: string }

function Screenshot({ src, alt, sizes, crop = '' }: ScreenshotProps) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      className={`h-auto w-full rounded-block border border-line object-cover object-top ${crop}`}
    />
  )
}

export function Projects({ dictionary: { projects, sections } }: { dictionary: Dictionary }) {
  const { myVirtualAcademy, gigManager, ahorrosApp } = projects

  return (
    <section id={sections.projects.id} className="bg-panel py-section">
      <div className="shell flex flex-col gap-article">
        <h2 className="heading">{projects.title}</h2>

        <article className="flex flex-col gap-7">
          <Screenshot
            src={myVirtualAcademyImage}
            alt={myVirtualAcademy.imageAlt}
            sizes="(min-width: 1440px) 1312px, 92vw"
            crop="aspect-[16/9.1]"
          />
          <div className={twoColumns}>
            <div className="flex flex-col items-start gap-4.5">
              <Title>{myVirtualAcademy.name}</Title>
              <Lead>{myVirtualAcademy.lead}</Lead>
              <div className="flex flex-wrap gap-3">
                <ActionLink variant="solid" href={projectLinks.myVirtualAcademy.demo}>
                  {projects.demo}
                </ActionLink>
                <ActionLink href={projectLinks.myVirtualAcademy.code}>{projects.code}</ActionLink>
              </div>
              <p className="text-base text-pretty text-muted">{myVirtualAcademy.note}</p>
            </div>
            <div className="flex flex-col gap-4.5">
              <Body>{myVirtualAcademy.body}</Body>
              <Tools names={projectStack.myVirtualAcademy} />
            </div>
          </div>
        </article>

        <article className={`${twoColumns} ${separated} items-center`}>
          <div className="flex flex-col items-start gap-4.5">
            <Title>{gigManager.name}</Title>
            <Lead>{gigManager.lead}</Lead>
            <Body>{gigManager.body}</Body>
            <Tools names={projectStack.gigManager} />
            <ActionLink href={projectLinks.gigManager.code}>{projects.code}</ActionLink>
          </div>
          <Screenshot
            src={gigManagerImage}
            alt={gigManager.imageAlt}
            sizes="(min-width: 1440px) 681px, (min-width: 821px) 47vw, 92vw"
          />
        </article>

        <article className={`${twoColumns} ${separated}`}>
          <div className="flex flex-col gap-4.5">
            <Title>{ahorrosApp.name}</Title>
            <Lead>{ahorrosApp.lead}</Lead>
          </div>
          <div className="flex flex-col gap-4.5">
            <Body>{ahorrosApp.body}</Body>
            <Tools names={projectStack.ahorrosApp} />
          </div>
        </article>
      </div>
    </section>
  )
}
