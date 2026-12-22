'use client'

import Image from 'next/image'
import { Apple, Smartphone } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { StoreButtons } from '@/components/ui/StoreButtons'
import { projects, type Project } from '@/data/content'
import { useLanguage } from '@/context/LanguageContext'

const platformIcon = {
  Android: Smartphone,
  iOS: Apple,
}

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const { t, isArabic } = useLanguage()
  const localized = t.projects.items[index] ?? project

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ivory/15 bg-charcoal/80 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
      {/* Framed gallery image */}
      <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
        <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-ivory/15 bg-obsidian">
          <Image
            src={project.image}
            alt={`${localized.name} feature graphic`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading={index < 2 ? 'eager' : 'lazy'}
          />

          {/* subtle platform badges */}
          <div className="absolute end-3 top-3 flex gap-1.5">
            {project.platforms.map((p) => {
              const Icon = platformIcon[p]
              return (
                <span
                  key={p}
                  title={p}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm"
                >
                  <Icon size={14} />
                </span>
              )
            })}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3
          className={
            isArabic
              ? 'font-arabic text-xl font-semibold leading-tight text-ivory'
              : 'font-serif text-[1.9rem] font-normal leading-tight tracking-tight text-ivory'
          }
        >
          {localized.name}
        </h3>
        <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
          {localized.tagline}
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-stone">
          {localized.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => {
            const text = t.skills.itemTranslations[tech] ?? tech
            const isCodeToken = text.includes('+') || text.includes('#')
            return (
              <span
                key={tech}
                className="rounded-full border border-ivory/12 bg-obsidian/55 px-2.5 py-1 text-[11.5px] font-medium text-ivory/85"
              >
                <bdi dir={isCodeToken ? 'ltr' : undefined}>
                  {isCodeToken ? `\u200E${text}\u200E` : text}
                </bdi>
              </span>
            )
          })}
        </div>

        <div className="mt-auto pt-6">
          <StoreButtons
            projectName={project.name}
            playStoreUrl={project.playStoreUrl || undefined}
            appStoreUrl={project.appStoreUrl || undefined}
          />
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        description={t.projects.description}
      />

      {/* Original 2-column project grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i % 2}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
