'use client'

import { Briefcase } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'

export function Experience() {
  const { t, isArabic } = useLanguage()

  return (
    <section id="experience" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.experience.eyebrow}
        title={t.experience.title}
        description={t.experience.description}
      />

      {/* Original centered alternating vertical timeline */}
      <div className="relative mx-auto max-w-3xl">
        {/* vertical hairline */}
        <div
          aria-hidden="true"
          className="absolute start-4 top-2 h-full w-px bg-gradient-to-b from-accent via-accent/40 to-transparent sm:start-1/2"
        />

        <div className="space-y-10">
          {t.experience.items.map((exp, i) => (
            <Reveal key={exp.company} delay={i} as="article">
              <div
                className={`relative flex flex-col gap-4 ps-12 sm:w-1/2 sm:ps-0 ${
                  i % 2 === 0
                    ? 'sm:ms-auto sm:ps-10'
                    : 'sm:me-auto sm:pe-10 sm:text-start'
                }`}
              >
                {/* timeline node — centered precisely on the vertical hairline */}
                <span
                  className={`absolute start-4 top-2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-accent/50 bg-obsidian text-accent shadow-sm rtl:translate-x-1/2 ${
                    i % 2 === 0
                      ? 'sm:start-0 sm:-translate-x-1/2 rtl:sm:translate-x-1/2'
                      : 'sm:start-auto sm:end-0 sm:translate-x-1/2 rtl:sm:-translate-x-1/2'
                  }`}
                >
                  <Briefcase size={14} strokeWidth={1.7} />
                </span>

                <div className="rounded-2xl border border-ivory/15 bg-charcoal/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={
                        isArabic
                          ? 'font-arabic text-lg font-semibold text-ivory'
                          : 'font-serif text-[1.6rem] font-normal leading-tight text-ivory'
                      }
                    >
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {t.experience.currentBadge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{exp.role}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-wider text-stone">
                    {exp.period}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((h, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-stone"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-2.5 shrink-0 bg-accent/70"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
