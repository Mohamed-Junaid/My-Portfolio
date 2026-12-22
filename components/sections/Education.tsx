'use client'

import { GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function Education() {
  const { t, isArabic } = useLanguage()

  return (
    <section id="education" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.education.eyebrow}
        title={t.education.title}
        description={t.education.description}
      />

      {/* Original single-column vertical timeline */}
      <div className="relative mx-auto max-w-2xl">
        <div
          aria-hidden="true"
          className="absolute start-5 top-2 h-full w-px bg-gradient-to-b from-accent via-accent/40 to-transparent"
        />

        <div className="space-y-6">
          {t.education.items.map((item, i) => (
            <Reveal key={item.degree} delay={i} as="article">
              <div className="relative ps-14">
                <span className="absolute start-5 top-4 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-accent/50 bg-obsidian text-accent shadow-sm rtl:translate-x-1/2">
                  <GraduationCap size={17} strokeWidth={1.6} />
                </span>
                <div className="rounded-2xl border border-ivory/15 bg-charcoal/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={
                        isArabic
                          ? 'font-arabic text-base font-semibold text-ivory'
                          : 'font-serif text-[1.45rem] font-normal leading-snug text-ivory'
                      }
                    >
                      {item.degree}
                    </h3>
                    {item.note && (
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]',
                          item.current
                            ? 'border-accent/40 bg-accent/10 text-accent'
                            : 'border-ivory/20 bg-ivory/5 text-stone'
                        )}
                      >
                        {item.current && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        )}
                        {item.note}
                      </span>
                    )}
                  </div>
                  {item.institution && (
                    <p className="mt-1.5 text-sm text-stone">{item.institution}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
